import { useState } from 'react'
import Hero from './components/hero'
import About from './components/about'
import Footer from "./components/footer";
import Security from './components/security'
import './App.css'
import { Feature } from 'framer-motion'
import Features from './components/features'

function App() {


  return (
    <div className='bg-black text-white'>
      <Hero></Hero>
      <About/>
      <Features/>
      <Security/>
      <Footer/>
    </div>
  )
}

export default App
