import { useState } from 'react'
import './App.css'
import Hero from './components/hero'
import Salom from './components/Salom'

function App() {
  return (
    <>
      <img src='vite.svg' className='logo'/> 
      <Hero />
      <Salom>
        <p> sallom</p>
      </Salom>

    </>
  )
}

export default App
