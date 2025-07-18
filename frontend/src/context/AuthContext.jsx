import React, { createContext, useState, useContext, useEffect } from 'react'
import api, { apiMethods } from "../services/api";

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem('isAuthenticated') === 'true'
  )

  const login = async (username, password) => {
    try {
      const response = await apiMethods.login({ username, password })
      // Сохраняем токен для будущих запросов
      localStorage.setItem('token', response.data.token)
      localStorage.setItem('isAuthenticated', 'true')
      setIsAuthenticated(true)
      // Устанавливаем заголовок авторизации
      api.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
      return true
    } catch (error) {
      console.error('Login error:', error.message)
      return false
    }
  };

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('isAuthenticated')
    setIsAuthenticated(false)
    delete api.defaults.headers.common['Authorization'];
  };

  // Добавляем перехватчик для авторизации
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    }
  }, [isAuthenticated])

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)