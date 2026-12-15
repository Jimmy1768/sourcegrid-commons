import React from 'react'
import { StyleSheet } from 'react-native'
import { render, fireEvent } from '@testing-library/react-native'
import { readGraph, yAt, atValue, formula, stepped } from '../src/pictures/graph'
import { graphFrame } from '../src/pictures/graphGeometry'
import { GraphBlock } from '../src/pictures/GraphBlock'
import { rendererFor } from '../src/pictures/renderers'

const source = 'sine\na = 2 live 0.5 to 4 step 0.5'
const graph = body => readGraph('graph ' + body)
const liveBlock = (onAnswer, active = true, picked) => (
  <GraphBlock text={'graph ' + source} active={active} picked={picked} onAnswer={onAnswer} />
)

test.each([
  ['line', 'x', 2, 2],
  ['parabola', 'x²', -2, 4],
  ['sine', 'sin(x)', Math.PI / 2, 1],
  ['cosine', 'cos(x)', Math.PI, -1],
  ['line\nm = 2\nb = -3', '2x − 3', 4, 5],
  ['line\nm=-1', '−x', -1, 1],
  ['line\nm=0\nb=-2', '−2', 1, -2],
  ['parabola\na = -1\nh = -2\nk = 1', '−(x + 2)² + 1', -2, 1],
  ['parabola\na=0\nh=1', '0', 3, 0],
  ['sine\na=-2\nb=3\nc=-1', '−2sin(3x) − 1', Math.PI / 6, -3],
  ['cosine\nb=0\na=0.1\nc=0.2', '0.3', 9, 0.3],
  ['cosine\na=2\nb=-1\nc=-2', '2cos(−x) − 2', Math.PI, -4],
])('reads, formats and evaluates %s', (body, expected, x, y) => {
  expect(rendererFor('graph ' + body)).toBe(GraphBlock)
  expect(formula(graph(body)).text).toBe('y = ' + expected)
  expect(yAt(graph(body), x)).toBeCloseTo(y)
  const app = render(<GraphBlock text={'graph ' + body} />)
  expect(app.getByLabelText(body.split('\n')[0] + ' graph, y = ' + expected)).toBeTruthy()
  expect(app.queryByTestId('graph-answer')).toBeNull()
})

test.each([
  'tangent', 'line extra', 'line\na=2', 'line\nm=2\nm=3', 'sine\na=Infinity', 'line\ny=2x',
  'line\nm=101', 'line\nm=0.001', 'sine\nb=5', 'line\nx = 2 to 2', 'line\nx = 4 to -1',
  'cosine\nx = -101 to 1', 'line\nx=0 to 2\nx=1 to 4', 'line\nx=1 to 1.5',
  'line\nm=2 live 0 to 1 step 1', 'line\nm=0 live 0 to 1 step 0',
  'line\nm=0 live 0 to 2 step -1', 'line\nm=1 live 2 to 0 step 1',
  'line\nm=0 live 0 to 3 step 2', 'line\nm=1 live 0 to 4 step 2',
  'line\nm=1 live 0 to 4 step 1\nb=1 live 0 to 2 step 1',
  'sine\nb=1 live 0 to 10 step 1', 'parabola\nh=2 live -200 to 200 step 1',
])('rejects %s as plain text and preserves answers', body => {
  expect(graph(body)).toBeNull()
  const app = render(<GraphBlock text={'graph ' + body} choices={['Yes', 'No']} />)
  expect(app.getByText('graph ' + body, { normalizer: s => s })).toBeVisible()
  expect(app.queryByTestId('graph-formula')).toBeNull()
  expect(app.getByRole('button', { name: 'Yes' })).toBeEnabled()
})

test('decimal steps stay exact and clamp at both ends', () => {
  const { live, left, right } = graph('line\r\n\nm = 0.2 live -1 to 1 step 0.1\nx = -3 to 2')
  expect([left, right]).toEqual([-3, 2])
  expect(stepped(live, 0.2, 1)).toBe(0.3)
  expect(stepped(live, 0.2, 90)).toBe(1)
  expect(stepped(live, 0.2, -90)).toBe(-1)
})

test.each([source, 'parabola\nh=1 live -3 to 3 step 1', 'line\nm=0 live -2 to 2 step 1', 'cosine\nb=1 live -4 to 4 step 1'])(
  'all curves stay in a fixed frame for %s', body => {
    const g = graph(body)
    const f = graphFrame(g, 200)
    for (let n = g.live.min; n <= g.live.max; n += g.live.step) {
      const changed = atValue(g, n)
      for (let i = 0; i <= 20; i++) {
        const x = g.left + (g.right - g.left) * i / 20
        const y = f.y(yAt(changed, x))
        expect(y).toBeGreaterThanOrEqual(f.top)
        expect(y).toBeLessThanOrEqual(f.bottom)
      }
    }
  }
)

