import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './assets/pages/Header'
import Footer from './assets/pages/footer'
import Home from './assets/pages/home'
import About from './assets/pages/AboutUs'
import Services from './assets/pages/Services'
import Gallery from './assets/pages/Gallery'
import Contact from './assets/pages/Contactus'
import Login from './assets/pages/Login'
import Booking from './assets/pages/Booking'
import Dashboard from './assets/pages/Dashboard'
import './App.css'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

function SiteLayout({ children }) {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<SiteLayout><Home /></SiteLayout>} />
      <Route path="/about" element={<SiteLayout><About /></SiteLayout>} />
      <Route path="/services" element={<SiteLayout><Services /></SiteLayout>} />
      <Route path="/gallery" element={<SiteLayout><Gallery /></SiteLayout>} />
      <Route path="/contact" element={<SiteLayout><Contact /></SiteLayout>} />
      <Route path="/booking" element={<SiteLayout><Booking /></SiteLayout>} />
      <Route path="/login" element={<SiteLayout><Login /></SiteLayout>} />
      <Route path="/dashboard" element={<SiteLayout><Dashboard /></SiteLayout>} />
      <Route path="*" element={<SiteLayout><Home /></SiteLayout>} />
    </Routes>
  )
}

export default App
