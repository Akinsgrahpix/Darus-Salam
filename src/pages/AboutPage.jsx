import React from 'react'
import AboutHero from '../component/AboutHero'
import AboutStory from '../component/AboutStory'
import NavBar from '../component/NavBar'
import AboutMissionVision from '../component/AboutMissionVision'
import Aboutleader from '../component/Aboutleader'

const AboutPage = () => {
  return (
<div>
  <NavBar/>

    <AboutHero />
    <AboutStory />
      <AboutMissionVision />
      <Aboutleader />
</div>
  )
}

export default AboutPage