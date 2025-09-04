import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/ReactToastify.css'


const App = () => {
  return (
    <>
      <ToastContainer/>
      <BrowserRouter>
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path="*" element={<NotFound/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App