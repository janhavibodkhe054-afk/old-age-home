import React from 'react'
import Hero from '../components/Home/Hero'
import ServiceSection from '../components/Home/ServiceSection'
import About from '../components/Home/AboutSection'
import ImpactStrip from '../components/Home/ImpactStrip'
import VisionMission from '../components/Home/VisionMission'
import TestimonialSection from '../components/Home/testimonials'

const Home = () => {
  return (
    <div>
      <Hero/>
      <ServiceSection/>
      <About/>
      <ImpactStrip/>
      <VisionMission/>
      <TestimonialSection/>
    </div>
  )
}

export default Home
