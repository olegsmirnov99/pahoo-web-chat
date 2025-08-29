import React, { useState, useEffect } from 'react'
import ChatList from '../components/ChatList'
import ChatWindow from '../components/ChatWindow'
import Layout from '../components/Layout'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const ChatsPage = () => {
  const [activeChat, setActiveChat] = useState(null)
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated) navigate('/login')
  }, [isAuthenticated, navigate])

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <Layout showLogo={false}>
      <div className="chat-container">
        {isMobile ? (
          activeChat ? (
            <ChatWindow activeChat={activeChat} onBack={() => setActiveChat(null)} />
          ) : (
            <ChatList activeChat={activeChat} setActiveChat={setActiveChat} />
          )
        ) : (
          <>
            <ChatList activeChat={activeChat} setActiveChat={setActiveChat} />
            <ChatWindow activeChat={activeChat} />
          </>
        )}
      </div>
    </Layout>
  )
}

export default ChatsPage
