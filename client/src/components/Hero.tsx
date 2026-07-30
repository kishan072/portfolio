import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  GraduationCap,
} from "lucide-react";

export function Hero() {
  const [typedTitle, setTypedTitle] = useState("");
  const [titleIndex, setTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const titles = [
    "AI & Machine Learning Engineer",
    "Agentic AI Developer",
    "Flutter Developer",
    "Backend Developer",
    "Problem Solver",
    "AI Research Enthusiast",
    "Software Developer",
  ];

  // Typing effect
  useEffect(() => {
    const currentFullTitle = titles[titleIndex];
    let speed = isDeleting ? 35 : 70;

    if (!isDeleting && typedTitle === currentFullTitle) {
      speed = 2200;
    } else if (isDeleting && typedTitle === "") {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
      speed = 400;
    }

    const timer = setTimeout(() => {
      setTypedTitle((prev) => {
        if (isDeleting) {
          return currentFullTitle.substring(0, prev.length - 1);
        } else {
          return currentFullTitle.substring(0, prev.length + 1);
        }
      });

      if (!isDeleting && typedTitle === currentFullTitle) {
        setIsDeleting(true);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [typedTitle, titleIndex, isDeleting]);

  const featuredTech = [
    { name: "Python", icon: "🐍" },
    { name: "FastAPI", icon: "⚡" },
    { name: "Agentic AI", icon: "🤖" },
    { name: "Flutter", icon: "📱" },
    { name: "Dart", icon: "🎯" },
    { name: "Next.js", icon: "▲" },
    { name: "React", icon: "⚛️" },
    { name: "TensorFlow", icon: "🧠" },
    { name: "OpenCV", icon: "👁️" },
    { name: "Firebase", icon: "🔥" },
    { name: "Machine Learning", icon: "📊" },
    { name: "Tailwind CSS", icon: "🎨" },
  ];

  const expertiseItems = [
    "Agentic AI",
    "Artificial Intelligence",
    "Machine Learning",
    "Flutter Development",
    "FastAPI",
    "Python",
    "Backend Systems",
    "Intelligent Automation",
  ];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offsetTop = el.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Main Content (Col 7) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 space-y-8"
        >
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400" />
            </span>
            <span className="text-xs font-mono text-cyan-300 tracking-wide uppercase">
              Available for AI & Engineering Opportunities
            </span>
          </div>

          {/* Main Title */}
          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-mono text-gray-400 tracking-wider">
              Hi, I'm
            </h2>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-none">
              Kishan S <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500">Shetty</span>
            </h1>
            
            {/* Animated Typing Subtitle */}
            <div className="h-12 flex items-center">
              <span className="text-xl sm:text-2xl lg:text-3xl font-display font-semibold text-cyan-400">
                {typedTitle}
              </span>
              <span className="w-0.5 h-7 bg-cyan-400 ml-1 animate-pulse" />
            </div>
          </div>

          {/* Description */}
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl leading-relaxed">
            AI & Machine Learning Engineer passionate about building intelligent systems, Agentic AI applications, scalable backend solutions, and modern mobile apps. Currently pursuing Computer Science (AI & ML) at MIT Mysore and actively exploring the future of AI-driven software development.
          </p>

          {/* Expertise Pills */}
          <div className="flex flex-wrap gap-2 pt-2">
            {expertiseItems.map((item, idx) => (
              <span
                key={idx}
                className="px-3 py-1 text-xs font-medium rounded-md bg-white/5 border border-white/10 text-gray-300 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
              >
                {item}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={() => scrollToSection("projects")}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 text-white font-semibold text-sm shadow-[0_0_25px_rgba(0,240,255,0.4)] hover:shadow-[0_0_35px_rgba(0,240,255,0.6)] transition-all duration-200 hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="/Kishan_S_Shetty_Resume.pdf"
              download="Kishan_S_Shetty_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-sm transition-all duration-200 hover:border-cyan-400/50 flex items-center gap-2"
            >
              <span>Download Resume</span>
              <ExternalLink className="w-4 h-4 text-cyan-400" />
            </a>

            <button
              onClick={() => scrollToSection("contact")}
              className="px-6 py-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-semibold text-sm hover:bg-cyan-500/20 transition-all duration-200 flex items-center gap-2"
            >
              <span>Contact Me</span>
            </button>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 pt-4 border-t border-white/10">
            <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">Connect:</span>
            
            <a
              href="https://github.com/kishan072"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-cyan-500/10 transition-all"
              title="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>

            <a
              href="https://linkedin.com/in/kishan-s-shetty-7013112b7"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-cyan-500/10 transition-all"
              title="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>

            <a
              href="mailto:kishansshetty72@gmail.com"
              className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-pink-400 hover:border-pink-400/40 hover:bg-pink-500/10 transition-all"
              title="Email Me (kishansshetty72@gmail.com)"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </motion.div>

        {/* Right Column (Col 5) - Clean Profile Photo Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          {/* User Official Portrait Photo Card */}
          <div className="relative rounded-3xl bg-[#0b0f19] border border-white/15 p-5 shadow-2xl overflow-hidden group space-y-5">
            <div className="relative aspect-[4/4.8] w-full rounded-2xl overflow-hidden border border-white/10 shadow-inner">
              <img
                src="/kishan_shetty.jpg"
                alt="Kishan S Shetty"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent opacity-75" />

              {/* Overlaid Badges */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono">
                <div className="bg-[#030712]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-cyan-400/40 text-cyan-300 flex items-center gap-1.5 shadow-lg">
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                  <span className="font-bold">AI & ML ENGINEER</span>
                </div>
                <div className="bg-[#030712]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-purple-400/40 text-purple-300 flex items-center gap-1.5 shadow-lg">
                  <GraduationCap className="w-4 h-4 text-purple-400" />
                  <span>MIT MYSORE</span>
                </div>
              </div>
            </div>

            {/* Featured Tech Pills Under Portrait */}
            <div className="space-y-2 pt-1">
              <span className="text-[11px] font-mono text-gray-400 uppercase tracking-widest block font-semibold">
                Core Engineering Stack:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {featuredTech.map((badge, idx) => (
                  <div
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 flex items-center gap-1.5 text-xs text-gray-200 hover:border-cyan-400/40 hover:bg-cyan-500/10 transition-colors"
                  >
                    <span>{badge.icon}</span>
                    <span>{badge.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
