import React from 'react'
import NavBar from '../component/NavBar'
import Hero from '../component/Hero'
import About from '../component/About'
import Programs from '../component/Programs'
import Contact from '../component/Contact'
import Footer from '../component/Footer'
import Trying from '../component/Trying'


const HomePage = () => {
  return (
    <div>
        <NavBar />
        <Hero />
        <About />
        <Programs />
        <Contact />
        <Footer />
        <Trying />
    </div>
  )
}

export default HomePage