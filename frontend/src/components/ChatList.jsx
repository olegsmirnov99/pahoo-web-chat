import React, { useState, useEffect } from "react"
import UserListModal from "./UserList"

const ChatList = ({ activeChat, setActiveChat }) => {
    const [chats, setChats] = useState([])
    const [search, setSearch] = useState('')
    const [showUserModal, setShowUserModal] = useState(false) // cостояние для окна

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

    // обработчик выбора пользователя
    const handleUserSelect = (user) => {
        // проверяем есть ли уже чат с этим пользователем
        const existingChat = chats.find(chat => chat.id === user.id);
        
        if (existingChat) {
            setActiveChat(existingChat);
        } else {
            // создаем новый чат
            const newChat = {
                id: user.id,
                name: user.name,
                lastMessage: "Чат начат"
            };
            setChats(prev => [...prev, newChat]);
            setActiveChat(newChat);
        }
        setShowUserModal(false);
    }

    return (
        <aside className="chat-list">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2>Мои чаты</h2>
                <button 
                    onClick={() => setShowUserModal(true)}
                    style={{
                        background: '#333',
                        color: 'white',
                        border: 'none',
                        borderRadius: '50%',
                        width: '36px',
                        height: '36px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                    title="Начать новый чат">
                    <i className='bx bx-plus' style={{ fontSize: '24px' }}></i>
                </button>
            </div>
            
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
            
            {/* окно выбора пользователя */}
            <UserListModal 
                show={showUserModal} 
                onClose={() => setShowUserModal(false)}
                onUserSelect={handleUserSelect}
            />
        </aside>
    )
}

export default ChatList