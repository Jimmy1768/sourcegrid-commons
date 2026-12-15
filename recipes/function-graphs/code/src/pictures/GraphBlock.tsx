import { useMemo, useRef, useState } from 'react'
import { Pressable, Text, View, type GestureResponderEvent } from 'react-native'
import Svg, { Line, Path, Text as Label } from 'react-native-svg'

import { DEFAULT_WIDTH, resolveTheme, type PictureTheme } from './FractionPicture'
import { Answers, type FractionBlockProps } from './PictureWithAnswers'
import { atValue, formula, readGraph, signed, stepped, type Graph } from './graph'
import { graphFrame } from './graphGeometry'

type Props = FractionBlockProps & { graph: Graph }

function Plot({ original, current, width, theme }: {
  original: Graph; current: Graph; width: number; theme: PictureTheme
}) {
  const frame = useMemo(() => graphFrame(original, width), [original, width])
  const initial = useMemo(() => frame.path(original), [frame, original])
  const { start, end, top, bottom, x, y, axis } = frame
  const label = { fontSize: 11, fill: theme.text }
  const grid = { stroke: theme.text, strokeOpacity: 0.13 }
  return (
    <Svg testID="graph-plot" width="100%" height={frame.height} viewBox={`0 0 ${width} ${frame.height}`}>
      {frame.xTicks.map(n => <Line key={n} x1={x(n)} x2={x(n)} y1={top} y2={bottom} {...grid} />)}
      {frame.yTicks.map(n => <Line key={n} x1={start} x2={end} y1={y(n)} y2={y(n)} {...grid} />)}
      <Line x1={start} x2={end} y1={y(0)} y2={y(0)} stroke={theme.arrow} />
      <Line x1={axis} x2={axis} y1={top} y2={bottom} stroke={theme.arrow} />
      {frame.xTicks.map(n => <Line key={n} x1={x(n)} x2={x(n)} y1={y(0) - 3} y2={y(0) + 3} stroke={theme.arrow} />)}
      {frame.yTicks.map(n => <Line key={n} x1={axis - 3} x2={axis + 3} y1={y(n)} y2={y(n)} stroke={theme.arrow} />)}
      {frame.xTicks.map(n => (
        <Label key={n} x={x(n)} y={bottom + 16} textAnchor="middle" {...label}>{signed(n)}</Label>
      ))}
      {frame.yTicks.map(n => (
        <Label key={n} x={start - 5} y={y(n) + 4} textAnchor="end" {...label}>{signed(n)}</Label>
      ))}
      <Label x={axis} y={11} textAnchor="middle" {...label}>y</Label>
      <Label x={end + 6} y={y(0) + 4} {...label}>x</Label>
      {original !== current && (
        <Path testID="graph-ghost" d={initial} fill="none" stroke={theme.buttonText} strokeOpacity={0.32} strokeWidth={2.5} strokeDasharray="5 4" />
      )}
      <Path testID="graph-curve" d={original === current ? initial : frame.path(current)} fill="none"
        stroke={theme.buttonText} strokeWidth={3} strokeLinejoin="round" />
    </Svg>
  )
}

