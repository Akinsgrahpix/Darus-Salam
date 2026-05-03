import React from 'react'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import { Route, Routes } from 'react-router-dom'
import ApplyPage from './pages/ApplyPage'
import LearnMorePage from './pages/LearnMorePage'
import JoinUsPage from './pages/JoinUsPage'
import QuranTajweedPage from './pages/QuranTajweedPage'
import ArabicLanguagePage from './pages/ArabicLanguagePage'
import ErrorPage from './pages/ErrorPage'
import NahwuPage from './pages/NahwuPage'
import DaruConnectPage from './pages/DaruConnectPage'
import TeacherDashboardPage from './pages/TeacherDashboardPage'


const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* Updated path from Arabic to English to match your new NavBar links */}
        <Route path="/about-us" element={<AboutPage />} />
        <Route path="/apply" element={<ApplyPage />} />
        <Route path="/learn-more" element={<LearnMorePage />} />
        <Route path="/join-us" element={<JoinUsPage />} />
        <Route path="*" element={<ErrorPage />} />
        <Route path="/quran-tajweed" element={<QuranTajweedPage />} />
        <Route path="/arabic-language" element={<ArabicLanguagePage />} />
        <Route path="/nahwu" element={<NahwuPage />} />
        <Route path="/daru-connect" element={<DaruConnectPage />} />
        <Route path="/teacher-dashboard" element={<TeacherDashboardPage />} />
      </Routes>
    </div>
  )
}

export default App