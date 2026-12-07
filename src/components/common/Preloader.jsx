import { useState, useEffect, useRef, useContext } from "react";
import gsap from "gsap";
import { Allcontext } from "./Context";

export default function Preloader() {
 const { count, setCount,isLoaded,setIsLoaded,setIsDone,isDone,wrapperRef,layersRef,counterTextRef} = useContext(Allcontext);

  const layers = [
    "bg-[#070707]",
    "bg-[#120606]",
    "bg-[#240909]",
    "bg-[#4a0808]",
    "bg-[#8b0000]",
  ];

  useEffect(() => {
    if (document.readyState === "complete") {
      setIsLoaded(true);
    } else {
      const onLoad = () => setIsLoaded(true);
      window.addEventListener("load", onLoad, { once: true });
      return () => window.removeEventListener("load", onLoad);
    }
  }, []);

useEffect(() => {
    if (isDone) return;

    const timer = setInterval(() => {
      setCount((prev) => {
        if (!isLoaded) {
          return prev < 90 ? prev + 1 : prev;
        }
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 3 > 100 ? 100 : prev + 3;
      });
    }, 40);

    return () => clearInterval(timer);
  }, [isLoaded, isDone, setCount]);
  if (isDone) return null;

  

  return (
    <div
      ref={wrapperRef}
      className="fixed inset-0 z-[999] pointer-events-none overflow-hidden"
    >
      {/* 5 stacked layers jo 100% ke baad stagger mein upar jayengi */}
      <div className="absolute inset-0 flex">
        {layers.map((bgClass, idx) => (
          <div
            key={bgClass}
            ref={(el) => {
              layersRef.current[idx] = el;
            }}
            className={`h-full flex-1 ${bgClass}`}
          />
        ))}
      </div>

      {/* Beech ka percentage counter */}
      <div
        ref={counterTextRef}
        className="relative z-10 flex h-full w-full items-center justify-center text-white"
      >
        <div className="text-[clamp(7rem,10vw,15rem)] font-light leading-none">
          {String(count).padStart(2, "0")}
          <span className="font-italic-custom text-[#ff4d4d] text-5xl">%</span>
        </div>
      </div>
    </div>
  );
}