function drag(node, distance) {
  expect(node.props.onStartShouldSetResponder()).toBe(true)
  fireEvent(node, 'responderGrant', { nativeEvent: { pageX: 100 } })
  fireEvent(node, 'responderMove', { nativeEvent: { pageX: 100 + distance } })
}

test('formula and number drag locally, ghost compares the original, only the button sends once', () => {
  const send = jest.fn()
  const app = render(liveBlock(send))
  const original = app.getByTestId('graph-curve', { includeHiddenElements: true }).props.d
  expect(app.queryByTestId('graph-ghost', { includeHiddenElements: true })).toBeNull()
  drag(app.getByTestId('graph-formula'), 18)
  expect(app.getByLabelText('sine graph, y = 2.5sin(x). Change a = 2.5')).toBeTruthy()
  expect(app.getByTestId('graph-ghost', { includeHiddenElements: true }).props.d).toEqual(original)
  expect(app.getByTestId('graph-curve', { includeHiddenElements: true }).props.d).not.toEqual(original)
  fireEvent.press(app.getByLabelText('Decrease a'))
  expect(app.queryByTestId('graph-ghost', { includeHiddenElements: true })).toBeNull()
  drag(app.getByTestId('graph-number'), -200)
  expect(app.getByLabelText('Decrease a')).toBeDisabled()
  fireEvent(app.getByTestId('graph-number'), 'accessibilityAction', { nativeEvent: { actionName: 'increment' } })
  expect(app.getByLabelText('sine graph, y = sin(x). Change a = 1')).toBeTruthy()
  drag(app.getByTestId('graph-number'), 200)
  expect(app.getByLabelText('Increase a')).toBeDisabled()
  expect(send).not.toHaveBeenCalled()
  fireEvent.press(app.getByTestId('graph-answer'))
  fireEvent.press(app.getByTestId('graph-answer'))
  expect(send).toHaveBeenCalledTimes(1)
  expect(send).toHaveBeenCalledWith('a = 4')
  expect(app.getByTestId('graph-answer')).toBeDisabled()
})

test('inactive controls freeze the last edit, and saved answers restore it', () => {
  const send = jest.fn()
  const app = render(liveBlock(send))
  fireEvent.press(app.getByLabelText('Increase a'))
  for (const picked of [undefined, 'a = 3']) {
    app.rerender(liveBlock(send, false, picked))
    expect(app.getByTestId('graph-number').props.onStartShouldSetResponder()).toBe(false)
    fireEvent.press(app.getByLabelText('Increase a'))
    fireEvent.press(app.getByTestId('graph-answer'))
    expect(app.getByLabelText('sine graph, y = 2.5sin(x). a = 2.5')).toBeTruthy()
    expect(app.getByTestId('graph-answer')).toBeDisabled()
  }
  expect(send).not.toHaveBeenCalled()
  app.unmount()
  const saved = render(liveBlock(send, false, 'a = 3'))
  expect(saved.getByLabelText('sine graph, y = 3sin(x). a = 3')).toBeTruthy()
  expect(saved.getByTestId('graph-answer').props.accessibilityState.selected).toBe(true)
})

test.each([[180, 36], [600, 60]])('uses the supplied width %i and theme with full touch targets', (width, target) => {
  const theme = { target, buttonBackground: '#daeaff', buttonRadius: 0 }
  const app = render(<GraphBlock text={'graph ' + source} width={width} theme={theme} />)
  expect(app.getByTestId('graph-plot', { includeHiddenElements: true }).props.vbWidth).toBe(width)
  for (const node of [app.getByTestId('graph-number'), ...app.getAllByRole('button')]) {
    const style = StyleSheet.flatten(node.props.style)
    expect(style.minHeight).toBeGreaterThanOrEqual(Math.max(target, 48))
    expect(style.minWidth).toBeGreaterThanOrEqual(Math.max(target, 48))
    expect(style.backgroundColor).toBe(theme.buttonBackground)
    expect(style.borderRadius).toBe(0)
  }
})

test('a still graph keeps the prediction question and choices', () => {
  const send = jest.fn()
  const app = render(<GraphBlock text="graph line" question="Slope?" choices={['1', '2']} onAnswer={send} />)
  expect(app.getByText('Slope?')).toBeVisible()
  fireEvent.press(app.getByRole('button', { name: '1' }))
  expect(send).toHaveBeenCalledWith('1')
  expect(app.queryByRole('adjustable')).toBeNull()
})
