import type { ReactElement, ReactNode } from 'react'
import { FlatList, View } from 'react-native'
import { KeyboardAvoidingView } from 'react-native-keyboard-controller'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const BEHAVIOR = 'padding'

export type ChatScreenProps<Message> = {
  messages: readonly Message[]
  renderMessage: (message: Message) => ReactElement
  input: ReactNode
  header?: ReactNode
  topOffset?: number
}

export function ChatScreen<Message extends { id: string }>({
  messages, renderMessage, input, header, topOffset = 0,
}: ChatScreenProps<Message>) {
  const insets = useSafeAreaInsets()

  // Controller 1.18.5, components/KeyboardAvoidingView/index.tsx lines 101-108:
  // the frame starts at y=0 in both parent and window and spans the screen.
  // Zero offset therefore gives the keyboard height alone. Only an external
  // navigator header moves the origin. Safe-area padding stays inside.
  return (
    <KeyboardAvoidingView
      behavior={BEHAVIOR}
      keyboardVerticalOffset={topOffset}
      style={{ flex: 1, paddingTop: insets.top }}
    >
      {header}
      <FlatList
        style={{ flex: 1 }}
        inverted
        data={messages}
        keyExtractor={message => message.id}
        renderItem={({ item }) => renderMessage(item)}
      />
      <View style={{ paddingBottom: insets.bottom }}>{input}</View>
    </KeyboardAvoidingView>
  )
}
