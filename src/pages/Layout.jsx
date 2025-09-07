import React from 'react'
import Navbar from '../component/Navbar.jsx'
import { Outlet } from 'react-router-dom'
import Footer from '../component/Footer'

export default function Layout() {
  return (
    <div>
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  )
}
