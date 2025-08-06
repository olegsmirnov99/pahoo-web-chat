import React from 'react'

const Layout = ({ children, showLogo }) => {
    return (
        <div class="container-fluid min-vh-100 d-flex align-items-center justify-content-center">
            <div class="row gx-5 justify-content-center w-100 align-items-center">
                {showLogo && ( //логотип (скрыт на мобильных)
                <div class="col-md-5 d-none d-md-flex align-items-center justify-content-center">
                    <div class="logo-block p-4 rounded-3 bg-beige">
                        <img src="logo1.png" alt="Logo" class="logo img-fluid"/>
                    </div>
                </div>
            )}  
            {children}
            </div>
        </div>
    )
}

export default Layout