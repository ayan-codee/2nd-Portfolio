import { useContext, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Allcontext } from "../common/Context";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const SplitChars = ({ text}) => {
  return (
    <span className={`inline-block `}>
      {text.split(" ").map((word, wIdx) => (
        <span key={wIdx} className="inline-block whitespace-nowrap mr-[0.28em]">
          {word.split("").map((char, cIdx) => (
            <span
              key={cIdx}
              className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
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

export default function Projects() {
  const sectionRef = useRef(null);

 const {ProjectData} = useContext(Allcontext);

  useGSAP(
    () => {
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".projects-header",
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });

      headerTl
        .from(".projects-badge", {
          y: 25,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
        })
        .from(
          ".projects-heading .split-char",
          {
            yPercent: 115,
            opacity: 0,
            duration: 0.85,
            stagger: 0.025,
            ease: "power4.out",
          },
          "-=0.35"
        );

      const cards = gsap.utils.toArray(".project-card");

      cards.forEach((card) => {
        const imgWrapper = card.querySelector(".project-img-wrap");
        const img = card.querySelector(".project-img");
        const titleChars = card.querySelectorAll(".project-title .split-char");
        const desc = card.querySelector(".project-desc");
        const btns = card.querySelector(".project-btns");

        const cardTl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });

        cardTl
          .fromTo(
            imgWrapper,
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.1,
              ease: "power4.inOut",
            }
          )
          .from(
            titleChars,
            {
              yPercent: 110,
              opacity: 0,
              duration: 0.75,
              stagger: 0.03,
              ease: "power4.out",
            },
            "-=0.65"
          )
          .from(
            [desc, btns],
            {
              y: 25,
              opacity: 0,
              duration: 0.65,
              stagger: 0.12,
              ease: "power3.out",
            },
            "-=0.45"
          );

        gsap.to(img, {
          yPercent: 20,
          ease: "none",
          scrollTrigger: {
            trigger: imgWrapper,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      gsap.from(".projects-footer", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".projects-footer",
          start: "top 92%",
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="my-32 rounded-4xl bg-black px-5 py-16 text-white sm:px-10 lg:px-16 overflow-hidden"
    >
      <div className="projects-header mb-20 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <span className="projects-badge rounded-full mb-5 inline-block border border-white/20 bg-white/[0.04] px-5 py-2 text-xs uppercase tracking-[0.22em] text-white/85">
            01 — Recent Projects
          </span>
          <h2 className="projects-heading max-w-3xl text-4xl font-light leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
            <SplitChars text="A few things" />
            <br />
            <span className="font-italic-custom text-[#8b0000]">
              <SplitChars text="I've created." />
            </span>
          </h2>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 h-full gap-x-8 gap-y-20 md:grid-cols-2">
        {ProjectData.map((project) => (
          <article key={project.num} className="project-card group">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="project-img-wrap relative  mb-7 block aspect-[1/1] w-full "
            >
              <img
                src={project.image}
                alt={project.title}
                className="project-img w-full h-full object-cover object-top  transition-transform duration-700 ease-out "
              />
            </a>

            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="project-title lg:text-[5vw] font-light tracking-tight text-white text-4xl">
                  <SplitChars text={project.title} />
                </h3>

                <p className="project-desc mt-3 max-w-sm text-2xl leading-[1.4] text-white/80">
                  {project.description}
                </p>
              </div>
            </div>

            <div className="project-btns flex gap-3 mt-6">
              <Link to={`/project/${project.id}`}>
              <button className="cursor-pointer group relative inline-flex items-center gap-4 overflow-hidden rounded-full border border-white/20 px-6 py-3 text-sm uppercase tracking-widest text-white transition-all duration-300 hover:border-red-900 hover:bg-red-900">
                More Info
                <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </button>
              </Link>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className=" relative group inline-flex items-center gap-4 overflow-hidden rounded-full border border-white/20 px-6 py-3 text-sm uppercase tracking-widest text-red-900 transition-all duration-300 hover:border-red-900 bg-white"
              >
                View Live
                <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Footer */}
      <div className="projects-footer mt-24 flex flex-col justify-between gap-4 border-t border-white/20 pt-6 sm:flex-row sm:items-center">
        <span className="text-xs uppercase tracking-widest text-white/45">
          End of selected works
        </span>

        <span className="text-sm text-white/60 font-italic-custom">
          More coming soon.
        </span>
      </div>
    </section>
  );
}
