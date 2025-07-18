import axios from 'axios';

// Создаем экземпляр Axios с базовыми настройками
const api = axios.create({
  // Пока что без .env
  baseURL: 'http://localhost:1111',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Добавляем перехватчик для автоматической обработки ошибок
api.interceptors.response.use(
  response => response,
  error => {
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
  checkServerStatus: () => api.get('/'),
  register: (userData) => api.post('/register', {
    username: userData.username,
    password: userData.password
  }),
  login: (credentials) => api.post('/login', credentials),
  getChats: () => api.get('/chats'),
  sendMessage: (message) => api.post('/messages', message)
};