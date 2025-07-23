import { useState, useEffect } from 'react'

const useChat = (activeChat) => {
  const [messages, setMessages] = useState([])

  useEffect(() => {
    if (activeChat) {
      // Загрузка сообщений для активного чата
      setMessages([])
    }
  }, [activeChat])

  const sendMessage = (text) => {
    if (!activeChat) return

    const newMessage = {
      text,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    setMessages(prev => [...prev, newMessage])

    // Автоматический ответ
    setTimeout(() => {
      const reply = {
        text: `Это автоматический ответ. Ваше сообщение было: "${text}"`,
        sender: 'bot',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
      setMessages(prev => [...prev, reply])
    }, 1000)
  }

  return { messages, sendMessage }
}

export default useChat