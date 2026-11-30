import { useEffect, useState } from "react";
import { HiArrowUpRight, HiArrowDownTray } from "react-icons/hi2";
import { HiMail } from "react-icons/hi";
import { FaGithub, FaLinkedin, FaReact, FaNodeJs } from "react-icons/fa";
import {
  SiTailwindcss,
  SiNextdotjs,
  SiMongodb,
  SiStripe,
  SiExpress,
  SiShadcnui,
} from "react-icons/si";
import profileImg from "../assets/profile.png";

const FULL_NAME = "Maruf Ahmed Rohan";

const floatingBadges = [
  {
    id: "shadcn",
    title: "shadcn/ui",
    position: "-top-1 sm:-top-3 left-1/2 -translate-x-1/2",
    floatClass: "animate-float-2",
    boxClass:
      "w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#0b0b12] text-white text-sm sm:text-lg shadow-[0_0_18px_rgba(168,85,247,0.35)] border border-purple-400/40",
    content: <SiShadcnui />,
  },
  {
    id: "ts",
    title: "TypeScript",
    position: "top-6 left-3 sm:top-8 sm:-left-1",
    floatClass: "animate-float-1",
    boxClass:
      "w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#007acc] text-white font-bold text-xs sm:text-base shadow-[0_0_18px_rgba(0,122,204,0.6)] border border-blue-400/40",
    content: "TS",
  },
  {
    id: "js",
    title: "JavaScript",
    position: "top-[38%] -translate-y-1/2 -left-1 sm:-left-6",
    floatClass: "animate-float-3",
    boxClass:
      "w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#f7df1e] text-black font-black text-xs sm:text-base shadow-[0_0_18px_rgba(247,223,30,0.55)] border border-yellow-300/40",
    content: "JS",
  },
  {
    id: "stripe",
    title: "Stripe",
    position: "bottom-[24%] left-0 sm:-left-4",
    floatClass: "animate-float-4",
    boxClass:
      "w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#13112b] text-[#7a73ff] text-base sm:text-xl shadow-[0_0_18px_rgba(99,91,255,0.5)] border border-indigo-400/45",
    content: <SiStripe />,
  },
  {
    id: "mongodb",
    title: "MongoDB",
    position: "bottom-4 left-7 sm:bottom-5 sm:left-4",
    floatClass: "animate-float-2",
    boxClass:
      "w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#09180e] text-emerald-400 text-base sm:text-xl shadow-[0_0_18px_rgba(16,185,129,0.4)] border border-emerald-500/50",
    content: <SiMongodb />,
  },
  {
    id: "react",
    title: "React",
    position: "top-6 right-3 sm:top-8 sm:-right-1",
    floatClass: "animate-float-3",
    boxClass:
      "w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#08152b] text-[#61dafb] text-lg sm:text-2xl shadow-[0_0_20px_rgba(97,218,251,0.5)] border border-cyan-400/40",
    content: <FaReact />,
  },
  {
    id: "nextjs",
    title: "Next.js",
    position: "top-[38%] -translate-y-1/2 -right-1 sm:-right-6",
    floatClass: "animate-float-2",
    boxClass:
      "w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-black text-white text-sm sm:text-lg font-bold shadow-[0_0_18px_rgba(255,255,255,0.25)] border border-zinc-700",
    content: <SiNextdotjs />,
  },
  {
    id: "tailwind",
    title: "Tailwind CSS",
    position: "bottom-[24%] right-0 sm:-right-5",
    floatClass: "animate-float-1",
    boxClass:
      "w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#071526] text-sky-400 text-base sm:text-xl shadow-[0_0_18px_rgba(56,189,248,0.45)] border border-sky-400/40",
    content: <SiTailwindcss />,
  },
  {
    id: "nodejs",
    title: "Node.js",
    position: "bottom-4 right-5 sm:bottom-5 sm:right-4",
    floatClass: "animate-float-4",
    boxClass:
      "px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-xl bg-[#0d1d11] text-emerald-400 font-bold text-[11px] sm:text-sm shadow-[0_0_18px_rgba(16,185,129,0.45)] border border-emerald-500/50 gap-1.5",
    content: (
      <>
        <FaNodeJs className="text-xs sm:text-base text-emerald-400" />
        <span>Node</span>
      </>
    ),
  },
  {
    id: "express",
    title: "Express.js",
    position: "-bottom-2 sm:-bottom-3 left-1/2 -translate-x-1/2",
    floatClass: "animate-float-1",
    boxClass:
      "w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#110b1d] text-zinc-200 text-base sm:text-xl shadow-[0_0_18px_rgba(192,38,211,0.35)] border border-purple-500/40",
    content: <SiExpress />,
  },
];

