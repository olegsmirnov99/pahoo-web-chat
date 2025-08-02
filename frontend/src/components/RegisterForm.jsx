import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { apiMethods } from '../services/api'

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: ''
  })
  const [agreeTerms, setAgreeTerms] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('');
    setIsLoading(true);

    console.log('[FRONT] Отправка данных регистрации', {
      username: formData.username,
      email: formData.email,
      password: formData.password ? '***' : 'MISSING'
    });
    
    // 1. Проверка паролей
    if (formData.password !== formData.confirmPassword) {
      alert('Пароли не совпадают')
      return
    }
    // 2. Проверка условий
    if (!agreeTerms) {
      alert('Вы должны принять условия использования')
      return
    }
    // 3. Регистрация через API
    try {
      const registerResponse = await apiMethods.register({
        username: formData.username,
        email: formData.email,
        password: formData.password
      })

      console.log('[FRONT] Успешная регистрация:', registerResponse.data);

      // 4. Автоматический вход после регистрации
      const loginSuccess = await login(formData.username, formData.password)

      await new Promise(resolve => setTimeout(resolve, 100))

      if (loginSuccess) {
        navigate('/chats')
      } else {
        setError('Не удалось войти после регистрации')
      }
    } catch (error) {
      console.error('[FRONT] Ошибка регистрации:', {
        message: error.message,
        response: error.response ? {
          status: error.response.status,
          data: error.response.data
        } : 'No response'
      });
      alert('Ошибка регистрации: ' + error.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1 className="text-center mb-4">Create Account</h1>

      <div className="row mb-3">
        <div className="col-md-6 mb-3 mb-md-0">
          <div className="position-relative">
            <input 
              type="text" 
              className="form-control form-control-lg ps-5"
              placeholder="First Name" 
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
            <i className='bx bxs-user position-absolute top-50 start-0 translate-middle-y ms-3'></i>
          </div>
        </div>
        <div className="col-md-6">
          <div className="position-relative">
            <input 
              type="text" 
              className="form-control form-control-lg ps-5" 
              placeholder="Last Name"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
            <i className='bx bxs-user position-absolute top-50 start-0 translate-middle-y ms-3'></i>
          </div>
        </div>
      </div>

      <div className="mb-3 position-relative">
        <input 
          type="email" 
          className="form-control form-control-lg ps-5" 
          placeholder="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <i className='bx bxs-envelope position-absolute top-50 start-0 translate-middle-y ms-3'></i>
      </div>

      <div className="mb-3 position-relative">
        <input 
          type="text" 
          className="form-control form-control-lg ps-5" 
          placeholder="Username"
          name="username"
          value={formData.username}
          onChange={handleChange}
          required
        />
        <i className='bx bxs-user-circle position-absolute top-50 start-0 translate-middle-y ms-3'></i>
      </div>

      <div className="row mb-3">
        <div className="col-md-6 mb-3 mb-md-0">
          <div className="position-relative">
            <input 
              type="password" 
              className="form-control form-control-lg ps-5"
              placeholder="Password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <i className='bx bx-lock position-absolute top-50 start-0 translate-middle-y ms-3'></i>
          </div>
        </div>
        <div className="col-md-6">
          <div className="position-relative">
            <input 
              type="password" 
              className="form-control form-control-lg ps-5"
              placeholder="Confirm Password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
            <i className='bx bx-lock position-absolute top-50 start-0 translate-middle-y ms-3'></i>
          </div>
        </div>
      </div>

      <div className="form-check mb-4 text-center">
        <input 
          className="form-check-input" 
          type="checkbox" 
          id="terms" 
          checked={agreeTerms}
          onChange={() => setAgreeTerms(!agreeTerms)}
          required
        />
        <label className="form-check-label" htmlFor="terms">
          I agree to the <a href="#" className="text-decoration-none text-chocolate">Terms & Conditions</a>
        </label>
      </div>

      <button type="submit" className="btn btn-dark btn-lg w-100 mb-3">Register</button>

      <div className="text-center mt-3">
        <p>Already have an account? 
          <a href="/login" className="text-decoration-none text-chocolate ms-1">Login</a>
        </p>
      </div>
    </form>
  )
}

export default RegisterForm