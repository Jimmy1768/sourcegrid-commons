'use client'

import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { DEFAULT_WIDTH, resolveTheme, type PictureTheme } from './FractionPicture.web'
import type { FractionBlockProps } from './PictureWithAnswers.web'
import { atValue, formula, readGraph, signed, stepped, type Graph } from './graph'
import { graphFrame } from './graphGeometry'

export type GraphBlockProps = FractionBlockProps & {
  theme?: Partial<PictureTheme & { target: number; fontSize: number; buttonRadius: number }>
}

function Plot({ original, current, width, theme, description }: {
  original: Graph; current: Graph; width: number; theme: PictureTheme; description: string
}) {
  const frame = useMemo(() => graphFrame(original, width), [original, width])
  const initial = useMemo(() => frame.path(original), [frame, original])
  const { start, end, top, bottom, x, y, axis } = frame
  const label = { fontSize: 11, fill: theme.text }
  const grid = { stroke: theme.text, strokeOpacity: 0.13 }
  return (
    <svg role="img" aria-label={description} data-testid="graph-plot" width="100%" style={{ display: 'block', background: theme.unshaded }} viewBox={`0 0 ${width} ${frame.height}`}>
      {frame.xTicks.map(n => <line key={n} x1={x(n)} x2={x(n)} y1={top} y2={bottom} {...grid} />)}
      {frame.yTicks.map(n => <line key={n} x1={start} x2={end} y1={y(n)} y2={y(n)} {...grid} />)}
      <line x1={start} x2={end} y1={y(0)} y2={y(0)} stroke={theme.arrow} />
      <line x1={axis} x2={axis} y1={top} y2={bottom} stroke={theme.arrow} />
      {frame.xTicks.map(n => <line key={n} x1={x(n)} x2={x(n)} y1={y(0) - 3} y2={y(0) + 3} stroke={theme.arrow} />)}
      {frame.yTicks.map(n => <line key={n} x1={axis - 3} x2={axis + 3} y1={y(n)} y2={y(n)} stroke={theme.arrow} />)}
      {frame.xTicks.map(n => (
        <text key={n} x={x(n)} y={bottom + 16} textAnchor="middle" {...label}>{signed(n)}</text>
      ))}
      {frame.yTicks.map(n => (
        <text key={n} x={start - 5} y={y(n) + 4} textAnchor="end" {...label}>{signed(n)}</text>
      ))}
      <text x={axis} y={11} textAnchor="middle" {...label}>y</text>
      <text x={end + 6} y={y(0) + 4} {...label}>x</text>
      {original !== current && (
        <path data-testid="graph-ghost" d={initial} fill="none" stroke={theme.buttonText} strokeOpacity={0.32} strokeWidth={2.5} strokeDasharray="5 4" />
      )}
      <path data-testid="graph-curve" d={original === current ? initial : frame.path(current)} fill="none"
        stroke={theme.buttonText} strokeWidth={3} strokeLinejoin="round" />
    </svg>
  )
}

const row: CSSProperties = { display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8 }

