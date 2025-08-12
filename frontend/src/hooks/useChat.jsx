import { useState, useEffect } from 'react'
import { apiMethods } from '../services/api'

const useChat = (activeChat) => {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  // Загружаем историю при смене чата
  useEffect(() => {
    if (!activeChat) return

    setLoading(true)
    apiMethods.getMessages(activeChat.id)
      .then(res => setMessages(res.data))
      .catch(err => console.error('Ошибка загрузки сообщений:', err))
      .finally(() => setLoading(false))
  }, [activeChat])

  // Отправка сообщения
  const sendMessage = async (text) => {
    if (!activeChat || !text.trim()) return

    try {
      const res = await apiMethods.sendMessage(activeChat.id, text)
      // Добавляем отправленное сообщение в список
      setMessages(prev => [...prev, res.data])
    } catch (err) {
      console.error('Ошибка отправки сообщения:', err)
    }
  }

  return { messages, sendMessage, loading }
}

export default useChat
