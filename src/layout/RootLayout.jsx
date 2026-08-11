import React from 'react'
import { Outlet, useLocation } from 'react-router'
import Footer from '../common/Footer'
import Navber from '../common/Navber'

const ScrollToTop = () => {
  const { pathname } = useLocation()

  React.useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

const RootLayout = () => {
  return (
    <>
   <div className=" overflow-hidden">
     <ScrollToTop />
     <Navber/>
    <Outlet/>
    <Footer/>
   </div>
    </>
  )
}

export default RootLayout