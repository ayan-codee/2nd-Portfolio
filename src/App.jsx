import React from 'react'
import Home from './components/Home/Home'
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'
import Preloader from './components/common/Preloader'
import Context from './components/common/Context'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import PagenotFound from "./components/common/PageNotFound"
import ScrollToTop from './components/common/ScrollToTop'
import ProjectInfo from './components/projects/ProjectInfo'

const App = () => {
  return (
    <div className='max-w-[1500px] m-auto'>
      <BrowserRouter>
      <Context>
      <ScrollToTop/>
        <Preloader/>
        <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/project/:id' element={<ProjectInfo/>}/>
        <Route path='*' element={<PagenotFound/>}/>
      </Routes>
        <Footer/>
      </Context>
      </BrowserRouter>
    </div>
  )
}

export default App