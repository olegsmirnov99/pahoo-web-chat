import React, { useState, useEffect, useRef } from 'react'
import useChat from '../hooks/useChat'

const ChatWindow = ({ activeChat }) => {
  const [message, setMessage] = useState('')
  const { messages, sendMessage } = useChat(activeChat)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (message.trim()) {
      sendMessage(message)
      setMessage('')
    }
  }

  return (
    <main className="chat-window">
      <div id="messages">
        {messages.length === 0 && !activeChat ? (
          <div className="empty-state">
            <i className='bx bx-chat'></i>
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
          disabled={!activeChat}
          required 
        />
        <button type="submit" disabled={!activeChat || !message.trim()}>Отправить</button>
      </form>
    </main>
  )
}

export default ChatWindow