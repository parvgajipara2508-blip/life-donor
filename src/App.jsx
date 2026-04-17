import React from 'react'
import NavBar from './component/NavBar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Donate from './pages/Donate'
import Recive from './pages/Recive'
import Contact from './pages/Contact'

const App = () => {
  return (
    <div className='bg-white'>
      <NavBar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/donate' element={<Donate />} />
        <Route path='/receive' element={<Recive />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>

    </div>
  )
}

export default App
