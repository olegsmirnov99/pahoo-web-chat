import { useState, useEffect } from 'react'
import { apiMethods } from '../services/api'
import { socket } from '../socket'
import { useAuth } from '../context/AuthContext'

const useChat = (activeChat) => {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const { user } = useAuth()

  useEffect(() => {
    if (!activeChat) return

    setLoading(true)
    apiMethods.getMessages(activeChat.id)
      .then(res => setMessages(res.data))
      .catch(err => console.error('Ошибка загрузки сообщений:', err))
      .finally(() => setLoading(false))

    // Connect socket when chat is active
    socket.connect()

    // Join chat room
    socket.emit('join_chat', activeChat.id)

    // Listen for new messages
    const handleNewMessage = (message) => {
      const formattedMessage = {
        id: message.id,
        text: message.content,
        sender: message.user_id === user.id ? 'user' : 'other',
        time: new Date(message.timestamp).toLocaleTimeString(),
        username: message.User.username
      }
      setMessages(prev => [...prev, formattedMessage])
    }

    socket.on('new_message', handleNewMessage)

    // Cleanup on unmount or chat change
    return () => {
      socket.off('new_message', handleNewMessage)
      socket.disconnect()
    }
  }, [activeChat, user])

  const sendMessage = (text) => {
    if (!activeChat || !text.trim()) return

    socket.emit('send_message', {
      chatId: activeChat.id,
      content: text
    })
  }

  return { messages, sendMessage, loading }
}

export default useChat