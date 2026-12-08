import { useRef } from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  const containerRef = useRef(null);


  return (
    <main
      ref={containerRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#070707] px-6 py-10 text-white sm:px-12"
    >
      <div className="nf-top relative z-10 flex items-center justify-between border-b border-white/10 pb-5">
        <span className="rounded-full border border-white/20 bg-white/[0.04] px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-white/85">
          404 — Void
        </span>
        <span className="font-italic-custom text-m text-lg text-[#faf0f0]/75 sm:text-xl">
          Missing Route
        </span>
      </div>

      <section className="relative z-10 my-auto flex flex-col items-center py-10 text-center">
        <p className="nf-meta font-italic-custom text-m mb-2 text-2xl tracking-wide text-[#faf0f0]/80 sm:text-3xl">
          Nothing lives here
        </p>

        <h1 className="nf-giant select-none text-[clamp(6.5rem,20vw,15rem)] font-light leading-[0.9] tracking-[-0.05em] text-white">
          4<span className="font-italic-custom text-m text-white/70">0</span>4
        </h1>

        <p className="nf-meta mt-6 max-w-md text-base leading-relaxed text-[#faf0f0]/65 lg:text-xl">
          This path does not exist or has been moved. Head back and keep moving.
        </p>

        <div className="nf-meta mt-9">
          <Link
            to="/"
            className="group inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/[0.05] px-7 py-3.5 text-lg  uppercase tracking-[0.2em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-black"
          >
            
            <span>Return Home</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-sm transition-colors duration-300 group-hover:bg-black group-hover:text-white">
              →
            </span>
          </Link>
        </div>
      </section>

      <footer className="nf-meta relative z-10 flex items-center justify-between border-t border-white/10 pt-5 text-xs uppercase tracking-[0.2em] text-white/45">
        <span className="font-italic-custom text-m text-sm normal-case tracking-normal text-[#faf0f0]/60">
          Lost Signal
        </span>
        <span>Error 404</span>
      </footer>
    </main>
  );
}