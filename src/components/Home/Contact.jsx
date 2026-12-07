import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef();
  const formRef = useRef();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");

  const socials = [
    {
      name: "GitHub",
      href: "https://github.com/ayan-codee",
      path: "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/ayancode/",
      path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/ayan.code/",
      path: "M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.975.975 1.246 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.975.975-2.242 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.975-.975-1.246-2.242-1.308-3.608C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608.975-.975 2.242-1.246 3.608-1.308C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.014 7.052.072 5.197.157 3.355.673 2.014 2.014.673 3.355.157 5.197.072 7.052.014 8.332 0 8.741 0 12c0 3.259.014 3.668.072 4.948.085 1.855.601 3.697 1.942 5.038 1.341 1.341 3.183 1.857 5.038 1.942C8.332 23.986 8.741 24 12 24s3.668-.014 4.948-.072c1.855-.085 3.697-.601 5.038-1.942 1.341-1.341 1.857-3.183 1.942-5.038.058-1.28.072-1.689.072-4.948s-.014-3.668-.072-4.948c-.085-1.855-.601-3.697-1.942-5.038C20.645.673 18.803.157 16.948.072 15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z",
    },
  ];

  useEffect(() => {
    if (status !== "sent") return;
    const timer = setTimeout(() => {
      setStatus("idle");
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 3000);
    return () => clearTimeout(timer);
  }, [status]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus("validation_error");
      return;
    }

    setStatus("sending");

    try {
      await emailjs.sendForm(
        "service_9jx1lyr",
        "template_iai869o",
        formRef.current,
        { publicKey: "XgUPJnwrmJhEzCFMY" }
      );
      setStatus("sent");
    } catch {
      setStatus("send_error");
    }
  };

  useGSAP(
    () => {
      gsap.from(formRef.current, {
        y: 80,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative my-10 mt-24 overflow-hidden rounded-[32px] bg-[#070707] px-6 py-12 text-white sm:px-10 sm:py-16"
    >
      <div className="relative z-10 mx-auto">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <span className="rounded-full border border-white/20 bg-white/[0.04] px-5 py-2 text-xs uppercase tracking-[0.22em] text-white/85">
            05 — Contact
          </span>
          <span className="font-italic-custom text-lg text-[#faf0f0]/60 sm:text-xl">
            Start a Conversation
          </span>
        </div>

        <div>
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <h2 className="text-[clamp(3rem,6vw,5.2rem)] font-light leading-[0.98] tracking-[-0.03em]">
                <span className="font-italic-custom text-m">
                  Let&apos;s Work
                </span>
                <br />
                <span className="text-white/95">Together.</span>
              </h2>

              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="lg:col-span-7 mt-10 flex flex-col gap-6 rounded-[26px] border border-white/10 bg-[#111111] p-6 sm:p-10"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-[0.18em] text-white/55">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Ayan Ahmed"
                      className="w-full rounded-xl border border-white/10 bg-[#1a1a1a] px-4 py-3.5 text-sm text-white placeholder-white/30 outline-none transition-colors duration-300 focus:border-[#ff4d4d]"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-[0.18em] text-white/55">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="hello@email.com"
                      className="w-full rounded-xl border border-white/10 bg-[#1a1a1a] px-4 py-3.5 text-sm text-white placeholder-white/30 outline-none transition-colors duration-300 focus:border-[#ff4d4d]"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-[0.18em] text-white/55">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry"
                    className="w-full rounded-xl border border-white/10 bg-[#1a1a1a] px-4 py-3.5 text-sm text-white placeholder-white/30 outline-none transition-colors duration-300 focus:border-[#ff4d4d]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-[0.18em] text-white/55">
                    Message
                  </label>
                  <textarea
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    className="h-36 w-full resize-none rounded-xl border border-white/10 bg-[#1a1a1a] px-4 py-3.5 text-sm text-white placeholder-white/30 outline-none transition-colors duration-300 focus:border-[#ff4d4d]"
                  />
                </div>

                {status === "validation_error" && (
                  <p className="text-xs tracking-wide text-[#ff6b6b]">
                    Please fill in your name, email, and message.
                  </p>
                )}

                {status === "send_error" && (
                  <p className="text-xs tracking-wide text-[#ff6b6b]">
                    Something went wrong. Please try again.
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className={`group inline-flex items-center gap-3 rounded-full px-7 py-4 text-xs font-semibold uppercase tracking-widest text-white transition-all duration-300 cursor-pointer disabled:opacity-60 ${
                      status === "sent"
                        ? "bg-emerald-600 hover:bg-emerald-600"
                        : "bg-[#8b0000] hover:-translate-y-0.5 hover:bg-white hover:text-black"
                    }`}
                  >
                    <span>
                      {status === "sending"
                        ? "Sending..."
                        : status === "sent"
                        ? "Sent Successfully"
                        : "Send Message"}
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-sm transition-colors duration-300 group-hover:bg-[#8b0000] group-hover:text-white">
                      →
                    </span>
                  </button>
                </div>
              </form>
            </div>

            <div className="border-t border-white/10 pt-6">
              <p className="mb-4 text-xs uppercase tracking-[0.22em] text-white/40">
                Social Links
              </p>
              <div className="flex items-center gap-3.5">
                {socials.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.name}
                    title={item.name}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.03] text-white/80 transition-all duration-300 hover:-translate-y-1 hover:border-[#ff4d4d] hover:bg-[#8b0000] hover:text-white"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                      <path d={item.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}