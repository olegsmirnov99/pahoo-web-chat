import React, { useState, useEffect } from "react"

const ChatList = ({ activeChat, setActiveChat }) => {
    const [chats, setChats] = useState([])
    const [search, setSearch] = useState('')

    useEffect(() => {
    // Заглушка для демонстрации
    const demoChats = [
        { id: 1, name: "John Doe", lastMessage: "Привет! Как дела?" },
        { id: 2, name: "Jane Smith", lastMessage: "Когда встретимся?" },
    ]
    setChats(demoChats)
    }, [])

    const filteredChats = chats.filter(chat => 
        chat.name.toLowerCase().includes(search.toLowerCase())
    )

    return (
    <aside className="chat-list">
      <h2>Мои чаты</h2>
      <div className="search-box">
        <input 
          type="text" 
          placeholder="Поиск чатов..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <i className='bx bx-search'></i>
      </div>
      <ul id="chatList">
        {filteredChats.length === 0 ? (
          <li className="empty-state">
            <i className='bx bx-conversation'></i>
            <h3>У вас пока нет чатов</h3>
            <p>Начните новый разговор, чтобы увидеть его здесь</p>
          </li>
        ) : (
          filteredChats.map(chat => (
            <li 
              key={chat.id} 
              className={`chat-item ${activeChat?.id === chat.id ? 'active' : ''}`}
              onClick={() => setActiveChat(chat)}
            >
              <div className="avatar">
                {chat.name.charAt(0)}
              </div>
              <div className="chat-info">
                <div className="chat-name">{chat.name}</div>
                <div className="last-message">{chat.lastMessage}</div>
              </div>
            </li>
          ))
        )}
      </ul>
    </aside>
  )
}

export default ChatList
