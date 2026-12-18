jest.mock('react-native-keyboard-controller', () => require('react-native-keyboard-controller/jest'))

import React from 'react'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { Text } from 'react-native'
import { SafeAreaInsetsContext } from 'react-native-safe-area-context'
import { fireEvent, render, screen } from '@testing-library/react-native'
import { ChatScreen } from '../src/chat/ChatScreen'
import { ChatInput } from '../src/chat/ChatInput'

test('the conversation renders three messages and the input below a header', () => {
  const messages = ['Third', 'Second', 'First'].map(id => ({ id }))
  render(
    <SafeAreaInsetsContext.Provider value={{ top: 20, bottom: 12, left: 0, right: 0 }}>
      <ChatScreen
        header={<Text>Conversation</Text>}
        messages={messages}
        renderMessage={message => <Text>{message.id}</Text>}
        input={<ChatInput onSend={jest.fn()} />}
      />
    </SafeAreaInsetsContext.Provider>
  )
  expect(screen.getByText('Conversation')).toBeTruthy()
  for (const message of messages) expect(screen.getByText(message.id)).toBeTruthy()
  expect(screen.getByLabelText('Message').props.multiline).toBe(true)
})

test('Send trims once and clears the draft', () => {
  const onSend = jest.fn()
  render(<ChatInput onSend={onSend} />)
  fireEvent.changeText(screen.getByLabelText('Message'), '  First\nsecond  ')
  fireEvent.press(screen.getByRole('button', { name: 'Send' }))
  expect(onSend.mock.calls).toEqual([['First\nsecond']])
  expect(screen.getByLabelText('Message').props.value).toBe('')
})

test.each(['', '   '])('Send ignores a blank draft %p', draft => {
  const onSend = jest.fn()
  render(<ChatInput onSend={onSend} />)
  fireEvent.changeText(screen.getByLabelText('Message'), draft)
  fireEvent.press(screen.getByRole('button', { name: 'Send' }))
  expect(onSend).not.toHaveBeenCalled()
})

test('only the navigator offset may be numeric in the screen props', () => {
  const source = readFileSync(join(__dirname, '../src/chat/ChatScreen.tsx'), 'utf8')
  const props = source.match(/export type ChatScreenProps<Message> = \{([\s\S]*?)\n\}/)
  expect(props).not.toBeNull()
  expect(props[1]).not.toMatch(/keyboard|height/i)
  expect(props[1]).toMatch(/^\s*topOffset\?: number$/m)
  expect(props[1].replace('topOffset?: number', '')).not.toMatch(/\bnumber\b/)
})
