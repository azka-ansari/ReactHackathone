
import React from 'react'
import Navbar from './component/Navbar.jsx'
import HeroSection from './pages/HeroSection.jsx'
import AboutSection from './pages/AboutSection.jsx'
import ServicesSection from './pages/ServicesSection.jsx'
import Contact from './pages/Contact.jsx'
import { Routes, Route } from 'react-router-dom'
import Footer from './component/Footer.jsx'
import Login from './pages/Singup/Login.jsx'
import Signup from './pages/Singup/Singup.jsx'
import { AuthProvider } from './context/AuthContext'
const App = () => {
  return (
    <>
<AuthProvider>
 <Navbar />

      <Routes>
        <Route path="/" element={<HeroSection />} />
        <Route path="/about" element={<AboutSection />} />
        <Route path="/services" element={<ServicesSection />} />
        <Route path="/contact" element={<Contact />} />
       <Route path="/login" element={<Login />} />
<Route path="/signup" element={<Signup />} />
      </Routes>
      <Footer />
</AuthProvider>

     
    </>
  )
}

export default App
