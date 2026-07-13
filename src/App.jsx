import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import Navbar from './Components/Navbar'
import Home from './Components/Home'
import AddDonor from './Components/AddDonor'
import ViewDonor from './Components/ViewDonor'

import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddDonor />} />
          <Route path="/view" element={<ViewDonor />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App