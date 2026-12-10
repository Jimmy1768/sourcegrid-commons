import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

// Every Recipe's README has a "## The files" section saying which files the
// Recipe lays, and where. This holds it to the files that exist: each path the
// section lists names a file or folder under that Recipe's own code/, and a
// path it says is not carried is not there.
//
// What counts as a listed path: in a list item, the backticked paths before
// its first colon (its subject), or every backticked file path in an item with
// no colon; in a paragraph that begins "Added", "Changed", "Replaced" or
// "Left", the backticked paths after its colon. A path is matched whole or as
// the end of a longer one, so a nested list ("`app/`:" then "`controllers/`")
// and a short name under a stated folder ("each under `code/src/pictures/`")
// both resolve. A "Not carried:" paragraph's first path must be absent.
// Backticked words after a colon describe a file and are not read.

const PATH = /^[\w.@[\]+-]+(\/[\w.@[\]+-]+)*\/?$/;
const fileLike = (t) => t.includes('/') || t.startsWith('.') || /\.[a-z]{1,5}$/.test(t);
const ticks = (s) => [...s.matchAll(/`([^`]+)`/g)].map((m) => m[1]);

function section(text) {
  const lines = text.split('\n');
  const start = lines.findIndex((l) => l.trim() === '## The files');
  if (start < 0) return null;
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((l) => l.startsWith('## '));
  return rest.slice(0, end < 0 ? rest.length : end);
}

function items(lines) {
  const out = [];
  let current = null;
  for (const line of lines) {
    if (/^\s*- /.test(line)) {
      if (current) out.push(current);
      current = { bullet: true, text: line.replace(/^\s*- /, '') };
    } else if (line.trim() === '') {
      if (current) out.push(current);
      current = null;
    } else if (current) {
      current.text += ` ${line.trim()}`;
    } else {
      current = { bullet: false, text: line.trim() };
    }
  }
  if (current) out.push(current);
  return out;
}

function colonAt(text) {
  let inTick = false;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '`') inTick = !inTick;
    else if (text[i] === ':' && !inTick) return i;
  }
  return -1;
}

function listed(lines) {
  const present = [];
  const absent = [];
  for (const item of items(lines)) {
    const colon = colonAt(item.text);
    if (!item.bullet) {
      if (colon < 0) continue;
      const head = item.text.slice(0, colon);
      const named = ticks(item.text.slice(colon + 1)).filter((t) => PATH.test(t) && (fileLike(t) || /^(Gemfile|Rakefile)$/.test(t)));
      if (/^Not carried\b/i.test(head)) absent.push(...named.slice(0, 1));
      else if (/^(Added|Changed|Replaced|Left)\b/i.test(head)) present.push(...named);
      continue;
    }
    const subject = colon < 0 ? item.text : item.text.slice(0, colon);
    present.push(...ticks(subject).filter((t) => PATH.test(t) && (colon >= 0 || fileLike(t))));
  }
  return { present: [...new Set(present)], absent: [...new Set(absent)] };
}

function laid(id) {
  const prefix = `recipes/${id}/code/`;
  const files = execFileSync('git', ['ls-files', '--', prefix], { encoding: 'utf8' })
    .split('\n')
    .filter(Boolean)
    .map((f) => f.slice(prefix.length));
  const folders = files.flatMap((f) => f.split('/').slice(0, -1).map((_, i, parts) => `${parts.slice(0, i + 1).join('/')}/`));
  return [...new Set([...files, ...folders])];
}

const isThere = (paths, name) => {
  const p = name.replace(/^code\//, '');
  return paths.some((f) => f === p || f.endsWith(`/${p}`));
};

const ids = fs
  .readdirSync('recipes')
  .filter((id) => fs.existsSync(`recipes/${id}/recipe.yml`))
  .sort();

test('there are Recipes to read', () => {
  assert.ok(ids.length > 0);
});

for (const id of ids) {
  test(`${id}: every path its README lists under The files is under its code/`, () => {
    const lines = section(fs.readFileSync(`recipes/${id}/README.md`, 'utf8'));
    assert.ok(lines, `recipes/${id}/README.md has no "## The files" section`);
    const paths = laid(id);
    const { present, absent } = listed(lines);
    assert.ok(present.length > 0, `recipes/${id}/README.md lists no path under The files`);
    const missing = present.filter((name) => !isThere(paths, name));
    assert.deepEqual(missing, [], `recipes/${id}/README.md lists paths not under recipes/${id}/code/: ${missing.join(', ')}`);
    const carried = absent.filter((name) => isThere(paths, name));
    assert.deepEqual(carried, [], `recipes/${id}/README.md says these are not carried, but code/ holds them: ${carried.join(', ')}`);
  });
}
