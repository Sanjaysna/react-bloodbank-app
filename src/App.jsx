import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import Navbar from './Components/Navbar'

import AddDonor from './Components/AddDonor'



import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ViewDonor from './Components/viewDonor'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <NavigationBar />
        <Routes>
          <Route path="/add" element={<AddDonor />} />
          <Route path="/donors" element={<ViewDonors />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App