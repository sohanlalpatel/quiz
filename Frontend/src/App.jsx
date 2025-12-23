import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Homepage from './main/component/HomePage';
import AdminLoginForm from './admin/component/AdminLoginForm';
function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Homepage/> } />
          <Route path="/adminlogin" element={<AdminLoginForm/> } />

        </Routes>
      </Router>
    </>
  )
}

export default App
