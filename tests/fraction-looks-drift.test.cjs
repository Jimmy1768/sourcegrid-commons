const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');

const pins = {
  'FractionPicture.tsx': '7f1f9ec3b9444dd5291571795c1db7312cd81650f389bf4e76deaa91ea74ca59',
  'FractionPicture.web.tsx': 'cff1b730540ef9e929709e9e9a94d2f733bdc1ba562eab1bd27af8dfcacd244c',
};

for (const [name, pin] of Object.entries(pins)) {
  const file = 'recipes/fraction-pictures/code/src/pictures/' + name;
  test(file + ' still matches the source of the replacement', () => {
    const actual = createHash('sha256').update(fs.readFileSync(file)).digest('hex');
    assert.equal(actual, pin, file + " changed: carry that change into fraction-looks' replacement in the same change.");
  });
}
