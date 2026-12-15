import { atValue, yAt, type Graph } from './graph'

// With one live parameter the extremes occur at range endpoints or at the
// vertex. Include zero and keep this scale fixed while the child experiments.
function limits(graph: Graph) {
  const { live, left, right } = graph
  const extremes = live ? [atValue(graph, live.min), atValue(graph, live.max)] : [graph]
  const ys = [0]
  for (const g of extremes) {
    const { a, c, k } = g.values
    if (g.family === 'sine' || g.family === 'cosine') ys.push(c - a, c + a)
    else {
      ys.push(yAt(g, left), yAt(g, right))
      if (g.family === 'parabola') ys.push(k)
    }
  }
  const low = Math.min(...ys), high = Math.max(...ys)
  const pad = high === low ? 1 : (high - low) * 0.12
  return [low - pad, high + pad] as const
}

function ticks(low: number, high: number, count: number) {
  const raw = (high - low) / count
  const power = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 5, 10].map(n => n * power).find(n => n >= raw) ?? power * 10
  const result: number[] = []
  for (let i = Math.ceil(low / step); i <= Math.floor(high / step); i++) result.push(Number((i * step).toPrecision(8)))
  return result
}

export function graphFrame(graph: Graph, width: number) {
  const { left, right } = graph
  const [low, high] = limits(graph)
  const height = Math.max(172, Math.min(290, Math.round(width * 0.65)))
  const yTicks = ticks(low, high, 6)
  const start = 9 + 7 * Math.max(...yTicks.map(n => String(n).length))
  const end = width - 20, top = 16, bottom = height - 26
  // Allow space for a signed decimal near either edge of a narrow window.
  const xTicks = ticks(left, right, Math.max(2, Math.min(7, Math.floor((end - start) / 40))))
  const x = (n: number) => start + (end - start) * (n - left) / (right - left)
  const y = (n: number) => bottom - (bottom - top) * (n - low) / (high - low)
  const axis = x(Math.max(left, Math.min(right, 0)))
  function path(g: Graph) {
    const steps = g.family === 'line' ? 1 : 256
    const points = []
    for (let i = 0; i <= steps; i++) {
      const n = left + (right - left) * i / steps
      points.push(x(n).toFixed(2) + ' ' + y(yAt(g, n)).toFixed(2))
    }
    return 'M' + points.join(' L')
  }
  return { height, start, end, top, bottom, axis, x, y, xTicks, yTicks, path }
}
