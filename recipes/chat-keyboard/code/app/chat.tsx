import { Stack } from 'expo-router'
import { useState } from 'react'
import { StyleSheet, Text } from 'react-native'
import { ChatInput } from '../src/chat/ChatInput'
import { ChatScreen } from '../src/chat/ChatScreen'

// Enough history to scroll before opening the keyboard.
const history = Array.from({ length: 40 }, (_, index) => ({
  id: String(40 - index),
  text: `Message ${40 - index}`,
}))

export default function ChatRoute() {
  const [messages, setMessages] = useState(history)

  function send(text: string) {
    setMessages(previous => [{ id: String(previous.length + 1), text }, ...previous])
  }

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <ChatScreen
        messages={messages}
        renderMessage={message => <Text style={styles.message}>{message.text}</Text>}
        input={<ChatInput onSend={send} />}
      />
    </>
  )
}

const styles = StyleSheet.create({
  message: {
    alignSelf: 'flex-start', marginHorizontal: 12, marginVertical: 4, padding: 12,
    borderRadius: 12, backgroundColor: '#e0edff', color: '#102030', fontSize: 16,
  },
})
