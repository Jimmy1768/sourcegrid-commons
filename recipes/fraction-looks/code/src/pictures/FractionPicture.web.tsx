// Draws fraction pictures for the web with the browser's own svg elements:
// circles or strips, one size for every whole, the fraction in standard notation
// under each shape unless a button labels it, and a text alternative on each
// picture.
//
// This is the web version of FractionPicture.tsx. React Native's platform-file
// convention picks that file on the phone (Metro) and this one in a web build that
// resolves the .web.tsx extension. It takes the same props and follows the same
// design, but it pulls in no native code and no phone file: only react's types
// and the shared files (format.ts, geometry.ts, looks.ts).
//
// It draws what it is given and decides nothing: format.ts reads the block,
// geometry.ts places things.
//
// The theme selects colours and an optional look from looks.ts. Defaults mean the
// picture draws with no theme at all. The theme names and defaults are this
// file's own copy, so the web never reaches into a phone file for them.

import type { CSSProperties } from 'react';

import { fractionText, type Fraction, type Model } from './format';
import {
  LABEL_HEIGHT,
  describeFraction,
  layoutPictures,
  type Box,
  type Layout,
} from './geometry';
import { pictureParts } from './looks';

export interface PictureTheme {
  look: string;
  shaded: string; // the shaded parts
  unshaded: string; // the parts left clear
  outline: string; // the lines between parts and round the whole
  text: string; // the fraction under a shape
  arrow: string; // the arrows from buttons to shapes
  buttonBackground: string;
  buttonBorder: string;
  buttonText: string;
  pickedBackground: string; // the button the child picked, once the question is past
}

export const defaultTheme: PictureTheme = {
  look: 'plain',
  shaded: '#4f8cff',
  unshaded: '#ffffff',
  outline: '#1f2937',
  text: '#111827',
  arrow: '#374151',
  buttonBackground: '#ffffff',
  buttonBorder: '#1f2937',
  buttonText: '#111827',
  pickedBackground: '#dbeafe',
};

// The defaults, with any value the caller passed laid over them.
export function resolveTheme(theme: Partial<PictureTheme> = {}): PictureTheme {
  const resolved = { ...defaultTheme };
  for (const key of Object.keys(theme) as (keyof PictureTheme)[]) {
    const value = theme[key];
    if (value) resolved[key] = value;
  }
  return resolved;
}

// The width a picture is drawn in when the caller names none.
export const DEFAULT_WIDTH = 320;

export interface FractionPictureProps {
  model: Model;
  fractions: readonly Fraction[];
  // Where each shape sits. PictureWithAnswers passes the one it planned, with
  // room kept for buttons; left out, the pictures are laid out in `width`.
  layout?: Layout;
  width?: number;
  // Per shape: true when a button names it, so the shape drops its label.
  // Left out, every shape shows its fraction.
  named?: readonly boolean[];
  theme?: Partial<PictureTheme>;
}

interface ShapeProps {
  model: Model;
  fraction: Fraction;
  box: Box;
  index: number;
  theme: PictureTheme;
}

function Shape({ model, fraction, box, index, theme }: ShapeProps) {
  const parts = pictureParts(model, fraction, box, theme.look, theme);
  // The wrapper round the shape carries the text alternative; the drawing itself
  // is hidden from a screen reader so the parts are not read one by one.
  return (
    <svg
      width={box.width}
      height={box.height}
      viewBox={`0 0 ${box.width} ${box.height}`}
      aria-hidden="true"
      focusable="false"
      style={{ display: 'block' }}
    >
      {parts.map((part, i) => part.map(({ d, fill, stroke, strokeWidth, dash }, j) => (
        <path
          key={`${i}-${j}`}
          data-testid={j === 0 ? `part-${index}-${i}` : undefined}
          d={d}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          strokeDasharray={dash?.join(' ')}
        />
      )))}
    </svg>
  );
}

export function FractionPicture({
  model,
  fractions,
  layout,
  width = DEFAULT_WIDTH,
  named = [],
  theme,
}: FractionPictureProps) {
  const colours = resolveTheme(theme);
  const plan = layout ?? layoutPictures(model, fractions.length, width);

  return (
    <div
      data-testid="fraction-picture"
      style={{ position: 'relative', width: plan.width, height: plan.height }}
    >
      {fractions.map((fraction, index) => {
        const box = plan.boxes[index];
        if (!box) return null;
        const label: CSSProperties = {
          position: 'absolute',
          left: 0,
          top: box.height,
          width: box.width,
          height: LABEL_HEIGHT,
          lineHeight: `${LABEL_HEIGHT}px`,
          fontSize: 16,
          textAlign: 'center',
          color: colours.text,
        };
        return (
          // The shape and its label are one picture to a screen reader, which says
          // the text alternative once and not the label as well.
          <div
            key={`${index}-${fractionText(fraction)}`}
            data-testid={`picture-${index}`}
            role="img"
            aria-label={describeFraction(model, fraction)}
            style={{
              position: 'absolute',
              left: box.x,
              top: box.y,
              width: box.width,
              height: box.height + LABEL_HEIGHT,
            }}
          >
            <Shape model={model} fraction={fraction} box={box} index={index} theme={colours} />
            {named[index] ? null : <div style={label}>{fractionText(fraction)}</div>}
          </div>
        );
      })}
    </div>
  );
}
