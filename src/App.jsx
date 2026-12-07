import React from 'react'
import Home from './components/Home/Home'
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'
import Preloader from './components/common/Preloader'
import Context from './components/common/Context'

const App = () => {
  return (
    <div className='max-w-[1500px] m-auto'>
      <Context>
        <Preloader/>
        <Navbar/>
        <Home/>
        <Footer/>
      </Context>
    </div>
  )
}

export default App