import React, { useState } from 'react'
import ChatList from '../components/ChatList'
import ChatWindow from '../components/ChatWindow'
import Layout from '../components/Layout'

const ChatsPage = () => {
  const [activeChat, setActiveChat] = useState(null)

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