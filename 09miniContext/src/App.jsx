import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import UserContextProvider from './Context/UserContextProvider'

function App() {
  
  return (
    <UserContextProvider>
      <h1> Learning Context API</h1>
    </UserContextProvider>
  )
}

export default App
