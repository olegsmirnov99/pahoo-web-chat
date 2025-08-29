import React, { useState, useEffect, useRef } from 'react'
import useChat from '../hooks/useChat'

const ChatWindow = ({ activeChat, onBack }) => {
  const [message, setMessage] = useState('')
  const { messages, sendMessage } = useChat(activeChat)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (message.trim()) {
      sendMessage(message)
      setMessage('')
    }
  }

  if (!activeChat) {
    return (
      <main className="chat-window empty-state">
        <i className="bx bx-conversation"></i>
        <h3>Выберите чат</h3>
      </main>
    )
  }

  return (
    <main className="chat-window">
      <div className="chat-header">
        {onBack && (
          <button className="back-btn" onClick={onBack}>
            <i className="bx bx-arrow-back"></i>
          </button>
        )}
        <div className="header-info">
          <h3>{activeChat.name}</h3>
        </div>
      </div>

      <div id="messages">
        {messages.length === 0 ? (
          <div className="empty-state">
            <i className="bx bx-chat"></i>
            <h3>Новый чат с {activeChat.name}</h3>
            <p>Напишите первое сообщение</p>
          </div>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className={`message ${msg.sender === 'user' ? 'outgoing' : 'incoming'}`}
            >
              {msg.text}
              <div className="message-time">{msg.time}</div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <form id="messageForm" onSubmit={handleSubmit}>
        <input
          type="text"
          id="messageInput"
          placeholder="Введите сообщение..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
        <button type="submit" disabled={!message.trim()}>
          Отправить
        </button>
      </form>
    </main>
  )
}

export default ChatWindow
