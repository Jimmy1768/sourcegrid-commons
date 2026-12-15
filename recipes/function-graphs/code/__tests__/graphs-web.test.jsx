/** @jest-environment jsdom */
import React, { act } from 'react'
import { createRoot } from 'react-dom/client'
import { rendererFor } from '../src/pictures/renderers.web'

const live = 'graph sine\na = 2 live 0.5 to 4 step 0.5'
const Graph = rendererFor(live)
let host, root
const find = selector => host.querySelector(selector)
const slider = () => find('[role="slider"]')
const answer = () => find('[data-testid="graph-answer"]')
const curve = () => find('[data-testid="graph-curve"]').getAttribute('d')
const ghost = () => find('[data-testid="graph-ghost"]')
const draw = props => act(() => root.render(<Graph text={live} {...props} />))
const click = button => act(() => button.click())
const key = key => act(() => {
  slider().dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
})

// jsdom has no pointer capture. Dispatch the browser events with explicit pointer IDs.
function pointer(node, type, clientX, pointerId = 1) {
  const event = new MouseEvent(type, { bubbles: true, clientX })
  Object.defineProperty(event, 'pointerId', { value: pointerId })
  act(() => { node.dispatchEvent(event) })
}

beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true
  host = document.body.appendChild(document.createElement('div'))
  root = createRoot(host)
})
afterEach(() => {
  act(() => root.unmount())
  host.remove()
  delete globalThis.IS_REACT_ACT_ENVIRONMENT
})

test('one browser table draws fractions and still graphs with prediction choices', () => {
  const Fraction = rendererFor(' fraction strip')
  act(() => root.render(<Fraction text={'fraction strip\n1/2'} />))
  expect(find('svg rect')).toBeTruthy()
  expect(rendererFor('constructor')).toBeNull()
  const send = jest.fn()
  draw({ text: 'graph line\nm=2\nb=-3', question: 'Slope?', choices: ['2'], onAnswer: send })
  expect(find('svg').getAttribute('aria-label')).toContain('y = 2x − 3')
  expect(curve()).toMatch(/^M/)
  expect(slider()).toBeNull()
  expect(answer()).toBeNull()
  expect(host.textContent).toContain('Slope?')
  click(find('button'))
  expect(send).toHaveBeenCalledWith('2')
})

test('focusable slider, buttons and keyboard share the bounded value and fixed original', () => {
  draw({ theme: { buttonText: 'var(--ink)', target: 60, buttonRadius: 0 } })
  slider().focus()
  expect(document.activeElement).toBe(slider())
  expect(['label', 'valuemin', 'valuemax', 'valuenow'].map(k => slider().getAttribute('aria-' + k)))
    .toEqual(['a', '0.5', '4', '2'])
  expect(slider().style.minHeight).toBe('60px')
  expect(find('[data-testid="graph-curve"]').getAttribute('stroke')).toBe('var(--ink)')
  const original = curve()
  expect(ghost()).toBeNull()
  click(find('[aria-label="Increase a"]'))
  expect(curve()).not.toBe(original)
  expect(ghost().getAttribute('d')).toBe(original)
  expect(find('svg').getAttribute('aria-label')).toContain('2.5sin(x)')
  key('ArrowLeft')
  expect(ghost()).toBeNull()
  key('ArrowRight')
  expect(slider().getAttribute('aria-valuenow')).toBe('2.5')
  click(find('[aria-label="Decrease a"]'))
  expect(curve()).toBe(original)
  for (let i = 0; i < 8; i++) key('ArrowRight')
  expect(find('[aria-label="Increase a"]').disabled).toBe(true)
  expect(answer().textContent).toBe('a = 4')
})

test('dragging stays local, ignores other pointers and stops on cancel or release', () => {
  const send = jest.fn()
  draw({ onAnswer: send })
  for (const node of [slider(), find('[data-testid="graph-formula"]')]) {
    node.setPointerCapture = jest.fn()
    pointer(node, 'pointerdown', 100)
    expect(node.setPointerCapture).toHaveBeenCalledWith(1)
    pointer(node, 'pointermove', -300, 2)
    expect(answer().textContent).toBe('a = 2')
    pointer(node, 'pointermove', 118)
    expect(answer().textContent).toBe('a = 2.5')
    pointer(node, 'pointercancel', 118)
    pointer(node, 'pointermove', 250)
    expect(answer().textContent).toBe('a = 2.5')
    key('ArrowLeft')
  }
  pointer(slider(), 'pointerdown', 100)
  pointer(slider(), 'pointermove', -500)
  pointer(slider(), 'pointerup', -500)
  pointer(slider(), 'pointermove', 200)
  expect(answer().textContent).toBe('a = 0.5')
  expect(send).not.toHaveBeenCalled()
  click(answer())
  click(answer())
  key('ArrowRight')
  expect(send.mock.calls).toEqual([['a = 0.5']])
  expect(answer().disabled).toBe(true)
  expect(answer().textContent).toBe('a = 0.5')
})

test('an older graph freezes mid-drag and a saved answer restores on mount', () => {
  const send = jest.fn()
  draw({ onAnswer: send })
  key('ArrowRight')
  slider().setPointerCapture = jest.fn()
  pointer(slider(), 'pointerdown', 30)
  draw({ active: false, onAnswer: send })
  pointer(slider(), 'pointermove', 120)
  key('ArrowLeft')
  click(find('[aria-label="Increase a"]'))
  click(answer())
  expect(answer().textContent).toBe('a = 2.5')
  expect(send).not.toHaveBeenCalled()
  draw({ text: 'graph cosine\nb=1 live 0 to 3 step 1', active: false, picked: 'b = 3' })
  expect(find('svg').getAttribute('aria-label')).toContain('cos(3x)')
  expect(answer().getAttribute('aria-pressed')).toBe('true')
})

test('invalid text retains its line breaks and ordinary answers', () => {
  const text = 'graph line\nm=8 live 0 to 1 step 1'
  const send = jest.fn()
  draw({ text, choices: ['Again'], onAnswer: send })
  expect(host.textContent).toContain(text)
  expect(find('svg')).toBeNull()
  click(find('button'))
  expect(send).toHaveBeenCalledWith('Again')
})
