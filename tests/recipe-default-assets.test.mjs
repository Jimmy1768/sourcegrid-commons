import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { readManifest } from '../ops/recipe-conventions.mjs';

// Every asset slot a Recipe names is filled with SourceGrid's placeholder
// mark, so an app built from it never looks broken, and every slot is listed
// in the README's "Assets the person supplies", which is what the aide reads
// to ask the person for their own. A slot is an image path named by an Expo
// app.json (icon, Android adaptive icon, splash), by a layout's icon <link>,
// or by a PWA manifest's "src". It reads PNG chunks only.
//
// What it proves: every image a Recipe names is present, in the Recipe or its
// base, and listed in the README. What it cannot: find a slot a Recipe should
// have and names nowhere; a missing <link> or app.json key goes unseen.

const ids = fs.readdirSync('recipes').filter((d) => fs.existsSync(`recipes/${d}/recipe.yml`)).sort();
const baseOf = (id) => {
  const m = readManifest('.', id);
  return m.kind === 'base' ? id : m.fits[0];
};

// The paths, relative to code/, of the image slots a Recipe's own files name.
function slots(id) {
  const code = `recipes/${id}/code`;
  const out = [];
  const appJson = `${code}/app.json`;
  if (fs.existsSync(appJson)) {
    const expo = JSON.parse(fs.readFileSync(appJson, 'utf8')).expo ?? {};
    for (const p of [expo.icon, expo.android?.adaptiveIcon?.foregroundImage, expo.splash?.image]) {
      if (typeof p === 'string') out.push({ path: p.replace(/^\.\//, ''), from: 'app.json' });
    }
  }
  const layouts = `${code}/app/views/layouts`;
  if (fs.existsSync(layouts)) {
    for (const f of fs.readdirSync(layouts).filter((f) => f.endsWith('.erb'))) {
      const text = fs.readFileSync(`${layouts}/${f}`, 'utf8');
      for (const tag of text.match(/<link\b[^>]*>/g) ?? []) {
        if (!/\brel="[^"]*icon[^"]*"/.test(tag)) continue;
        const href = tag.match(/\bhref="\/([^"]+)"/)?.[1];
        if (href) out.push({ path: `public/${href}`, from: `layouts/${f}` });
      }
    }
  }
  const manifest = `${code}/app/views/pwa/manifest.json.erb`;
  if (fs.existsSync(manifest)) {
    for (const m of fs.readFileSync(manifest, 'utf8').matchAll(/"src":\s*"\/([^"]+)"/g)) {
      out.push({ path: `public/${m[1]}`, from: 'pwa/manifest.json.erb' });
    }
  }
  return out;
}

// The lines of a README under its "Assets the person supplies" heading, at
// whatever level, up to the next heading of that level or higher.
function assetsSection(id) {
  const lines = fs.readFileSync(`recipes/${id}/README.md`, 'utf8').split('\n');
  const start = lines.findIndex((l) => /^#+ Assets the person supplies\s*$/.test(l));
  if (start === -1) return null;
  const level = lines[start].match(/^#+/)[0].length;
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((l) => new RegExp(`^#{1,${level}} `).test(l));
  return (end === -1 ? rest : rest.slice(0, end)).join('\n');
}

// The header, and whether any chunk is tRNS: a PNG whose colour type has no
// alpha channel can still carry transparency in a tRNS chunk.
function png(file) {
  const b = fs.readFileSync(file);
  assert.equal(b.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `${file} is not a PNG`);
  assert.equal(b.subarray(12, 16).toString('latin1'), 'IHDR', `${file} has no IHDR first`);
  const chunks = [];
  for (let at = 8; at + 8 <= b.length; at += 12 + b.readUInt32BE(at)) chunks.push(b.subarray(at + 4, at + 8).toString('latin1'));
  assert.equal(chunks.at(-1), 'IEND', `${file}'s chunks do not end at IEND`);
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20), colourType: b[25], trns: chunks.includes('tRNS') };
}

for (const id of ids) {
  test(`every image slot ${id} names exists and its README lists it`, () => {
    const base = baseOf(id);
    for (const { path, from } of slots(id)) {
      const where = [`recipes/${id}/code/${path}`, `recipes/${base}/code/${path}`];
      assert.ok(where.some((f) => fs.existsSync(f)), `${id}'s ${from} names ${path}, which neither ${id} nor ${base} carries`);
      const listed = [id, base].map(assetsSection).some((s) => s?.includes(`\`${path}\``));
      assert.ok(listed, `${path}, named by ${id}'s ${from}, is not listed under "Assets the person supplies" in ${id}'s or ${base}'s README`);
    }
  });
}

test("the Expo features' icon, adaptive icon and splash equal their base's", () => {
  for (const id of ids.filter((i) => fs.existsSync(`recipes/${i}/code/app.json`))) {
    const base = baseOf(id);
    if (base === id) continue;
    const three = (r) => {
      const expo = JSON.parse(fs.readFileSync(`recipes/${r}/code/app.json`, 'utf8')).expo;
      return { icon: expo.icon, adaptiveIcon: expo.android?.adaptiveIcon, splash: expo.splash };
    };
    assert.deepEqual(three(id), three(base), `${id}'s app.json`);
  }
});

test('the Expo icon has no alpha channel, the adaptive foreground has one, both at the size the stores take', () => {
  for (const base of ids.filter((i) => baseOf(i) === i && fs.existsSync(`recipes/${i}/code/app.json`))) {
    const expo = JSON.parse(fs.readFileSync(`recipes/${base}/code/app.json`, 'utf8')).expo;
    const icon = png(`recipes/${base}/code/${expo.icon.replace(/^\.\//, '')}`);
    assert.deepEqual([icon.width, icon.height], [1024, 1024]);
    assert.ok([0, 2].includes(icon.colourType), `${base}'s icon has colour type ${icon.colourType}, which carries alpha`);
    assert.equal(icon.trns, false, `${base}'s icon carries a tRNS chunk, which is transparency`);
    const fg = png(`recipes/${base}/code/${expo.android.adaptiveIcon.foregroundImage.replace(/^\.\//, '')}`);
    assert.deepEqual([fg.width, fg.height], [1024, 1024]);
    assert.equal(fg.colourType, 6, `${base}'s adaptive foreground has no alpha channel`);
  }
});

test("web-app's icon.png is a 512 by 512 PNG and its icon.svg is XML holding one image", () => {
  const icon = png('recipes/web-app/code/public/icon.png');
  assert.deepEqual([icon.width, icon.height], [512, 512]);
  const r = spawnSync('ruby', ['-rrexml/document', '-e',
    'd = REXML::Document.new(File.read(ARGV[0])); print d.root.name, " ", REXML::XPath.match(d, "//*[local-name()=\'image\']").size',
    'recipes/web-app/code/public/icon.svg'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  assert.equal(r.stdout, 'svg 1');
});
