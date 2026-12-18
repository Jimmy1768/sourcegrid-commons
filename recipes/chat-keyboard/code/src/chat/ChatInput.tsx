import { useState } from 'react'
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'

const MAX_LINES = 5
const LINE_HEIGHT = 22
const PADDING = 11

export function ChatInput({ onSend }: { onSend: (text: string) => void }) {
  const [draft, setDraft] = useState('')
  const text = draft.trim()

  function send() {
    if (!text) return
    onSend(text)
    setDraft('')
  }

  return (
    <View style={styles.row}>
      <TextInput
        multiline
        accessibilityLabel="Message"
        placeholder="Message"
        placeholderTextColor="#526070"
        value={draft}
        onChangeText={setDraft}
        style={styles.field}
      />
      <Pressable
        accessibilityRole="button"
        disabled={!text}
        onPress={send}
        style={[styles.button, !text && styles.disabled]}
      >
        <Text style={styles.label}>Send</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, padding: 12, backgroundColor: 'white' },
  field: {
    flex: 1, backgroundColor: '#eef2f6', color: '#102030', borderRadius: 12,
    fontSize: 16, lineHeight: LINE_HEIGHT, padding: PADDING,
    maxHeight: MAX_LINES * LINE_HEIGHT + 2 * PADDING,
  },
  button: {
    minHeight: 44, justifyContent: 'center', paddingHorizontal: 16,
    backgroundColor: '#0756b5', borderRadius: 12,
  },
  disabled: { backgroundColor: '#637181' },
  label: { color: 'white', fontWeight: '600', fontSize: 16 },
})
