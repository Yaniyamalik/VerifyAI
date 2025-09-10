import { useState } from 'react'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Herosection } from './components/Herosection'
import { Features } from './components/Features'
import { Working } from './components/Working'
import './App.css'
function App() {

  return (
    
     <div>
          <Navbar/>
          <Herosection/>
          <Features/>
          <Working/>
          <Footer/>
     </div>
    
  )
}

export default App
