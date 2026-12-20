import type { Fraction, Model } from './format';
import { circleParts, stripParts, OUTLINE_WIDTH, type Box, type SectorPart } from './geometry';

export interface Primitive {
  d: string;
  fill: string;
  stroke: string;
  strokeWidth: number;
  dash?: number[];
}

interface Colours {
  shaded: string;
  unshaded: string;
  outline: string;
}

const CHEESE = '#cb7900';
const CRUST = '#79370f';
const TOPPING = '#85162a';
const CHOCOLATE = '#ad6849';
const BEVEL = '#71381f';
const MIN_MARK = 4;

// Three periods per short edge, with at least two points of air per gap.
function outline(d: string, shaded: boolean, fill: string, colours: Colours, edge?: number): Primitive {
  const path = {
    d, fill: shaded ? fill : colours.unshaded,
    stroke: colours.outline, strokeWidth: OUTLINE_WIDTH,
  };
  if (shaded || edge === undefined || edge < 24) return path;
  return { ...path, dash: [edge / 4, edge / 12] };
}

function decoration(d: string, fill: string): Primitive {
  return { d, fill, stroke: 'none', strokeWidth: 0 };
}

function rectangle({ x, y, width, height }: Box, inset = 0): string {
  const left = x + inset, right = x + width - inset;
  const top = y + inset, bottom = y + height - inset;
  return `M ${left} ${top} H ${right} V ${bottom} H ${left} Z`;
}

// Reverse the inner circle so a whole pizza's crust has a hole.
function disk(x: number, y: number, r: number, sweep = 1): string {
  const arc = `A ${r} ${r} 0 1 ${sweep} ${x}`;
  return `M ${x} ${y - r} ${arc} ${y + r} ${arc} ${y - r} Z`;
}

function pizzaMarks(part: SectorPart, centre: number, radius: number): Primitive[] {
  const half = (part.endAngle - part.startAngle) * Math.PI / 360;
  const mid = part.startAngle * Math.PI / 180 + half;
  const whole = half === Math.PI;
  // A sector's area centroid lies on its bisector, 2R sin(h)/(3h) from the centre.
  const distance = whole ? 0 : 2 * radius * Math.sin(half) / (3 * half);
  const outer = radius - OUTLINE_WIDTH / 2;
  const inner = outer - radius * 0.12;
  const sideRoom = whole ? radius : distance * Math.sin(half) - OUTLINE_WIDTH / 2;
  const r = Math.min(centre * 0.06, sideRoom, inner - distance);
  if (r < MIN_MARK / 2) return [];

  const point = (rad: number, angle: number) =>
    `${centre + rad * Math.sin(angle)} ${centre - rad * Math.cos(angle)}`;
  // Keep the band clear of the two radial outlines, even at its inner edge.
  const span = half - Math.asin(OUTLINE_WIDTH / (2 * inner));
  const band = whole
    ? `${disk(centre, centre, outer)} ${disk(centre, centre, inner, 0)}`
    : `M ${point(outer, mid - span)} A ${outer} ${outer} 0 0 1 ${point(outer, mid + span)} ` +
      `L ${point(inner, mid + span)} A ${inner} ${inner} 0 0 0 ${point(inner, mid - span)} Z`;
  const topping = disk(centre + distance * Math.sin(mid), centre - distance * Math.cos(mid), r);
  return [decoration(band, CRUST), decoration(topping, TOPPING)];
}

// The first path always owns the part's fill, outline and test id.
export function pictureParts(
  model: Model, fraction: Fraction, box: Box, look: string, colours: Colours,
): Primitive[][] {
  if (model === 'circle') {
    const pizza = look === 'pizza';
    const centre = box.width / 2;
    const radius = centre - OUTLINE_WIDTH / 2;
    const edge = Math.min(radius, 2 * Math.PI * radius / fraction.denominator);
    return circleParts(fraction, box.width).map(part => {
      const base = outline(part.path, part.shaded, pizza ? CHEESE : colours.shaded, colours, pizza ? edge : undefined);
      return pizza && part.shaded ? [base, ...pizzaMarks(part, centre, radius)] : [base];
    });
  }

  const chocolate = look === 'chocolate';
  return stripParts(fraction, box.width, box.height).map(cell => {
    const edge = Math.min(cell.width, cell.height);
    const base = outline(rectangle(cell), cell.shaded, chocolate ? CHOCOLATE : colours.shaded,
      colours, chocolate ? edge : undefined);
    // Limit the bevel's short side to the same proportion as a topping.
    const size = Math.min(box.width * 0.06, edge - 2 * OUTLINE_WIDTH);
    if (!chocolate || !cell.shaded || size < MIN_MARK) return [base];
    return [base, decoration(rectangle(cell, (edge - size) / 2), BEVEL)];
  });
}
