import React from 'react'
import MainNavBar from '../navbar/MainNavBar'
import Footer from '../Footer/Footer.jsx'
import { Outlet } from 'react-router-dom'

const Layout = () => {
    return (
        <>
            <MainNavBar />
            <div className="container mx-auto my-6 py-6">
                <Outlet></Outlet>
            </div>
            <Footer />

    
        </>
    )
}

export default Layout
