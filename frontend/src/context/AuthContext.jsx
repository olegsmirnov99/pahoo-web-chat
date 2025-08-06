import React, { createContext, useState, useContext, useEffect } from 'react'
import api, { apiMethods } from "../services/api";

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem('isAuthenticated') === 'true'
  )

  const login = async (identifier, password) => {
    console.log('[AUTH] Попытка входа:', { identifier });
    try {
      const response = await apiMethods.login({ identifier, password });
      console.log('[AUTH] Ответ сервера:', response.data);
      
      if (response.data.token) {
        console.log('[AUTH] Токен получен');
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('isAuthenticated', 'true');
        setIsAuthenticated(true);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('isAuthenticated');
    setIsAuthenticated(false);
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