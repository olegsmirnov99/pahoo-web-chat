import axios from 'axios';

// Создаем экземпляр Axios с базовыми настройками
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:1111',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  console.log('Отправка запроса:', config.method, config.url, config.data);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Добавляем перехватчик для автоматической обработки ошибок
api.interceptors.response.use(
  response => {
    console.log('Response:', response.data);
    return response;
  },
  error => {
    console.error('Ошибка запроса:', error);
    if (error.response) {
      // Сервер ответил с кодом ошибки
      return Promise.reject({
        message: error.response.data.message || 'Ошибка сервера',
        status: error.response.status
      });
    } else if (error.request) {
      // Запрос был сделан, но ответ не получен
      return Promise.reject({ message: 'Нет ответа от сервера' })
    } else {
      // Ошибка при настройке запроса
      return Promise.reject({ message: 'Ошибка настройки запроса' })
    }
  }
)

export default api;

export const apiMethods = {
  register: (userData) => api.post('/register', userData),
  login: (credentials) => api.post('/login', credentials),
  getProfile: () => api.get('/profile/me'),
  getChats: () => api.get('/chats'),
  createChat: (chatData) => api.post('/chats', chatData),
  getMessages: (chatId) => api.get(`/chats/${chatId}/messages`),
  sendMessage: (chatId, content) => api.post(`/chats/${chatId}/messages`, { content })
};