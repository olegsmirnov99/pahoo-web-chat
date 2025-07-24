import React, { useEffect, useState } from 'react'
import { apiMethods } from '../services/api'
import Layout from '../components/Layout'

const ProfilePage = () => {
  const [userData, setUserData] = useState(null)
  
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await apiMethods.getProfile()
        setUserData(response.data.user)
      } catch (error) {
        console.error('Profile error:', error)
      }
    }
    fetchProfile()
  }, [])

  return (
    <Layout showLogo={false}>
      <div className="profile-container">
        <h2>Профиль пользователя</h2>
        {userData && (
          <div>
            <p><strong>Имя пользователя:</strong> {userData.username}</p>
            <p><strong>ID:</strong> {userData.id}</p>
          </div>
        )}
      </div>
    </Layout>
  )
}