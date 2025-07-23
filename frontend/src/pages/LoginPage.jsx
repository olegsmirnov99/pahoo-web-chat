import React from "react"
import LoginForm from "../components/LoginForm.jsx"
import Layout from "../components/Layout.jsx"

const LoginPage = () => {
    return (
        <Layout showLogo={true}>
            <div className="col-12 col-md-6">
                <div className="wrapper p-4 p-sm-5 rounded-3 bg-bisque shadow">
                    <LoginForm />
                </div>
            </div>
        </Layout>
    )
}

export default LoginPage