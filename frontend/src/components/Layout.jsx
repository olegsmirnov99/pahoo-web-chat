import React from 'react'

const Layout = ({ children, showLogo }) => {
    return (
        <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center">
    <div className="row gx-5 justify-content-center w-100 align-items-center">
        {showLogo && (
            <div className="col-md-5 d-none d-md-flex align-items-center justify-content-center">
                <div className="logo-block p-4 rounded-3 bg-beige">
                    <img src="logo1.png" alt="Logo" className="logo img-fluid"/>
                </div>
            </div>
        )}  
        {children}
    </div>
</div>

    )
}

export default Layout