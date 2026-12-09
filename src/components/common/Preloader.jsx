import { useEffect, useContext } from "react";
import gsap from "gsap";
import { Allcontext } from "./Context";

export default function Preloader() {
  const {
    count,
    setCount,
    isLoaded,
    setIsLoaded,
    setIsDone,
    isDone,
    wrapperRef,
    layersRef,
    counterTextRef,
  } = useContext(Allcontext);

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
      return;
    }

    const onLoad = () => setIsLoaded(true);
    window.addEventListener("load", onLoad, { once: true });
    return () => window.removeEventListener("load", onLoad);
  }, [setIsLoaded]);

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
        return Math.min(100, prev + 3);
      });
    }, 40);

    return () => clearInterval(timer);
  }, [isLoaded, isDone, setCount]);

 if(isDone) return null;

  return (
    <div
      ref={wrapperRef}
      className="fixed top-0 left-0 z-[999] h-dvh w-screen overflow-hidden pointer-events-none select-none"
    >
      {/* 5 stacked vertical columns */}
      <div className="grid h-full w-full grid-cols-5">
        {layers.map((bgClass, idx) => (
          <div
            key={bgClass}
            ref={(el) => {
              layersRef.current[idx] = el;
            }}
            className={`h-full w-full will-change-transform ${bgClass}`}
          />
        ))}
      </div>

      {/* Center percentage counter */}
      <div
        ref={counterTextRef}
        className="pointer-events-none absolute inset-0 z-10 flex h-full w-full items-center justify-center px-4 text-white will-change-transform"
      >
        <div className="inline-flex items-baseline justify-center tabular-nums text-[clamp(5rem,15vw,15rem)] font-light leading-none">
          <span>{String(count).padStart(2, "0")}</span>
          <span className="font-italic-custom ml-1 text-3xl sm:text-5xl text-[#ff4d4d]">
            %
          </span>
        </div>
      </div>
    </div>
  );
}