function Drawing({ graph, width = DEFAULT_WIDTH, active = true, onAnswer, picked, theme }: Props) {
  const colours = resolveTheme(theme)
  const { live } = graph
  const initial = live ? graph.values[live.key] : 0
  // Restore once on mount. Later replies must not move an edited graph.
  const [value, setValue] = useState(() => {
    if (!live || active || !picked) return initial
    const saved = Number(picked.slice(4))
    return picked === live.key + ' = ' + saved && stepped(live, initial, (saved - initial) / live.step) === saved
      ? saved : initial
  })
  const [submitted, setSubmitted] = useState(false)
  const sent = useRef(false)
  const drag = useRef({ x: 0, value: initial })
  const enabled = !!live && active && !submitted
  const current = value === initial ? graph : atValue(graph, value)
  const { parts, text } = formula(current)
  const answer = live ? live.key + ' = ' + value : ''
  const selected = submitted || picked === answer
  const target = Math.max(48, colours.target)
  const type = { color: colours.buttonText, fontSize: colours.fontSize }
  const button = {
    minHeight: target, minWidth: target, alignItems: 'center', justifyContent: 'center',
    backgroundColor: colours.buttonBackground, borderRadius: colours.buttonRadius,
    borderColor: colours.buttonBorder, borderWidth: 2, borderBottomWidth: 4,
  } as const
  const description = graph.family + ' graph, ' + text + (live ? (enabled ? '. Change ' : '. ') + live.key + ' = ' + value : '')

  const move = (steps: number) => {
    if (enabled && live) setValue(old => stepped(live, old, steps))
  }
  // Use screen coordinates so a change in the width of a number cannot move the drag origin.
  const gesture = {
    onStartShouldSetResponder: () => enabled,
    onResponderGrant: (e: GestureResponderEvent) => { drag.current = { x: e.nativeEvent.pageX, value } },
    onResponderMove: (e: GestureResponderEvent) => {
      if (!enabled || !live) return
      const distance = e.nativeEvent.pageX - drag.current.x
      setValue(stepped(live, drag.current.value, distance / 18))
    },
  }
  function stepButton(direction: number) {
    if (!live) return null
    const disabled = !enabled || value === (direction < 0 ? live.min : live.max)
    return (
      <Pressable accessibilityRole="button" accessibilityLabel={(direction < 0 ? 'Decrease ' : 'Increase ') + live.key}
        disabled={disabled} accessibilityState={{ disabled }} onPress={() => move(direction)}
        style={[button, { opacity: disabled ? 0.4 : 1 }]}>
        <Text style={[type, { fontSize: 24 }]}>{direction < 0 ? '−' : '+'}</Text>
      </Pressable>
    )
  }

  return (
    <View style={{ width: '100%', gap: 8, alignItems: 'center' }}>
      <View testID="graph-formula" accessible accessibilityRole="image" accessibilityLabel={description}
        {...gesture} style={{ minHeight: live ? target : 0, width: '100%', justifyContent: 'center' }}>
        <Text style={{ fontSize: colours.fontSize + 2, color: colours.text, textAlign: 'center', fontWeight: '600' }}>
          {parts[0]}{parts[1] && <Text style={{ backgroundColor: colours.shaded, textDecorationLine: 'underline' }}>{parts[1]}</Text>}{parts[2]}
        </Text>
      </View>
      {live && (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 6, width: '100%' }}>
          {stepButton(-1)}
          <View {...gesture} testID="graph-number" accessible accessibilityRole="adjustable"
            accessibilityLabel={live.key} accessibilityHint="Drag sideways to change the number."
            accessibilityState={{ disabled: !enabled }}
            accessibilityValue={{ min: live.min, max: live.max, now: value }}
            accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
            onAccessibilityAction={e => move(e.nativeEvent.actionName === 'increment' ? 1 : -1)}
            style={[button, { flexGrow: 1, flexBasis: target, maxWidth: 150, borderColor: colours.shaded, opacity: enabled ? 1 : 0.6 }]}>
            <Text numberOfLines={1} adjustsFontSizeToFit style={[type, { textAlign: 'center', fontWeight: '600' }]}>{live.key} = {signed(value)}</Text>
            <Text style={type}>↔</Text>
          </View>
          {stepButton(1)}
        </View>
      )}
      <View style={{ width: '100%', backgroundColor: colours.unshaded, borderRadius: colours.buttonRadius }}
        accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <Plot original={graph} current={current} width={Math.max(160, width)} theme={colours} />
      </View>
      {live && (
        <Pressable testID="graph-answer" accessibilityRole="button" accessibilityLabel={answer}
          disabled={!enabled} accessibilityState={{ disabled: !enabled, selected }}
          style={[button, { paddingHorizontal: 18, opacity: enabled || selected ? 1 : 0.4 },
            selected && { borderColor: colours.buttonText, backgroundColor: colours.pickedBackground }]}
          onPress={() => {
            if (!enabled || sent.current || !onAnswer) return
            sent.current = true
            setSubmitted(true)
            onAnswer(answer)
          }}>
          <Text style={type}>{answer}</Text>
        </Pressable>
      )}
    </View>
  )
}

export function GraphBlock(props: FractionBlockProps) {
  const graph = useMemo(() => readGraph(props.text), [props.text])
  if (graph?.live) return <Drawing key={props.text} {...props} graph={graph} />
  return (
    <View style={{ alignItems: 'center', gap: 8 }}>
      {graph ? <Drawing {...props} graph={graph} /> : (
        <Text style={{ color: resolveTheme(props.theme).text }}>{props.text}</Text>
      )}
      <Answers {...props} />
    </View>
  )
}
