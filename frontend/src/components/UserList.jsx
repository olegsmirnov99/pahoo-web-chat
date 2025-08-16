import React from 'react';

const UserList = ({ show, onClose, onUserSelect }) => {
    if (!show) return null;
    
    // заглушка данных пользователей
    const users = [
        { id: 3, name: "Petya Pedede" },
        { id: 4, name: "Lev Tigr" },
        { id: 5, name: "Nano mic" },
    ];

    return (
        <div className="modal-backdrop" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000
        }}>
            <div className="modal-content" style={{
                background: 'white',
                padding: '20px',
                borderRadius: '10px',
                width: '80%',
                maxWidth: '400px'
            }}>
                <h2>Выберите пользователя</h2>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    {users.map(user => (
                        <li key={user.id} 
                            style={{ 
                                padding: '10px', 
                                cursor: 'pointer',
                                borderBottom: '1px solid #eee',
                                display: 'flex',
                                alignItems: 'center'
                            }}
                            onClick={() => onUserSelect(user)}>
                            <div className="avatar" style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                background: '#D2691E',
                                color: 'white',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginRight: '10px'
                            }}>
                                {user.name.charAt(0)}
                            </div>
                            <span>{user.name}</span>
                        </li>
                    ))}
                </ul>
                <button 
                    onClick={onClose}
                    style={{
                        marginTop: '20px',
                        padding: '10px 20px',
                        background: '#333',
                        color: 'white',
                        border: 'none',
                        borderRadius: '40px',
                        cursor: 'pointer'
                    }}>
                    Закрыть
                </button>
            </div>
        </div>
    );
};

export default UserList;