import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import adddonor  from './Components/adddonor'
import navbar from './Components/navbar'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <adddonor />
      <navbar />
    </>
  )
}

export default App
