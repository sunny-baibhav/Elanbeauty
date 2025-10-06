import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'

const Layout = () => {
  return (
    <>
      <div style={{ position: "relative", zIndex: "1000" }}>
        <Navbar />
      </div>    <div className='main-content'style={{ margin: 0, padding: 0 }}>
      <Outlet/>
    </div>
    <Footer/>
    </>
  )
}

export default Layout