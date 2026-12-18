A conversation screen delegates keyboard movement for the message list and input bar to one library view.

# Chat keyboard

## What it is

This feature fits `mobile-app` and builds on `device-builds`. Open `/chat` for a local conversation with 40 numbered messages. Send a reply to add it at the bottom. Leaving and remounting the route resets the conversation.

`ChatScreen` owns the whole screen. The library's `KeyboardAvoidingView` starts at the top edge and wraps the optional header, an inverted `FlatList` with flex 1 and a plain `View` for the bar. The app computes no keyboard height, position, overlap or offset. The top safe-area inset is padding inside the wrapper, above the header.

In version 1.18.5, `padding` changes the wrapper's bottom padding each frame. The list can give up space while the bar stays at the foot of the column. If the simulator proof fails, try a one-word change to `BEHAVIOR` in `ChatScreen.tsx` and repeat the table. The alternative `translate-with-padding` moves the column each frame and shrinks the list once at the end. Neither behaviour has been proven here.

### Left out

The Recipe leaves out a toolbar, focus handling across several inputs, attachments, message storage and testing on a person's device.

## The files

- `app/chat.tsx` adds the sample route with local state and no navigator header.
- `src/chat/KeyboardRoot.tsx` wraps the app once in the library's provider.
- `src/chat/ChatScreen.tsx` lays out the column and applies both safe-area insets.
- `src/chat/ChatInput.tsx` supplies a multiline field and a Send button.
- `__tests__/chat.test.jsx` checks rendering, sending and the screen's public props.
- `package.json`, `package-lock.json`, `.gitignore` and `jest.setup.js` replace the ones beneath; see *What to wire*.

## Generic names

Give each message a stable string `id`. Pass `messages` newest first and prepend each reply. Supply `renderMessage` to draw one message and `input` for the bar's contents. The sample uses `ChatInput`, which grows up to five lines (`MAX_LINES`). Send calls `onSend` with trimmed text and clears the field. A blank draft sends nothing.

## What to wire

Make one change to the base's `app/_layout.tsx`. Import `KeyboardRoot` and replace the opening and closing fragment tags around the existing status bar and stack.

```diff
+import { KeyboardRoot } from '../src/chat/KeyboardRoot'
@@
-    <>
+    <KeyboardRoot>
       <StatusBar style="auto" />
       <Stack>
@@
       </Stack>
-    </>
+    </KeyboardRoot>
```

Changed, whole, each a file beneath that this feature replaces:

- `package.json`: the one `device-builds` lays, with `react-native-keyboard-controller` 1.18.5, `react-native-reanimated` ~4.1.1 and `react-native-worklets` 0.5.1 added to its dependencies. No other dependency moves.
- `package-lock.json`: the lock `device-builds` lays, with those three and the packages they need added. One version already in it moves: `@babel/helper-plugin-utils` 7.29.7 to 7.29.17, which the `@babel/plugin-transform-template-literals` that worklets needs asks for.
- `.gitignore`: the base's, the same file, carried because a Recipe that carries a `package.json` carries its `.gitignore`.
- `jest.setup.js`: the base's, with the library's own mock added, because `jest-expo` cannot load the library in Node. It is named under `adds: fakes` in `conventions.yml`.

Keep the screen at the top edge. Put anything above the messages in `header` inside the screen. The sample sets `headerShown: false` and leaves `topOffset` at zero. The only exception is a navigator header drawn outside the screen. In that case pass its height from the navigator's own hook as `topOffset`. Never type a number by hand. The screen forwards it unchanged to `keyboardVerticalOffset`.

### Native code, a new build is required

Expo SDK 54 names `react-native-keyboard-controller` 1.18.5, `react-native-reanimated` ~4.1.1 and `react-native-worklets` 0.5.1. The base already supplies `react-native-safe-area-context`. The controller and Reanimated's worklets add native code. An installed app needs a new build and a raised version, never an update alone. As `ota-updates` explains, “The app's `version` is the runtime version, so a new store build with a new version takes only updates published for it.”

Expo's own pages disagree about inclusion in Expo Go, so Expo Go may not carry the library. Use a development build.
Follow [device-builds](../device-builds/README.md) to start one with `eas build --profile development`. After installing the development client, run `npx expo start --dev-client` and open `/chat`.

## The tests

### How it is proven

The Jest tests prove structure only under the library's mock, whose hooks return zeros. They prove no keyboard behaviour.
Run `npx jest --ci` in the assembled app. The tests render three messages, a header and the input, check a single trimmed send and a cleared draft, reject empty and all-space drafts and inspect the props type for keyboard or height names and numeric props other than `topOffset`.

Use a development build for the iPad simulator. Repeat every step in portrait and landscape. Start on `/chat` with the newest message visible unless the step says otherwise. Pass only when a screenshot shows the bar fully above the keyboard's top edge and the last message visible. With no on-screen keyboard, check that both remain visible and record what appears at the bottom.

| Case and step | Portrait result | Landscape result |
| --- | --- | --- |
| English — focus Message and type in English. | not run | not run |
| Zhuyin — select Zhuyin and type until candidates appear. | not run | not run |
| Pinyin — select Pinyin and type until candidates appear. | not run | not run |
| Hardware keyboard — connect it and type in Message. | not run | not run |
| Floating keyboard — float the keyboard and move it near the bar. | not run | not run |
| Switch between two keyboards while one is open, keeping focus. | not run | not run |
| Multiline input — type through five lines and add a sixth. | not run | not run |
| Scroll up to older messages, then tap Message to open the keyboard. | not run | not run |
| Add a `header` node such as `<Text>Chat</Text>` to ChatScreen and focus Message. | not run | not run |

The bar keeps its bottom safe-area padding when the keyboard is closed. It also keeps it while open. Does that leave an unwanted gap above the keyboard? Check the screenshots and record the answer.

Label each dated result “simulator” and include the iOS version, iPad simulator model, controller version, observed result and screenshot. A simulator result claims nothing about a person's device.

## Checks it meets

`none`. The source checks guard against measuring the keyboard in the app. The simulator table records the separate visual proof.
