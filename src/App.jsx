import React from 'react'
import { MotionConfig } from 'framer-motion'
import Home from './pages/Home'
import Skills from './components/Skills'
import Navbar from './components/Navbar'
import About from './components/About'
import Footer from './components/Footer'
import Projects from './components/Projects'
import Contact from './components/Contact'
import CustomCursor from './utils/CursorAnimation'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className='bg-white font-sora scroll-smooth overflow-x-hidden'>
        <CustomCursor/>
        <Navbar />
        <Home />
        <Skills />
        <About />
        <Projects />
        <Contact />

        <Footer />
      </div>
    </MotionConfig>
  )
}
