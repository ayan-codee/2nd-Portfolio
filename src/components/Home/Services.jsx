import { useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const SplitText = ({ text }) => {
  return (
    <span className="inline-block" aria-label={text}>
      {text.split(" ").map((word, wIdx) => (
        <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.26em]">
          {word.split("").map((char, cIdx) => (
            <span
              key={cIdx}
              className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]"
            >
              <span className="split-char inline-block will-change-transform">
                {char}
              </span>
            </span>
          ))}
        </span>
      ))}
    </span>
  );
};

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(null);
  const sectionRef = useRef(null);

  const services = [
    {
      num: "01",
      title: "Landing Page Design",
      tag: "High-Converting UI",
    },
    {
      num: "02",
      title: "Frontend Development",
      tag: "React · Tailwind · GSAP",
    },
    {
      num: "03",
      title: "UI / Motion Design",
      tag: "Interactive Aesthetics",
    },
    {
      num: "04",
      title: "Responsive Websites",
      tag: "Fluid Across Devices",
    },
    {
      num: "05",
      title: "Website Redesign",
      tag: "Modern Visual Upgrade",
    },
  ];

  useGSAP(
    () => {
      gsap.from(".services-badge", {
        y: 25,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });

      const rows = gsap.utils.toArray(".service-row");

      rows.forEach((row) => {
        const chars = row.querySelectorAll(".split-char");
        const num = row.querySelector(".service-num");
        const tag = row.querySelector(".service-tag");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });

        tl.from(num, {
          y: 20,
          opacity: 0,
          duration: 0.5,
          ease: "power3.out",
        })
          .from(
            chars,
            {
              yPercent: 115,
              opacity: 0,
              duration: 0.7,
              stagger: 0.02,
              ease: "power4.out",
            },
            "-=0.35"
          )
          .from(
            tag,
            {
              x: 20,
              opacity: 0,
              duration: 0.5,
              ease: "power3.out",
            },
            "-=0.45"
          );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="services"
      onMouseLeave={() => setActiveIndex(null)}
      className="relative my-24 overflow-hidden rounded-[32px] bg-[#070707] px-6 py-12 text-white sm:px-10 sm:py-16"
    >
      <div className="relative z-10 mx-auto">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <span className="services-badge rounded-full border border-white/20 bg-white/[0.04] px-5 py-2 text-xs uppercase tracking-[0.22em] text-white/85">
            03 — Services
          </span>
        </div>

        <div className="divide-y divide-white/10">
          {services.map((service, index) => {
            const isHovered = activeIndex === index;
            return (
              <div
                key={service.num}
                onMouseEnter={() => setActiveIndex(index)}
                className="service-row group relative flex flex-col justify-between gap-4 py-9 sm:py-12 md:flex-row md:items-center cursor-pointer transition-all duration-500"
              >
                <div className="flex items-baseline gap-5 sm:gap-8">
                  <span
                    className={`service-num text-xs tracking-widest transition-colors duration-400 ${
                      isHovered ? "text-m" : "text-white/35"
                    }`}
                  >
                    {service.num}
                  </span>

                  <h3
                    className={`text-[clamp(1.5rem,4.5vw,4.2rem)] font-light leading-none tracking-tight transition-all duration-500 ${
                      isHovered
                        ? "translate-x-3 font-italic-custom text-white"
                        : "text-white/85"
                    }`}
                  >
                    <SplitText text={service.title} />
                  </h3>
                </div>

                <span
                  className={`service-tag text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${
                    isHovered ? "text-white" : "text-white/40"
                  }`}
                >
                  {service.tag}
                </span>

                <div className="w-0 h-full group-hover:w-full transition-all duration-300 -z-1 bg-m absolute top-0 right-0 rounded-l-full" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
