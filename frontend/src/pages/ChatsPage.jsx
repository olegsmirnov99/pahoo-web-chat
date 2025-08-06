import React, { useState, useEffect } from 'react'
import ChatList from '../components/ChatList'
import ChatWindow from '../components/ChatWindow'
import Layout from '../components/Layout'
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const ChatsPage = () => {
  const [activeChat, setActiveChat] = useState(null)
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated) navigate('/login')
  }, [isAuthenticated, navigate])

  return (
    <Layout showLogo={false}>
      <div className="chat-container">
        <ChatList activeChat={activeChat} setActiveChat={setActiveChat} />
        <ChatWindow activeChat={activeChat} />
      </div>
    </Layout>
  )
}

export default ChatsPage