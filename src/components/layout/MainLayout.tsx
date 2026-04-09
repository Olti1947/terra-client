import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../Navbar.tsx'
import LandingPage from '../../pages/LandingPage.tsx'

function MainLayout() {
  return (
    <>
    <Navbar />
    <LandingPage />
    </>
)
}

export default MainLayout