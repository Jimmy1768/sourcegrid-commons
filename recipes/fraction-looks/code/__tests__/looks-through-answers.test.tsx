/** @jest-environment jsdom */
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { render } from '@testing-library/react-native';
import { Path } from 'react-native-svg';
import { PictureWithAnswers } from '../src/pictures/PictureWithAnswers';
import { PictureWithAnswers as WebAnswers } from '../src/pictures/PictureWithAnswers.web';
import { defaultTheme, resolveTheme } from '../src/pictures/FractionPicture';
import { defaultTheme as webTheme, resolveTheme as resolveWeb } from '../src/pictures/FractionPicture.web';
import { describeFraction, layoutPictures } from '../src/pictures/geometry';
import { pictureParts } from '../src/pictures/looks';

// PictureWithAnswers forwards theme. The key reaches Shape only because
// FractionPicture's defaultTheme and resolveTheme carry it on both platforms.
const fraction = { numerator: 2, denominator: 3 };
const colours = { shaded: '#3377aa', unshaded: '#111827', outline: '#ffffff' };
const environments = globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean };

for (const [model, look] of [['circle', 'pizza'], ['strip', 'chocolate']] as const) {
  const props = { model, fractions: [fraction], width: 320 };
  const box = layoutPictures(model, 1, props.width).boxes[0];
  const expected = (name: string) => pictureParts(model, fraction, box, name, colours).flat();
  const label = describeFraction(model, fraction);

  test(look + ' through phone answers emits every primitive in order', () => {
    expect(defaultTheme.look).toBe('plain');
    expect(resolveTheme({ look }).look).toBe(look);
    const view = render(<PictureWithAnswers {...props} theme={colours} />);
    const plain = JSON.stringify(view.toJSON());
    function check(name: string) {
      view.rerender(<PictureWithAnswers {...props} theme={{ ...colours, look: name }} />);
      expect(view.getByRole('image', { name: label })).toBeTruthy();
      const nodes = view.UNSAFE_root.findAllByType(Path);
      expect(nodes.map(({ props: p }) => ({
        d: p.d, fill: p.fill, stroke: p.stroke, strokeWidth: p.strokeWidth, dash: p.strokeDasharray,
      }))).toEqual(expected(name));
      expect(nodes.map(n => n.props.testID).filter(Boolean)).toEqual(['part-0-0', 'part-0-1', 'part-0-2']);
    }
    check('plain');
    expect(JSON.stringify(view.toJSON())).toBe(plain);
    check(look);
    expect(JSON.stringify(view.toJSON())).not.toBe(plain);
  });

  test(look + ' through web answers emits every primitive in order', () => {
    expect(webTheme.look).toBe('plain');
    expect(resolveWeb({ look }).look).toBe(look);
    const previous = environments.IS_REACT_ACT_ENVIRONMENT;
    environments.IS_REACT_ACT_ENVIRONMENT = true;
    const host = document.createElement('div');
    const root = createRoot(host);
    function draw(name?: string) {
      const theme = name === undefined ? colours : { ...colours, look: name };
      act(() => root.render(<WebAnswers {...props} theme={theme} />));
      expect(host.querySelector('[role="img"]')?.getAttribute('aria-label')).toBe(label);
      const paths = Array.from(host.querySelectorAll('svg path'));
      expect(paths.map(p => ({
        d: p.getAttribute('d'), fill: p.getAttribute('fill'), stroke: p.getAttribute('stroke'),
        strokeWidth: p.getAttribute('stroke-width'), dash: p.getAttribute('stroke-dasharray'),
      }))).toEqual(expected(name ?? 'plain').map(p => ({
        ...p, strokeWidth: String(p.strokeWidth), dash: p.dash?.join(' ') ?? null,
      })));
      expect(paths.map(p => p.getAttribute('data-testid')).filter(Boolean))
        .toEqual(['part-0-0', 'part-0-1', 'part-0-2']);
      return host.innerHTML;
    }
    try {
      const plain = draw();
      expect(draw('plain')).toBe(plain);
      expect(draw(look)).not.toBe(plain);
    } finally {
      act(() => root.unmount());
      environments.IS_REACT_ACT_ENVIRONMENT = previous;
    }
  });
}
