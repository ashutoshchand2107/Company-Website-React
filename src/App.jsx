import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Webstie/Navbar'
import Hero from './Webstie/Hero'
import Mainbody from './Webstie/Mainbody'
import Aboutus from './Webstie/Aboutus'
import Contactus from './Webstie/Contactus'
import Footer from './Webstie/Footer'
function App() {

  return (

    <div>
      <Navbar />
      <Hero />
      <Mainbody />
      <Aboutus />
      <Contactus />
      <Footer />
    </div>

  )
}

export default App
