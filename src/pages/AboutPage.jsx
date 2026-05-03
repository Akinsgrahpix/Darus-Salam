import React from 'react'
import AboutHero from '../component/AboutHero'
import AboutStats from '../component/AboutStats'
import AboutStory from '../component/AboutStory'
import AboutValues from '../component/AboutValues'
import NavBar from '../component/NavBar'
import AboutMissionVision from '../component/AboutMissionVision'
import AboutApproach from '../component/AboutApproach'
import Aboutleader from '../component/Aboutleader'
import AboutTestimonials from '../component/AboutTestimonials'
import AboutCTA from '../component/AboutCTA'
import Footer from '../component/Footer'



const AboutPage = () => (
  <div>
    <NavBar />
    <AboutHero />
    <AboutStats />
    <AboutStory />
    <AboutValues />
    <AboutMissionVision />
    <AboutApproach />
    <Aboutleader />
    <AboutTestimonials />
    <AboutCTA />
    <Footer />
  </div>
)

export default AboutPage