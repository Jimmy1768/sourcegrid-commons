// The guide stays in the repository when the code is laid over the phone app.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const doc = fs.readFileSync(path.join(__dirname, '..', 'README.md'), 'utf8')
for (const file of ['GraphBlock.tsx', 'GraphBlock.web.tsx', 'renderers.web.ts', 'PictureWithAnswers.web.tsx']) {
  assert.ok(doc.includes(file), 'Missing platform guidance for ' + file)
}
assert.match(doc, /Next\.js client component/)
assert.doesNotMatch(doc, /no web drawing/i)
