import React from 'react'
import AboutHero from '../components/About/AboutHero'
import AboutInfo from '../components/About/AboutInfo'
import AshramInfoSection from '../components/About/AshramInfoSection'
import HighlightsFacilities from '../components/About/HighlightsFacilities'
import FacilitiesSection from '../components/About/FacilitiesSection'

const About = () => {
  return (
    <div>
      <AboutHero/>
      
      <AshramInfoSection/>
      <HighlightsFacilities/>
      
    </div>
  )
}

export default About
