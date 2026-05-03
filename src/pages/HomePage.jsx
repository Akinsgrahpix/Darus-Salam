import React from 'react'
import NavBar from '../component/NavBar'
import Hero from '../component/Hero'
import About from '../component/About'
import Programs from '../component/Programs'
import Contact from '../component/Contact'
import Footer from '../component/Footer'




const HomePage = () => {
  return (
    <div>
        <NavBar />
        <Hero />
        <About />
        <Programs />
        <Contact />
        <Footer />
     
    </div>
  )
}

export default HomePage