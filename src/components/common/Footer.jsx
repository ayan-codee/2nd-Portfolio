import { useGSAP } from "@gsap/react";
import gsap from "gsap/all";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef(null);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Projects", href: "#projects" },
    { name: "Services", href: "#services" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  const {pathname} = useLocation();

  const socials = [
    { name: "GitHub", href: "https://github.com/ayan-codee" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/ayancode/" },
    { name: "Instagram", href: "https://www.instagram.com/ayan.code/" },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useGSAP(()=>{
    gsap.from('.foot',{
      height:0,
      bottom:0,
      stagger:0.4,
      duration:2,
      scrollTrigger:{
        trigger:'.footer',
        start:'top bottom',
        end:"bottom bottom",
        scrub:5
      }
    },{scope: footerRef})
  })

  return (
    <footer ref={footerRef} className="relative footer mt-24 overflow-hidden rounded-t-[32px]  px-6 pt-14 pb-8 text-white sm:px-12 sm:pt-16">

<div className="flex justify-end items-end w-full h-full absolute bottom-0 left-0">

<div className="w-1/4 foot bg-m h-full "/>
<div className="w-1/4 foot bg-m h-full "/>
<div className="w-1/4 foot bg-m h-full "/>
<div className="w-1/4 foot bg-m h-full "/>
</div>
      <div className="relative z-10 mx-auto">
        <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-12 md:flex-row md:items-start">
         <div className="select-none overflow-hidden py-6 sm:py-8">
          <h2 className="text-center text-[clamp(4.2rem,17vw,14.5rem)]  leading-[0.85] tracking-[-0.02em] text-white/95">
            portfolio<span className="font-italic-custom text-[#ff4d4d]">.</span>
          </h2>
        </div>


          <div className="flex lg:mr-20 flex-wrap gap-12 sm:gap-16">
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.22em] text-white/35">
                Navigation
              </p>
              <ul className="flex flex-col gap-2.5 text-sm text-white/75">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="transition-colors duration-300 hover:text-[#ff4d4d]"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.22em] text-white/35">
                Connect
              </p>
              <ul className="flex flex-col gap-2.5 text-sm text-white/75">
                {socials.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors duration-300 hover:text-[#ff4d4d]"
                    >
                      <span>{social.name}</span>
                      <span className="text-xs text-white/40">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

       
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/45">
        

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-xs uppercase tracking-widest text-white/75 transition-all duration-300 cursor-pointer hover:border-[#ff4d4d] hover:bg-[#8b0000] hover:text-white"
          >
            <span>Back to top</span>
            <span className="transition-transform duration-300 group-hover:-translate-y-0.5">
              ↑
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}