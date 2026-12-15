// Only the four fixed models are evaluated. Decimal steps use integer hundredths.
const names = { line: 'mb', parabola: 'ahk', sine: 'abc', cosine: 'abc' }
type Family = keyof typeof names
type Key = 'a' | 'b' | 'c' | 'h' | 'k' | 'm'
export type Live = { key: Key; min: number; max: number; step: number }
export type Graph = {
  family: Family
  values: Record<Key, number>
  left: number
  right: number
  live?: Live
}

const number = '(-?\\d{1,3}(?:\\.\\d{1,2})?)'
const assignment = new RegExp('^([abchkm]) *= *' + number + '(?: live ' + number + ' to ' + number + ' step ' + number + ')?$')
const windowLine = new RegExp('^x *= *' + number + ' to ' + number + '$')
const units = (n: number) => Math.round(n * 100)

export function readGraph(text: string): Graph | null {
  const lines = text.split(/\r?\n/).map(line => line.trim().replace(/\s+/g, ' ')).filter(Boolean)
  const head = /^graph (line|parabola|sine|cosine)$/.exec(lines.shift() ?? '')
  if (!head) return null
  const family = head[1] as Family
  const wave = family === 'sine' || family === 'cosine'
  const graph: Graph = {
    family, left: wave ? -6.28 : -5, right: wave ? 6.28 : 5,
    values: { a: 1, b: wave ? 1 : 0, c: 0, h: 0, k: 0, m: 1 },
  }
  const seen = new Set<string>()
  for (const line of lines) {
    const window = windowLine.exec(line)
    if (window) {
      if (seen.has('x')) return null
      seen.add('x')
      graph.left = Number(window[1])
      graph.right = Number(window[2])
      if (graph.left < -100 || graph.right > 100 || units(graph.right - graph.left) < 100) return null
      continue
    }
    const match = assignment.exec(line)
    if (!match) return null
    const key = match[1] as Key
    const value = Number(match[2])
    if (seen.has(key) || !names[family].includes(key) || Math.abs(value) > 100) return null
    seen.add(key)
    graph.values[key] = value
    if (match[3] !== undefined) {
      const min = Number(match[3]), max = Number(match[4]), step = Number(match[5])
      if (graph.live || min < -100 || max > 100 || min >= max || value < min || value > max ||
          step <= 0 || units(max - min) % units(step) || units(value - min) % units(step)) return null
      graph.live = { key, min, max, step }
    }
  }
  // Keep even the smallest plot readable, with at least 32 samples per cycle.
  const frequency = graph.live?.key === 'b' ? Math.max(Math.abs(graph.live.min), Math.abs(graph.live.max)) : Math.abs(graph.values.b)
  if (wave && frequency * (graph.right - graph.left) > 16 * Math.PI) return null
  return graph
}

export function stepped(live: Live, start: number, steps: number) {
  return Math.max(live.min, Math.min(live.max, (units(start) + Math.round(steps) * units(live.step)) / 100))
}

export function atValue(graph: Graph, value: number): Graph {
  return graph.live ? { ...graph, values: { ...graph.values, [graph.live.key]: value } } : graph
}

export function yAt({ family, values: { m, b, a, h, k, c } }: Graph, x: number) {
  switch (family) {
    case 'line': return m * x + b
    case 'parabola': return a * (x - h) ** 2 + k
    case 'sine': return a * Math.sin(b * x) + c
    case 'cosine': return a * Math.cos(b * x) + c
  }
}

export const signed = (n: number) => String(n).replace('-', '−')

// Mark the actual term, even when two coefficients have the same magnitude.
// A simplified-away coefficient remains adjustable by name below the formula.
export function formula({ family, values: v, live }: Graph) {
  const term = (key: Key) => {
    const n = String(Math.abs(v[key]))
    return live?.key === key ? '|' + n + '|' : n
  }
  const factor = (key: Key) => (v[key] < 0 ? '−' : '') + (Math.abs(v[key]) === 1 ? '' : term(key))
  function add(base: string, key: Key) {
    if (!base) return (v[key] < 0 ? '−' : '') + term(key)
    if (!v[key]) return base
    return base + ((key === 'h' ? -v.h : v[key]) < 0 ? ' − ' : ' + ') + term(key)
  }
  let expression: string
  if (family === 'line') expression = add(v.m ? factor('m') + 'x' : '', 'b')
  else if (family === 'parabola') {
    const square = v.h ? '(' + add('x', 'h') + ')²' : 'x²'
    expression = add(v.a ? factor('a') + square : '', 'k')
  } else if (!v.b) {
    expression = family === 'sine' ? signed(v.c) : signed(units(v.a + v.c) / 100)
  } else {
    const wave = (family === 'sine' ? 'sin(' : 'cos(') + factor('b') + 'x)'
    expression = add(v.a ? factor('a') + wave : '', 'c')
  }
  const parts = ('y = ' + expression).split('|')
  return { parts, text: parts.join('') }
}
