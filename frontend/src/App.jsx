import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Products from './pages/Products.jsx'
import Orders from './pages/Orders.jsx'
import UploadPayment from './pages/UploadPayment.jsx'
import Login from './pages/Login.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/upload" element={<UploadPayment />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}