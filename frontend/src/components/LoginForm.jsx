import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const LoginForm = () => {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [rememberMe, setRememberMe] = useState(false)
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()
    const { login } = useAuth()

    const handleSubmit = async e => {
        e.preventDefault()
        setError('')
        setIsLoading(true)

        try {
            const success = await login(username, password)
            if (success) {
              navigate('/chats')
            } else {
              setError('Неверный логин или пароль')
            }
        } catch (error) {
          setError(error.response?.data?.error || 'Ошибка подключения к серверу');
        } finally {
          setIsLoading(false)
        }
    }
    return (
    <form onSubmit={handleSubmit}>
      <h1 className="text-center mb-4">pahoChat</h1>
      
      <div className="mb-3 position-relative">
        <input 
          type="text" 
          className="form-control form-control-lg ps-5" 
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required 
        />
        <i className='bx bxs-user position-absolute top-50 start-0 translate-middle-y ms-3'></i>
      </div>

      <div className="mb-3 position-relative">
        <input 
          type="password" 
          className="form-control form-control-lg ps-5" 
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required 
        />
        <i className='bx bx-lock position-absolute top-50 start-0 translate-middle-y ms-3'></i>
      </div>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="form-check">
          <input 
            className="form-check-input" 
            type="checkbox" 
            id="remember"
            checked={rememberMe}
            onChange={() => setRememberMe(!rememberMe)} 
          />
          <label className="form-check-label" htmlFor="remember">Remember me</label>
        </div>
        <a href="#" className="text-decoration-none text-chocolate">Forgot password?</a>
      </div>

      <button type="submit" className="btn btn-dark btn-lg w-100 mb-3">Login</button>

      <div className="text-center mt-3">
        <p>Don't have an account? 
          <a href="/register" className="text-decoration-none text-chocolate ms-1">Registration</a>
        </p>
      </div>
    </form>
  )
}

export default LoginForm