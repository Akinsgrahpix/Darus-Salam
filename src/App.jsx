import React from 'react'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* Updated path from Arabic to English to match your new NavBar links */}
        <Route path="/about-us" element={<AboutPage />} />
      </Routes>
    </div>
  )
}

export default App