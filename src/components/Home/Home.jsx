import React from 'react'
import Hero from './Hero'
import Projects from './Projects'
import Skills from './Skills'
import Services from './Services'
import Contact from './Contact'

const Home = () => {
  return (
    <div>
        <Hero/>
        <Projects/>
        <Skills/>
        <Services/>
        <Contact/>
    </div>
  )
}

export default Home