const Hero = () => {
  const [typedName, setTypedName] = useState(FULL_NAME);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout;

    if (!isDeleting && typedName.length < FULL_NAME.length) {
      timeout = setTimeout(() => {
        setTypedName(FULL_NAME.slice(0, typedName.length + 1));
      }, 95);
    } else if (!isDeleting && typedName.length === FULL_NAME.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2400);
    } else if (isDeleting && typedName.length > 0) {
      timeout = setTimeout(() => {
        setTypedName(FULL_NAME.slice(0, typedName.length - 1));
      }, 45);
    } else {
      timeout = setTimeout(() => {
        setIsDeleting(false);
      }, 400);
    }

    return () => clearTimeout(timeout);
  }, [typedName, isDeleting]);

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex flex-col justify-center pt-28 pb-10 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto overflow-hidden bg-cyber-grid w-full"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-purple-600/20 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 right-1/4 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-fuchsia-600/15 rounded-full blur-[120px] pointer-events-none -z-10"></div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center my-auto">
        {/* Left Column: Image with Orbiting Floating Icons */}
        <div className="lg:col-span-5 flex items-center justify-center relative py-10 sm:py-12 max-w-full overflow-hidden sm:overflow-visible">
          {/* Ambient Radial Spotlight */}
          <div className="absolute w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-tr from-purple-600/35 via-fuchsia-600/25 to-purple-400/20 rounded-full blur-2xl animate-pulse-glow pointer-events-none"></div>

          {/* Orbital Rings */}
          <div className="absolute w-[240px] h-[240px] sm:w-[420px] sm:h-[420px] rounded-full border border-purple-500/20 pointer-events-none"></div>
          <div className="absolute w-[275px] h-[275px] sm:w-[470px] sm:h-[470px] rounded-full border border-purple-500/10 pointer-events-none"></div>

          {/* Main Circular Portrait Container */}
          <div className="relative w-52 h-52 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full p-2 sm:p-2.5 bg-gradient-to-b from-purple-500/50 via-purple-900/30 to-purple-950/80 shadow-[0_0_60px_rgba(168,85,247,0.35)]">
            <div className="w-full h-full rounded-full overflow-hidden border-2 border-purple-400/40 bg-gradient-to-b from-[#1a082b] to-[#07020e] relative">
              <img
                src={profileImg}
                alt="Maruf Ahmed Rohan"
                className="w-full h-full object-cover object-[center_18%] scale-105"
              />
              {/* Inner bottom subtle vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#06020e]/60 via-transparent to-transparent pointer-events-none"></div>
            </div>
          </div>

          {/* Orbiting Floating Tech Badges */}
          {floatingBadges.map((badge) => (
            <div
              key={badge.id}
              title={badge.title}
              aria-label={badge.title}
              className={`absolute ${badge.position} z-10 ${badge.floatClass}`}
            >
              <div
                className={`flex items-center justify-center transition-transform duration-300 hover:scale-110 ${badge.boxClass}`}
              >
                {badge.content}
              </div>
            </div>
          ))}
        </div>

        {/* Right Column: Written Part */}
        <div className="lg:col-span-7 text-left space-y-6">
          {/* Tagline */}
          <div className="flex items-center gap-3 text-xs sm:text-sm tracking-[0.25em] font-semibold text-purple-300 uppercase">
            <span className="w-8 h-[2px] bg-purple-500 shadow-[0_0_8px_#a855f7]"></span>
            <span>WELCOME TO MY PORTFOLIO</span>
          </div>

          {/* Big Heading */}
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15] break-words">
              Hi, I'm <br />
              <span
                className="inline-block min-h-[1.15em] text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-fuchsia-300 to-purple-100 break-words"
                aria-label={FULL_NAME}
              >
                {typedName}
                <span
                  aria-hidden="true"
                  className="text-purple-400 font-light animate-pulse ml-0.5"
                >
                  |
                </span>
              </span>
            </h1>

            <p className="text-xl sm:text-3xl font-extrabold text-white pt-1">
              Full Stack{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-purple-400">
                Developer
              </span>
            </p>
          </div>

          {/* Bio Description */}
          <p className="text-base sm:text-lg text-zinc-300/80 max-w-xl leading-relaxed">
            An aspiring full-stack developer who enjoys turning ideas into functional, user-friendly web applications. I build responsive interfaces using React, Next.js, and TypeScript, with a strong focus on writing clean code and delivering delightful user experiences. I am a quick learner and I am always eager to learn new technologies and improve my skills.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            {/* Let's Work Together ↗ -> links directly to #contact */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#9333ea] via-[#c026d3] to-[#a855f7] hover:from-[#a855f7] hover:to-[#c026d3] text-white px-7 py-3.5 rounded-full font-bold shadow-[0_0_25px_rgba(168,85,247,0.5)] hover:shadow-[0_0_35px_rgba(192,38,211,0.7)] transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer text-sm sm:text-base"
            >
              <span>Let's Work Together</span>
              <HiArrowUpRight className="text-lg" />
            </a>

            {/* Download CV -> downloads created CV directly */}
            <a
              href="/Maruf_Ahmed_Rohan_CV.pdf"
              download="Maruf_Ahmed_Rohan_CV.pdf"
              className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white border border-purple-500/30 hover:border-purple-400 px-6 py-3.5 rounded-full font-semibold transition-all duration-300 shadow-xs backdrop-blur-sm cursor-pointer text-sm sm:text-base group hover:scale-105"
              title="Download Maruf Ahmed Rohan's CV (PDF)"
            >
              <span>Download CV</span>
              <HiArrowDownTray className="text-lg text-purple-300 group-hover:text-white transition-colors" />
            </a>
          </div>

          {/* Connect with me */}
          <div className="flex items-center gap-3 pt-3">
            <span className="text-xs font-medium text-zinc-400">Connect with me</span>
            <div className="flex items-center gap-2.5">
              <a
                href="https://github.com/Maruf-Ahmed-11"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="w-8 h-8 rounded-full bg-white/5 border border-zinc-700/60 hover:border-purple-400 hover:text-purple-300 flex items-center justify-center text-zinc-300 transition"
              >
                <FaGithub className="text-sm" />
              </a>
              <a
                href="https://www.linkedin.com/in/maruf-ahmed-rohan/?isSelfProfile=true"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="w-8 h-8 rounded-full bg-white/5 border border-zinc-700/60 hover:border-purple-400 hover:text-purple-300 flex items-center justify-center text-zinc-300 transition"
              >
                <FaLinkedin className="text-sm" />
              </a>
              <a
                href="mailto:maruf04ahmed12rohan04@gmail.com"
                aria-label="Email"
                className="w-8 h-8 rounded-full bg-white/5 border border-zinc-700/60 hover:border-purple-400 hover:text-purple-300 flex items-center justify-center text-zinc-300 transition"
              >
                <HiMail className="text-sm" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="flex flex-col items-center justify-center gap-1.5 text-zinc-500 pt-8 pb-2">
        <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-zinc-500">
          SCROLL
        </span>
        <div className="w-5 h-8 rounded-full border-2 border-purple-500/40 flex items-start justify-center p-1 shadow-[0_0_10px_rgba(168,85,247,0.25)]">
          <div className="w-1 h-2 rounded-full bg-purple-400 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
