import React from 'react'
import RegisterForm from '../components/RegisterForm'
import Layout from '../components/Layout'

const RegisterPage = () => {
  return (
    <Layout showLogo={true}>
      <div className="col-12 col-md-6">
        <div className="wrapper p-4 p-sm-5 rounded-3 bg-bisque shadow">
          <RegisterForm />
        </div>
      </div>
    </Layout>
  )
}

export default RegisterPage