import { useGSAP } from "@gsap/react";
import { useState, useEffect, useContext, } from "react";
import { Allcontext } from "./Context";

export default function Navbar() {
  const {headerRef} = useContext(Allcontext);
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "home", href: "#home", num: "01" },
    { name: "projects", href: "#projects", num: "02" },
    { name: "services", href: "#services", num: "03" },
    { name: "contact", href: "#contact", num: "04" },
  ];

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", isOpen);

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.classList.remove("overflow-hidden");
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen]);

 

  return (
    <header ref={headerRef} className=" py-3 px-4 relative z-[100]">
      <nav className="w-full flex  justify-between">
        <h2 className="text-[30px] font-bold">portfolio.</h2>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="md:hidden relative z-[120] flex  flex-col justify-center items-center gap-[5px] w-11 h-11 rounded-full text-black border-[2px] border-black cursor-pointer transition-transform duration-300 active:scale-95"
        >
          <span
            className={`block w-5 h-[2.3px] bg-black rounded-full transition-all duration-300 origin-center ${
              isOpen ? "rotate-45 translate-y-[7px] bg-white " : ""
            }`}
          />
          <span
            className={`block w-5 h-[2.3px] bg-black rounded-full transition-all duration-300 origin-center ${
              isOpen ? "opacity-0 scale-x-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-[2.3px] bg-black rounded-full transition-all duration-300 origin-center ${
              isOpen ? "-rotate-45 -translate-y-[7px] bg-white " : ""
            }`}
          />
        </button>

        <ul className="hidden md:flex md:flex-col  list-none">
          {navLinks.map((link) => (
            <li
              key={link.name}
              className="text-[18px] transition-opacity duration-300 hover:opacity-65"
            >
              <a href={link.href} className="text-current no-underline">
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div
        onClick={() => setIsOpen(false)}
        className={`md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-[105] transition-opacity duration-500 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      <aside
        className={`md:hidden fixed top-0 right-0 h-screen w-[82%] max-w-[360px] bg-[#090909] text-white border-l border-white/10 z-[110] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col justify-between p-8 pt-24 shadow-2xl ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >

        <ul className="relative z-10 flex flex-col gap-5 list-none">
          {navLinks.map((link, index) => (
            <li
              key={link.name}
              style={{
                transitionDelay: isOpen ? `${120 + index * 65}ms` : "0ms",
              }}
              className={`transition-all duration-500 ${
                isOpen
                  ? "translate-x-0 opacity-100"
                  : "translate-x-6 opacity-0"
              }`}
            >
              <a
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="group flex items-baseline justify-between text-2xl font-light text-white/85 hover:text-white"
              >
                <span className="font-normal-custom group-hover:translate-x-2 transition-transform duration-300">
                  {link.name}
                </span>
                <span className="text-xs font-italic-custom tracking-widest text-white/35">
                  {link.num}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </header>
  );
}