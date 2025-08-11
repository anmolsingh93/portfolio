import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Aboutme from './components/Aboutme'
import SkillSet from './components/SkillSet'
import MyWork from './components/MyWork'
import Contact from './components/Contact'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Aboutme/>
      <SkillSet/>
      <MyWork/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App