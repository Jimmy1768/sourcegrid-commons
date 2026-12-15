Draw a line, parabola, sine or cosine and let a child change one coefficient to compare two curves.

# Function graphs

## What it is

A phone and web feature for a tutor who wants a child to predict what one number does. “A visual exists where the topic has one; having it is not the default.” Choose a graph when it helps this child with this question. Start with a still curve and ask for a prediction. Then let the child try a change and explain what happened. The control is a helper, not the gimmick.

### The block

Put the header on the first nonblank line inside a closed Markdown fence. Pass the contents without the fence to the renderer. For example, to let the child change the height of a wave, write

~~~
graph sine
a = 2 live 0.5 to 4 step 0.5
~~~

The app supplies the formula. The writer gives only the family and numbers. In this grammar uppercase words stand for values and square brackets mean optional text.

    graph FAMILY
    KEY = NUMBER [live MIN to MAX step STEP]
    x = LEFT to RIGHT

| Family | Formula | Keys and defaults | Default x window |
| --- | --- | --- | --- |
| line | y = mx + b | m = 1, b = 0 | −5 to 5 |
| parabola | y = a(x − h)² + k | a = 1, h = 0, k = 0 | −5 to 5 |
| sine | y = a sin(bx) + c | a = 1, b = 1, c = 0 | −6.28 to 6.28 |
| cosine | y = a cos(bx) + c | a = 1, b = 1, c = 0 | −6.28 to 6.28 |

Use lowercase letters and keywords. Blank lines and outer whitespace are ignored. Spaces and tabs between words collapse to one space. Spaces around `=` are optional. After the header, give any number of allowed keys and optionally one x window, in any order, one assignment per line. Each key occurs at most once. At most one key may have the complete live clause. No comments or other tokens are allowed.

Every number takes an optional ASCII minus, one to three digits and optionally a decimal point followed by one or two digits. Coefficients, live endpoints and x endpoints lie between −100 and 100 inclusive. MIN must be less than MAX. STEP is positive and can span the whole range. The starting value must be in range. Both it and MAX must be whole steps from MIN. RIGHT must exceed LEFT by at least 1. Waves use radians and show at most eight cycles. The largest possible absolute b times the window width must be at most 16π. If any line fails, the whole block appears as its original text and any ordinary answers remain available.

### What the child sees

The formula sits above a grid with labelled axes and the curve. A still graph can have a question and choices below it. On a live graph the child drags sideways on the formula or number, taps minus or plus, or uses screen-reader adjustments. Each step changes the formula and curve together. The scale includes zero and the full live range. A dashed original stays in place until the number returns to its starting value. The graph's spoken description includes its family, formula and live value.

Moving the number sends nothing. Only the answer button sends the assignment, such as `a = 4`, once. The controls then freeze.

### How to run it

Lay `fraction-pictures` on `mobile-app`, then this feature on top. In a screen under `app/`, try

```tsx
import { GraphBlock } from '../src/pictures/GraphBlock';

<GraphBlock
  text={'graph line\nm = 2 live -3 to 3 step 0.5\nb = -1'}
  width={300}
  onAnswer={words => console.log(words)}
/>
```

In the assembled folder run `npm ci`, then `npx expo start`. Press `i` or `a` for a simulator or emulator, or scan the QR code with Expo Go. Lower m through zero. The line turns around its crossing at −1. Tap the answer to see the new assignment in the log.

### On the web

In a Next.js client component, import `{ rendererFor }` from `./pictures/renderers.web`. The web table explicitly selects the browser drawings for both words, so no extension settings or native packages are needed. For a graph alone, import `{ GraphBlock }` from `./pictures/GraphBlock.web`.

Drag sideways on the number or formula with a finger or mouse. Vertical swipes can still scroll the page. Tab to the number and use Left or Right for one step, Home or End for the limits. The labelled slider exposes the current value and range. The SVG's accessible name follows the formula. Only the separate answer button reports the final number.

### Left out

This feature supplies no screen, conversation history, teaching prompts, tangent, second live coefficient, automatic animation, pan, zoom or chart library.

## The files

- `src/pictures/graph.ts` reads the block, formats formulas, steps the number and evaluates the four functions.
- `src/pictures/graphGeometry.ts` sets the scale, ticks and SVG paths.
- `src/pictures/GraphBlock.tsx` draws the native graph, handles touch and accessibility, and sends the answer.
- `src/pictures/renderers.ts` replaces the native fraction table with both entries.
- `src/pictures/GraphBlock.web.tsx` draws browser SVG and handles pointer, button and keyboard input.
- `src/pictures/renderers.web.ts` selects the two web drawings by first word.
- `__tests__/graphs-web.test.jsx` runs the browser components in Jest with jsdom.
- `__tests__/graphs.test.jsx` exercises the format, drawing and interaction.

## Generic names

`graph` is the lookup word. `text` holds the block, `width` the available points, and `theme` the shared picture colours and sizes. The plain defaults work without a theme. Use `buttonText` for the curve, `arrow` for axes, `unshaded` for the plot background and `shaded` for the live highlight. Controls honour `target` with a 48-point minimum, `fontSize` and `buttonRadius`.

## What to wire

For the web, put `graph.ts`, `graphGeometry.ts`, `GraphBlock.web.tsx` and `renderers.web.ts` beside the fraction feature's `format.ts`, `geometry.ts`, `callouts.ts`, `FractionPicture.web.tsx` and `PictureWithAnswers.web.tsx`. Use the web table directly. Pass CSS colour values through the same theme as fractions, for example `theme={{ text: 'var(--ink)', buttonText: 'var(--accent)', target: 52 }}`. The caller chooses the CSS variable names. The grid and labels use `text`. Buttons use `buttonBackground`, `buttonBorder`, `buttonText` and `pickedBackground`. Numeric web sizes are in CSS pixels and default to 48 for the target, 16 for text and 10 for the corner radius.

On the phone, replace `src/pictures/renderers.ts` whole. Call `rendererFor(text)` for each block and show the original text if the lookup returns null. Give each message its own component key. Pass the measured column width and supply `question` and `choices` for predictions. Connect `onAnswer` to the usual reply action. A live graph supplies its own answer button.

Set `active` only for the newest question while no turn is running. An inactive graph keeps the last edit. When reopening a past message, pass its saved assignment as `picked` to restore a matching value on first render. Unsent edits live only in the mounted graph. The fraction feature already supplies the theme, answer components and react-native-svg.

## The tests

Run `npx jest --ci` in the assembled app. The graph tests cover lookup, all four families, invalid text, signs and defaults, fixed scales, decimal steps and bounds, the original curve, screen-reader controls, touch sizes, prediction choices, sending once and restoring a saved answer. The web tests exercise both table entries, prediction and fallback choices, focus, pointer capture requests, cancellation, keyboard and button steps, clamping, the ghost, freezing and a single submission. The fraction and base tests run alongside them.

## Checks it meets

`none`. The examples show that a prediction can precede a change and that only a deliberate answer sends the resulting value.
