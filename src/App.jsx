import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import Navbar from './Components/Navbar'

import AddDonor from './Components/AddDonor'


import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Navbar />

        <Routes>
      
          <Route path="/add-donor" element={<AddDonor />} />
        
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App