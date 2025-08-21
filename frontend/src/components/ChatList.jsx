import React, { useState, useEffect } from "react"
import { apiMethods } from '../services/api'
import UserList from './UserList'

const ChatList = ({ activeChat, setActiveChat }) => {
  const [chats, setChats] = useState([])
  const [search, setSearch] = useState('')
  const [showUserModal, setShowUserModal] = useState(false)

  useEffect(() => {
    apiMethods.getChats()
      .then(res => setChats(res.data || []))
      .catch(err => console.error(err))
  }, [])

  const filteredChats = chats.filter(chat =>
    (chat?.name || '').toLowerCase().includes(search.toLowerCase())
  )

  const handleUserSelect = async (user) => {
    try {
      // если чат уже есть локально — просто активируем
      const existing = chats.find(c => c.participantId === user.id || c.id === user.chatId)
      if (existing) {
        setActiveChat(existing)
        return setShowUserModal(false)
      }

      // иначе — создаём или получаем с бэка
      // сделай у себя такой метод/маршрут: POST /chats/with { userId }
      const { data: chat } = await apiMethods.getOrCreateChat(user.id)

      setChats(prev => {
        const exists = prev.some(c => c.id === chat.id)
        return exists ? prev : [...prev, chat]
      })
      setActiveChat(chat)
    } catch (e) {
      console.error('Не удалось создать/получить чат:', e)
      // на крайний случай — локовая заглушка, чтобы UI не зависал
      const fallback = { id: user.id, name: user.name, lastMessage: 'Чат начат' }
      setChats(prev => [...prev, fallback])
      setActiveChat(fallback)
    } finally {
      setShowUserModal(false)
    }
  }

  return (
    <aside className="chat-list">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Мои чаты</h2>

        {/* кнопка "новый чат" */}
        <button
          onClick={() => setShowUserModal(true)}
          className="add-chat-btn"
          title="Начать новый чат"
        >
          <i className='bx bx-plus' style={{ fontSize: '24px' }} />
        </button>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Поиск чатов..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <i className='bx bx-search' />
      </div>

      <ul id="chatList">
        {filteredChats.length === 0 ? (
          <li className="empty-state">
            <i className='bx bx-conversation' />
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
                {(chat.name || '?').charAt(0)}
              </div>
              <div className="chat-info">
                <div className="chat-name">{chat.name}</div>
                <div className="last-message">{chat.lastMessage}</div>
              </div>
            </li>
          ))
        )}
      </ul>

      {/* окно со списком пользователей */}
      <UserList
        show={showUserModal}
        onClose={() => setShowUserModal(false)}
        onUserSelect={handleUserSelect}
      />
    </aside>
  )
}

export default ChatList