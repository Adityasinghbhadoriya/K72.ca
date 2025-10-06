import React, { useRef } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Agency from './Pages/Agency'
import Work from './Pages/Work'
import Navbar from './Components/Navigation/Navbar'
import FullScreenNav from './Components/Navigation/FullScreenNav'


const App = () => {
  
  return (
    <div >
      <Navbar/>
      <FullScreenNav/>
      <Routes>
        <Route path='/' element= {<Home/>} />
        <Route path='/agency' element= {<Agency/>} />
        <Route path='/work' element= {<Work/>} />
      </Routes>
    </div>
  )
}

export default App