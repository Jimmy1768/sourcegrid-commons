Give fraction circles a pizza look and strips a chocolate bar look through the existing picture theme.

# Fraction looks

## What it is

A feature on `fraction-pictures` for the phone and web. The project chooses the look. The model has no say and the block grammar stays the same. A project that wants no food pictures can use `fraction-pictures` alone.

The screen-reader text is unchanged for every look. A look is decoration. The child must hear the parts and the shaded count, for example “a circle in 4 equal parts, 1 shaded”.

### The rules a look keeps

1. The geometry supplies each outline and its fill area. Shade the first numerator parts clockwise from twelve on a circle or from the left on a strip.
2. Give each shaded part the same marks in the same relative position. Pizza has cheese, an inner band of crust and one round topping at the slice's centre of area. Chocolate has one inset rectangle forming a bevel in each shaded cell. Counting toppings or bevels counts shaded parts.
3. Leave clear parts undecorated with the theme's unshaded fill. For food pictures, use a dashed outline so they read as gone. Each dash takes a quarter of the shorter edge and each gap a twelfth, giving at least three repeats per side. Below 24 points the gap would be under two points, so use a solid outline to keep small parts countable.
4. Keep every decoration inside its part. The crust is a filled band. A shaded part stays the same size as a clear one and the whole keeps its plain bounds.
5. Omit marks under four points across. Marks scale with the picture and have to fit the part. At 60 points wide only fills and outlines remain, even for a single part.
6. The food colours are fixed in `looks.ts`. The project keeps its outline, text and unshaded colours. Check for at least 3:1 contrast between the shaded fill and the unshaded fill when choosing a palette.

### Left out

Groups of animals, apples, oranges, model-drawn images, cakes, pies and glasses are outside this Recipe. A later look needs one more entry in `looks.ts` and its tests.

## The files

- `src/pictures/looks.ts` turns each part into an ordered list of paths shared by both platforms.
- `src/pictures/FractionPicture.tsx` replaces the phone drawing with one react-native-svg Path per entry.
- `src/pictures/FractionPicture.web.tsx` replaces the web drawing with one browser SVG path per entry.
- `__tests__/looks.test.ts` checks the geometry, decoration and colours.
- `__tests__/looks-through-answers.test.tsx` checks both drawings through the answer components.

## Generic names

The theme key `look` defaults to `'plain'`. Use `'pizza'` for a circle and `'chocolate'` for a strip. Unknown names and mismatched shapes fall back to plain. Plain uses the original theme fills and solid outlines.

## What to wire

Lay `fraction-pictures` on `mobile-app`, then add this feature. Copy `src/pictures/looks.ts` and replace `src/pictures/FractionPicture.tsx` and `src/pictures/FractionPicture.web.tsx` whole. A web app copies only `FractionPicture.web.tsx` and `looks.ts` over its existing fraction files.

Choose the look in one place in the project using what it knows of the person. The Recipe does not know ages. A suggested mapping gives young children pizza and chocolate bar, and middle and older children plain shapes. This Recipe also suggests trying the looks with the middle group. The project decides.

Pass `theme={{ ...colours, look }}` where the project already supplies the theme. For example, with the project's own `useFood` choice and the shape already known:

```tsx
const look = useFood ? (model === 'circle' ? 'pizza' : 'chocolate') : 'plain';
return <PictureWithAnswers model={model} fractions={fractions} theme={{ ...colours, look }} />;
```

If the project's copy differs, add `looks.ts` and graft the change at three points in each drawing file.

1. Replace the `Shape` body and bring in its path imports.
2. Add the theme's `look` key to `PictureTheme`.
3. Carry the key through `resolveTheme` and `defaultTheme`. A project with its own resolver must carry it there or the picture silently draws plain.

Keep the project's own screen-reader text and geometry copy as they are. No new package or native code is added, so no new build or raised version is needed.

## The tests

Run the assembled app's Jest suite, including the unchanged `fraction-pictures` tests for the original drawing and answers. The new tests cover every fraction through twelfths at minimum and larger widths, mark placement, equal bounds, dashes, fallback and contrast against the default and a dark theme. The phone and jsdom tests check each platform's ordered paths against the shared list and compare omitted and explicit plain themes.

## Checks it meets

`none`. The tests check that the look preserves the fraction and its spoken description.
