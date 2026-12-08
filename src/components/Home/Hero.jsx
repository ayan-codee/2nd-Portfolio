import React, { useContext } from 'react'
import { Allcontext } from '../common/Context'

const Hero = () => {
  const {heroSec} = useContext(Allcontext);
  return (
    <>
   <section className="hero-section p-2.5  flex flex-col lg:flex-row justify-start lg:items-center gap-[50px] relative" id="home">
      <div ref={heroSec} className="blur-up w-[300px] h-[300px] lg:bg-[#8b0000] md:bg-none blur-[50px] absolute -top-[390px] left-1/2 -translate-x-1/2 -z-10 rounded-full animate-blur-pulse will-change-[filter,transform]"></div>

      <div  className="image-container group bg-[#8b0000] md:w-full  lg:w-[500px] lg:rounded-t-full flex items-end justify-center relative transition-all duration-1000 overflow-hidden">
        <img src="ayan.png" alt="Ayan Ahmed" className="md:h-[550px] object-contain grayscale group-hover:grayscale-0 transition-all duration-1000"/>
      </div>

      <div className="hero-text px-3 -mt-2">
        <h1 className="main-title text-[clamp(65px,10vw,150px)] leading-[0.9] tracking-[-4px] lowercase">
          <span className="thin font-italic-custom font-thin ">creative</span><br/>
          <span className="bold font-bold-custom ">developer</span>
        </h1>
        <p className=" text-[20px] max-w-[400px] mt-[30px] text-[#434343] leading-[1.5]">
 
      I’m <span className="font-italic-custom text-[#8b0000]">Ayan. </span> a
      frontend developer drawn to
      natural aesthetics
      and fluid UI motion.</p>
        <div className="btn-container mt-10 flex flex-wrap gap-3">
          <a href="#projects" className="px-5 py-3.5 rounded-full bg-[#8b0000] text-white border-2 border-[#8b0000] text-[14px] cursor-pointer transition-all duration-300 hover:bg-black hover:border-black">
            View Projects
          </a>
          <a href="Ayan Ahmed CV.pdf" target="_blank" className="px-5 py-3.5 rounded-full bg-transparent text-[#8b0000] border-2 border-[#8b0000] text-[14px] cursor-pointer transition-all duration-300 hover:bg-[#8b0000] hover:text-white">
            Download CV
          </a>
        </div>
      </div>
    </section>
  
    </>
  )
}

export default Hero