function Drawing({ graph, text, width = DEFAULT_WIDTH, active = true, onAnswer, picked,
  question, choices = [], theme }: GraphBlockProps & { graph: Graph | null }) {
  const colours = resolveTheme(theme)
  const target = Math.max(48, theme?.target ?? 48)
  const fontSize = theme?.fontSize ?? 16
  const button: CSSProperties = {
    boxSizing: 'border-box', minWidth: target, minHeight: target, maxWidth: '100%',
    fontFamily: 'inherit', fontSize, color: colours.buttonText, backgroundColor: colours.buttonBackground,
    border: '2px solid ' + colours.buttonBorder, borderRadius: theme?.buttonRadius ?? 10,
    padding: '4px 10px', overflowWrap: 'anywhere',
  }
  const live = graph?.live
  const initial = graph && live ? graph.values[live.key] : 0
  // Restore only on mount. A later answer must not replace an edit in progress.
  const [value, setValue] = useState(() => {
    if (!live || active || !picked) return initial
    const saved = Number(picked.slice(4))
    return picked === live.key + ' = ' + saved && stepped(live, initial, (saved - initial) / live.step) === saved
      ? saved : initial
  })
  const [submitted, setSubmitted] = useState(false)
  const sent = useRef(false)
  const enabled = !!live && active && !submitted
  const drag = useRef<{ id: number; x: number; start: number } | null>(null)
  useEffect(() => { if (!enabled) drag.current = null }, [enabled])

  function endDrag(e: PointerEvent) {
    if (drag.current?.id === e.pointerId) drag.current = null
  }
  const gesture = {
    onPointerDown(e: PointerEvent) {
      if (!enabled || e.button !== 0 || drag.current) return
      e.currentTarget.setPointerCapture(e.pointerId)
      drag.current = { id: e.pointerId, x: e.clientX, start: value }
    },
    onPointerMove(e: PointerEvent) {
      const origin = drag.current
      if (!enabled || !live || origin?.id !== e.pointerId) return
      setValue(stepped(live, origin.start, (e.clientX - origin.x) / 18))
    },
    onPointerUp: endDrag, onPointerCancel: endDrag, onLostPointerCapture: endDrag,
  }
  const handle: CSSProperties = enabled
    ? { touchAction: 'pan-y', cursor: 'ew-resize', userSelect: 'none' } : {}
  function move(steps: number) {
    if (enabled && live) setValue(old => stepped(live, old, steps))
  }
  function stepButton(direction: number) {
    if (!live) return null
    const disabled = !enabled || value === (direction < 0 ? live.min : live.max)
    return (
      <button type="button" aria-label={(direction < 0 ? 'Decrease ' : 'Increase ') + live.key}
        disabled={disabled} onClick={() => move(direction)}
        style={{ ...button, opacity: disabled ? 0.45 : 1 }}>{direction < 0 ? '−' : '+'}</button>
    )
  }
  const current = graph && value !== initial ? atValue(graph, value) : graph
  const notation = current && formula(current)
  const answer = live ? live.key + ' = ' + value : ''
  const selected = submitted || picked === answer

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 8, textAlign: 'center',
      color: colours.text, fontSize, width, maxWidth: '100%', overflowWrap: 'anywhere' }}>
      {notation ? (
        <div data-testid="graph-formula" {...gesture} style={{ ...handle, minHeight: live ? target : 0,
          alignContent: 'center', fontSize: fontSize + 2, fontWeight: 600 }}>
          {notation.parts[0]}{notation.parts[1] && (
            <span style={{ backgroundColor: colours.shaded, textDecoration: 'underline' }}>{notation.parts[1]}</span>
          )}{notation.parts[2]}
        </div>
      ) : <div style={{ whiteSpace: 'pre-wrap' }}>{text}</div>}
      {live && (
        <div style={row}>
          {stepButton(-1)}
          <div role="slider" tabIndex={enabled ? 0 : -1} aria-label={live.key} aria-disabled={!enabled}
            aria-valuemin={live.min} aria-valuemax={live.max} aria-valuenow={value}
            {...gesture} onKeyDown={e => {
              if (!enabled) return
              switch (e.key) {
                case 'ArrowLeft': case 'ArrowDown': move(-1); break
                case 'ArrowRight': case 'ArrowUp': move(1); break
                case 'Home': setValue(live.min); break
                case 'End': setValue(live.max); break
                default: return
              }
              e.preventDefault()
            }}
            style={{ ...button, ...handle, display: 'grid', alignContent: 'center', fontWeight: 600,
              flex: '1 1 ' + target + 'px', maxWidth: 150, opacity: enabled ? 1 : 0.6 }}>
            {live.key} = {signed(value)} ↔
          </div>
          {stepButton(1)}
        </div>
      )}
      {graph && current && notation && (
        <Plot original={graph} current={current} width={Math.max(160, width)} theme={colours}
          description={graph.family + ' graph, ' + notation.text + (live ? '. ' + answer : '')} />
      )}
      {live ? (
        <button type="button" data-testid="graph-answer" disabled={!enabled} aria-pressed={selected}
          style={{ ...button, justifySelf: 'center', backgroundColor: selected ? colours.pickedBackground : colours.buttonBackground }}
          onClick={() => {
            if (!enabled || sent.current || !onAnswer) return
            sent.current = true
            setSubmitted(true)
            onAnswer(answer)
          }}>{answer}</button>
      ) : (
        <>
          {question && <div>{question}</div>}
          {choices.length > 0 && <div style={row}>
            {choices.map((words, index) => (
              <button key={index} type="button" disabled={!active} aria-pressed={picked === words}
                style={{ ...button, backgroundColor: picked === words ? colours.pickedBackground : colours.buttonBackground,
                  opacity: active || picked === words ? 1 : 0.45 }}
                onClick={() => onAnswer?.(words)}>{words}</button>
            ))}
          </div>}
        </>
      )}
    </div>
  )
}

export function GraphBlock(props: GraphBlockProps) {
  const graph = useMemo(() => readGraph(props.text), [props.text])
  return <Drawing key={props.text} {...props} graph={graph} />
}
