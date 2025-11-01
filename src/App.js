import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import { Route,Routes } from 'react-router-dom'


function App() {
  return (
    <> 
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
    </Routes>
    <hr/>
    <Footer/>
    </>
  )
}

export default App