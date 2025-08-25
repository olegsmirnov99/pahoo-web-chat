import React, { useEffect, useState } from 'react'
import { apiMethods } from '../services/api'

const UserList = ({ show, onClose, onUserSelect }) => {
  const [users, setUsers] = useState([])
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!show) return
    
    apiMethods.getUsers()
      .then(res => setUsers(res.data || []))
      .catch(err => console.error('Не удалось загрузить пользователей:', err))
  }, [show])

  const filtered = users.filter(u =>
    (u.username || '').toLowerCase().includes(query.toLowerCase())
  )

  if (!show) return null

  return (
    <div className="modal-backdrop" style={{
      position: 'fixed', inset: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      zIndex: 1000
    }}>
      <div className="modal-content" style={{
        background: 'white', padding: 20, borderRadius: 10,
        width: '80%', maxWidth: 420
      }}>
        <h2 style={{ marginBottom: 12 }}>Выберите пользователя</h2>

        <div className="search-box" style={{ marginBottom: 12 }}>
          <input
            type="text"
            placeholder="Поиск пользователей..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <i className='bx bx-search' />
        </div>

        <ul style={{ listStyle: 'none', padding: 0, maxHeight: 360, overflowY: 'auto' }}>
          {filtered.map(user => (
            <li
              key={user.id}
              style={{
                padding: '10px',
                cursor: 'pointer',
                borderBottom: '1px solid #eee',
                display: 'flex',
                alignItems: 'center'
              }}
              onClick={() => onUserSelect(user)}
            >
              <div className="avatar" style={{
                width: 40, height: 40, borderRadius: '50%',
                background: '#D2691E', color: 'white',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginRight: 10
              }}>
                {(user.username || '?').charAt(0)}
              </div>
              <span>{user.username}</span>
            </li>
          ))}
          {filtered.length === 0 && (
            <li style={{ padding: '10px', color: '#777' }}>
              Пользователи не найдены
            </li>
          )}
        </ul>

        <button
          onClick={onClose}
          className="btn-dark"
          style={{ marginTop: 16 }}
        >
          Закрыть
        </button>
      </div>
    </div>
  )
}

export default UserList
