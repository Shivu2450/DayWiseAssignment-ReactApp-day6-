//import { useState } from 'react'
import './App.css'
import Login from './components/Login'
import Welcome from './components/Welcome'
import { Routes,Route,link} from 'react-router-dom'
import Registeration from './components/Registeration'
import Dashboard from './components/Dashboard'
import Navbar from './components/Navbar'
function App() {

  return (
    
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Welcome/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/Registeration' element={<Registeration/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
   



      </Routes>
      </div>

    
  )
}

export default App
