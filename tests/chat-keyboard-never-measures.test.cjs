const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const code = 'recipes/chat-keyboard/code';
const forbidden = /Keyboard\s*\.\s*(?:addListener|metrics)|keyboard(?:WillShow|DidShow|WillHide|DidHide|WillChangeFrame)|useKeyboardHandler|onLayout|useWindowDimensions|Dimensions\s*\.\s*get/;

// Red proof: add even the comment "// Keyboard.metrics()" to ChatScreen.tsx
// or "// useSafeAreaInsets()" to app/chat.tsx. Either must fail with its path.
// Remove the comment and rerun to see green.
function check(folder) {
  for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
    const file = path.join(folder, entry.name);
    if (entry.isDirectory()) {
      check(file);
      continue;
    }
    const source = fs.readFileSync(file, 'utf8');
    assert.doesNotMatch(source, forbidden, file);
    if (file !== path.join(code, 'src/chat/ChatScreen.tsx')) {
      assert.doesNotMatch(source, /useSafeAreaInsets/, file);
    }
  }
}

test('chat leaves keyboard measurements to the library and safe areas to ChatScreen', () => {
  check(path.join(code, 'app'));
  check(path.join(code, 'src'));
});
