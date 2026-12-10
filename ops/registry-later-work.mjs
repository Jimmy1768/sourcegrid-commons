// The commons' stand-in of later work, for the Floor's check of a reviewer's
// tests: run on a COPY of the tree, it rewrites skills/REGISTRY.md and
// tools/REGISTRY.md as a later listing would leave them, so a test that pins a
// whole source cell, a source as last, or a Counts figure as a number fails
// there. The rewrite is the one tests/registry-later-work.test.mjs makes in
// mutateSkills and mutateTools, copied here word for word.
//
//   node ops/registry-later-work.mjs --in-copy skills/REGISTRY.md tools/REGISTRY.md
//
// It rewrites the files it is given, so it refuses to run without --in-copy.
import fs from 'node:fs';

function cellsFromSkillsRow(line) {
  const trimmed = line.trim();
  if (!trimmed.startsWith('|') || !trimmed.endsWith('|')) return null;
  const inner = trimmed.slice(1, -1);
  const cells = inner.split('|').map((cell) => cell.trim());
  if (cells.length !== 5) return null;
  if (cells[0] === 'Skill' || cells[0] === '---') return null;
  return cells;
}

function cellsFromToolsRow(line) {
  const trimmed = line.trim();
  if (!trimmed.startsWith('|') || !trimmed.endsWith('|')) return null;
  const inner = trimmed.slice(1, -1);
  const cells = inner.split('|').map((cell) => cell.trim());
  if (cells.length !== 6) return null;
  if (cells[0].toLowerCase() === 'tool' || cells[0] === '---') return null;
  return cells;
}

function appendSkillsSource(line) {
  const cells = cellsFromSkillsRow(line);
  if (!cells) return line;

  const match = line.match(/^(\|[^|]*\|[^|]*\|[^|]*\|)([^|]*)(\|[^|]*\|)$/);
  if (!match) return line;

  const rawSource = match[2];
  const source = rawSource.trim();
  const appended = `${source}; later-org/later-lib skills/zz`;
  return `${match[1]}${rawSource.replace(source, appended)}${match[3]}`;
}

function appendToolsSource(line) {
  const cells = cellsFromToolsRow(line);
  if (!cells) return line;

  const match = line.match(/^(\|[^|]*\|[^|]*\|[^|]*\|[^|]*\|)([^|]*)(\|[^|]*\|)$/);
  if (!match) return line;

  const rawSource = match[2];
  const source = rawSource.trim();
  const appended = `${source}; later-org/later-tool`;
  return `${match[1]}${rawSource.replace(source, appended)}${match[3]}`;
}

function replaceSourcesAssessed(line) {
  const trimmed = line.trim();
  const firstPipe = trimmed.indexOf('|');
  const secondPipe = trimmed.indexOf('|', firstPipe + 1);
  const lastPipe = trimmed.lastIndexOf('|');
  const content = trimmed.slice(secondPipe + 1, lastPipe).trim();

  const figure = parseInt(content, 10);
  const open = content.indexOf('(');
  const close = content.lastIndexOf(')');
  const paren = content.slice(open + 1, close);
  const lastSemicolon = paren.lastIndexOf(';');
  const list = paren.slice(0, lastSemicolon).trim();

  const nextList = list ? `${list}, later-org/later-lib` : 'later-org/later-lib';
  const nextContent = `${figure + 1} (${nextList}; 2099-01-01)`;
  return `| sources assessed | ${nextContent} |`;
}

function mutateSkills(text) {
  const lines = text.split(/\r?\n/);
  const countsIndex = lines.findIndex((line) => /^## Counts\s*$/.test(line.trim()));
  const stop = countsIndex === -1 ? lines.length : countsIndex;

  const pre = [];
  let rowNumber = 0;

  for (let i = 0; i < stop; i++) {
    const line = lines[i];

    if (cellsFromSkillsRow(line)) {
      while (i < stop && cellsFromSkillsRow(lines[i])) {
        pre.push(appendSkillsSource(lines[i]));
        i++;
      }

      rowNumber += 1;
      pre.push(
        `| zz-later-row-${rowNumber} | builder | — | later-org/later-lib skills/zz-${rowNumber} | a row a later listing adds |`
      );

      i -= 1;
    } else {
      pre.push(line);
    }
  }

  const post = lines.slice(stop);

  let totalRows = 0;
  let builtRows = 0;
  for (const line of pre) {
    const cells = cellsFromSkillsRow(line);
    if (!cells) continue;
    totalRows += 1;
    if (cells[2] === 'built') builtRows += 1;
  }

  const rowsIndex = post.findIndex((line) => line.trim().startsWith('| rows |'));
  post[rowsIndex] = `| rows | ${totalRows} (${builtRows} built, ${totalRows - builtRows} not) |`;

  const sourcesIndex = post.findIndex((line) => line.trim().startsWith('| sources assessed |'));
  post[sourcesIndex] = replaceSourcesAssessed(post[sourcesIndex]);

  return pre.concat(post).join('\n');
}

function mutateTools(text) {
  const lines = text.split(/\r?\n/);
  const out = [];

  for (const line of lines) {
    out.push(cellsFromToolsRow(line) ? appendToolsSource(line) : line);
  }

  out.push(
    '| zz-later-tool | CLI | MIT | — | later-org/later-tool | a tool a later listing adds |'
  );

  return out.join('\n');
}


const [flag, ...files] = process.argv.slice(2);
if (flag !== '--in-copy') {
  console.error('registry-later-work: refusing to run: the first argument must be --in-copy, since it rewrites the files it is given');
  process.exit(2);
}

for (const file of files) {
  if (!fs.existsSync(file)) continue;
  const normalized = file.split('\\').join('/');
  if (normalized.endsWith('skills/REGISTRY.md')) {
    fs.writeFileSync(file, mutateSkills(fs.readFileSync(file, 'utf8')));
  } else if (normalized.endsWith('tools/REGISTRY.md')) {
    fs.writeFileSync(file, mutateTools(fs.readFileSync(file, 'utf8')));
  }
}
