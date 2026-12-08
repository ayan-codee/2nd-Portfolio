export default function Skills() {
  const skills = [
    
    {
      name: "HTML5",
      category: "Frontend",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      invert: false,
    },
    {
      name: "CSS3",
      category: "Frontend",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      invert: false,
    },
    {
      name: "JavaScript",
      category: "Frontend",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      invert: false,
    },
    {
      name: "React",
      category: "Frontend",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      invert: false,
    },
    {
      name: "Tailwind CSS",
      category: "Styling",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
      invert: false,
    },
    {
      name: "GSAP",
      category: "Motion",
      icon: "https://assets.codepen.io/605067/gsap2_aero.png",
      invert: false,
    },
    {
      name: "PHP",
      category: "Backend",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
      invert: false,
    },
    {
      name: "Laravel",
      category: "Backend",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
      invert: false,
    },
    {
      name: "MySQL",
      category: "Database",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      invert: false,
    },
    {
      name: "SQL",
      category: "Database",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azuresqldatabase/azuresqldatabase-original.svg",
      invert: false,
    },
    {
      name: "C#",
      category: "Backend",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
      invert: false,
    },
    {
      name: "Git",
      category: "tool & extras",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      invert: false,
    },
    {
      name: "Github",
      category: "tool & extras",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
      invert: true,
    },
  ];

  return (
    <section
      id="skills"
      className="relative my-24 overflow-hidden rounded-[32px] bg-[#070707] px-6 py-12 text-white sm:px-10 sm:py-16"
    >

      <div className="relative z-10 mx-auto ">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <span className="rounded-full border border-white/20 bg-white/[0.04] px-5 py-2 text-xs uppercase tracking-[0.22em] text-white/85">
            02 — Skills &amp; Stack
          </span>

          <span className="font-italic-custom text-lg text-[#faf0f0]/60 sm:text-xl">
            {skills.length + " core technologies"}
          </span>
        </div>

        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="text-[clamp(2.8rem,6vw,5.5rem)] font-light leading-[0.98] tracking-[-0.03em]">
            Tools I <span className="font-italic-custom text-m">craft</span>
            <br />
            <span className="text-white/90">experiences with.</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 sm:gap-5">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ff4d4d]/50 hover:bg-white/[0.07]"
            >
              <div className="pointer-events-none absolute -bottom-10 -right-10 h-24 w-24 rounded-full bg-[#8b0000]/30 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-white/35">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span className="group-hover:text-[#ff6b6b] transition-colors">
                  {skill.category}
                </span>
              </div>

              <div className="my-6 flex items-center justify-center">
                <img
                  src={skill.icon}
                  alt={skill.name}
                  className={`h-12 w-12 object-contain transition-transform duration-300 group-hover:scale-110 ${
                    skill.invert ? "invert" : ""
                  }`}
                />
              </div>

              <div className="text-center">
                <span className="text-sm font-medium tracking-wide text-white/90 group-hover:text-white">
                  {skill.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}