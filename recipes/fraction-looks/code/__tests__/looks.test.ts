import { defaultTheme } from '../src/pictures/FractionPicture';
import { circleParts, layoutPictures, stripParts, OUTLINE_WIDTH, type Box } from '../src/pictures/geometry';
import { pictureParts, type Primitive } from '../src/pictures/looks';

// Red proof: shade index <= numerator and the ordered fills fail at 0/1.
// Stroke the crust along the outside arc and the zero-stroke and radius checks
// fail. Move a topping sideways or omit just one and the centroid or count fails.
// Changing a whole's bounds fails the exact geometry or containment checks.
const dark = { ...defaultTheme, unshaded: '#111827', outline: '#ffffff' };
const cases = [
  { model: 'circle', look: 'pizza', fill: '#cb7900', wrong: 'chocolate' },
  { model: 'strip', look: 'chocolate', fill: '#ad6849', wrong: 'pizza' },
] as const;

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(x => x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const x = luminance(a), y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

function rect(box: Box) {
  return `M ${box.x} ${box.y} H ${box.x + box.width} V ${box.y + box.height} H ${box.x} Z`;
}

// A rectangle is convex. Its extremes suffice for every point of the bevel.
function checkBevel(path: Primitive, cell: Box) {
  const [, left, top, , right, , bottom] = path.d.split(' ').map(Number);
  expect(path.d).toBe(`M ${left} ${top} H ${right} V ${bottom} H ${left} Z`);
  expect(left - cell.x).toBeCloseTo(top - cell.y);
  expect(left).toBeGreaterThan(cell.x);
  expect(top).toBeGreaterThan(cell.y);
  expect(left + right).toBeCloseTo(2 * cell.x + cell.width);
  expect(top + bottom).toBeCloseTo(2 * cell.y + cell.height);
  expect(Math.min(right - left, bottom - top)).toBeGreaterThanOrEqual(4 - 1e-8);
  expect(path.fill).toBe('#71381f');
}

// Check every SVG command, including the flags that select the side of an arc.
function checkPath(actual: string, expected: string) {
  const tokens = expected.split(' ');
  const found = actual.split(' ');
  expect(found).toHaveLength(tokens.length);
  expect(found.every((s, i) => s === tokens[i] || Math.abs(Number(s) - Number(tokens[i])) < 1e-7)).toBe(true);
}

function checkPizza([band, dot]: Primitive[], width: number, i: number, b: number) {
  const c = width / 2, radius = c - OUTLINE_WIDTH / 2;
  const half = Math.PI / b, angle = (2 * i + 1) * half;
  const distance = b === 1 ? 0 : 2 * radius * Math.sin(half) / (3 * half);
  const x = c + distance * Math.sin(angle), y = c - distance * Math.cos(angle);
  const r = Number(dot.d.split(' ')[4]);
  expect(dot.fill).toBe('#85162a');
  expect(r * 2).toBeGreaterThanOrEqual(4);
  expect(r * 2).toBeCloseTo(width * 0.06);
  if (b > 1) expect(r).toBeLessThan(distance * Math.sin(half));
  checkPath(dot.d, `M ${x} ${y-r} A ${r} ${r} 0 1 1 ${x} ${y+r} A ${r} ${r} 0 1 1 ${x} ${y-r} Z`);

  // Concentric arcs with opposite sweeps and radial ends lie entirely between
  // the two radii. The angular interval is strictly inside this sector.
  const outer = radius - 1, inner = outer - radius * 0.12;
  expect(distance + r).toBeLessThan(inner);
  expect(band.fill).toBe('#79370f');
  if (b === 1) {
    const ring = (n: number, s: number) =>
      `M ${c} ${c-n} A ${n} ${n} 0 1 ${s} ${c} ${c+n} A ${n} ${n} 0 1 ${s} ${c} ${c-n} Z`;
    checkPath(band.d, ring(outer, 1) + ' ' + ring(inner, 0));
  } else {
    const margin = Math.asin(1 / inner);
    const start = i * 2 * half + margin, end = (i + 1) * 2 * half - margin;
    expect(start).toBeLessThan(end);
    const at = (n: number, a: number) => `${c+n*Math.sin(a)} ${c-n*Math.cos(a)}`;
    checkPath(band.d, `M ${at(outer, start)} A ${outer} ${outer} 0 0 1 ${at(outer, end)} ` +
      `L ${at(inner, end)} A ${inner} ${inner} 0 0 0 ${at(inner, start)} Z`);
  }
}

for (const { model, look, fill, wrong } of cases) {
  test(look + ' keeps three-to-one contrast on light and dark backgrounds', () => {
    for (const theme of [defaultTheme, dark]) {
      const box = layoutPictures(model, 1, 320).boxes[0];
      const [[solid], [clear]] = pictureParts(model, { numerator: 1, denominator: 2 }, box, look, theme);
      expect(solid.fill).toBe(fill);
      expect(clear.fill).toBe(theme.unshaded);
      expect(solid.stroke).toBe(theme.outline);
      for (const pair of [[solid.fill, clear.fill], [solid.stroke, solid.fill], [clear.stroke, clear.fill]]) {
        expect(contrast(pair[0], pair[1])).toBeGreaterThanOrEqual(3);
      }
    }
  });

  test(look + ' falls back to plain for mismatched and unknown names', () => {
    const box = layoutPictures(model, 1, 320).boxes[0];
    const draw = (name: string) => pictureParts(model, { numerator: 2, denominator: 3 }, box, name, dark);
    for (const name of [wrong, 'unknown', 'constructor']) expect(draw(name)).toEqual(draw('plain'));
  });

  for (const available of [60, 320]) {
    const box = layoutPictures(model, 1, available).boxes[0];
    for (let b = 1; b <= 12; b++) {
      test(`${look} and plain keep every a/${b} in its original bounds at width ${box.width}`, () => {
        for (let a = 0; a <= b; a++) {
          const fraction = { numerator: a, denominator: b };
          const cells = stripParts(fraction, box.width, box.height);
          const radius = (box.width - OUTLINE_WIDTH) / 2;
          const edge = model === 'circle' ? Math.min(radius, 2 * Math.PI * radius / b)
            : Math.min(cells[0].width, cells[0].height);
          const paths = model === 'circle' ? circleParts(fraction, box.width).map(p => p.path) : cells.map(rect);
          const plain = pictureParts(model, fraction, box, 'plain', defaultTheme);
          const parts = pictureParts(model, fraction, box, look, defaultTheme);
          expect(parts).toHaveLength(b);
          expect(parts.filter(([p]) => p.fill === fill)).toHaveLength(a);
          // Identical base paths and stroke widths plus contained, unstroked
          // marks imply equal union bounds, including the two-arc whole.
          expect(plain).toEqual(paths.map((d, i) => [{
            d, fill: i < a ? defaultTheme.shaded : defaultTheme.unshaded,
            stroke: defaultTheme.outline, strokeWidth: OUTLINE_WIDTH,
          }]));
          parts.forEach(([base, ...marks], i) => {
            expect(base).toEqual({
              ...plain[i][0], fill: i < a ? fill : defaultTheme.unshaded,
              ...(i >= a && edge >= 24 ? { dash: [edge / 4, edge / 12] } : {}),
            });
            const count = i >= a || available === 60 ? 0 : model === 'circle' ? 2 : 1;
            expect(marks).toHaveLength(count);
            if (!count) return;
            for (const mark of marks) expect(mark).toMatchObject({ stroke: 'none', strokeWidth: 0 });
            if (model === 'circle') checkPizza(marks, box.width, i, b);
            else {
              checkBevel(marks[0], cells[i]);
              const top = (p: Primitive) => Number(p.d.split(' ')[2]);
              expect(top(marks[0])).toBe(top(parts[0][1]));
            }
          });
        }
      });
    }
  }
}
