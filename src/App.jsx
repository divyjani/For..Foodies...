import React from 'react'
import './App.css'
import {Route , Routes } from 'react-router-dom'
import Homepage from './pages/Homepage'
import MenuPage from './pages/MenuPage'
import Login from './pages/Login'
import DisplayCart from './pages/DisplayCart'
function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
   <Routes>
    <Route path='/login' element={<Login/>}/>
    <Route path='/' element={<Homepage />} />
    <Route path='/menu' element={<MenuPage/>} />
    <Route path="/cart" element={<DisplayCart/>}/>
   </Routes>
    </>
  )
}

export default App
