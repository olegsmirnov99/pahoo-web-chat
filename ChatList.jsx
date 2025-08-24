import React, { useState, useEffect } from "react"
import { apiMethods } from '../services/api'

const ChatList = ({ activeChat, setActiveChat }) => {
    const [chats, setChats] = useState([])
    const [search, setSearch] = useState('')
    const [showUserModal, setShowUserModal] = useState(false) // cостояние для окна

    useEffect(() => {
      apiMethods.getChats()
        .then(res => setChats(res.data))
        .catch(err => console.error(err))
    }, [])

    const filteredChats = chats.filter(chat => 
        chat.name.toLowerCase().includes(search.toLowerCase())
    )

    // обработчик выбора пользователя
    const handleUserSelect = async (user) => {
        try {
            // Проверяем существующий чат (теперь по participants)
            const existingChat = chats.find(chat => 
                chat.participants?.some(p => p.id === user.id)
            );
            
            if (existingChat) {
                setActiveChat(existingChat);
            } else {
                // Создаем чат на бэкенде
                const { data } = await apiMethods.createChat({
                    participants: [user.id],
                    type: 'private'
                });
                
                // Обновляем список чатов
                setChats(prev => [...prev, {
                    id: data.id, // Используем ID из бэкенда
                    name: data.participants.find(p => p.id !== user.id)?.username || user.name,
                    lastMessage: "Чат начат",
                    participants: data.participants // Сохраняем участников
                }]);
                
                setActiveChat(data);
            }
            setShowUserModal(false);
        } catch (err) {
            console.error('Ошибка создания чата:', err);
            alert(err.response?.data?.error || 'Не удалось создать чат');
        }
    };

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