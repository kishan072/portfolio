import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  Sparkles,
  Brain,
  ExternalLink,
  ShieldCheck,
  MapPin,
  GraduationCap,
} from "lucide-react";

export function Hero() {
  const [typedTitle, setTypedTitle] = useState("");
  const [titleIndex, setTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const titles = [
    "Agentic AI Developer",
    "AI & Machine Learning Engineer",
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

  const floatingBadges = [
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

          {/* Custom User Description */}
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
              href="https://github.com/kishan072"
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
              href="mailto:kishan.s.shetty072@gmail.com"
              className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-pink-400 hover:border-pink-400/40 hover:bg-pink-500/10 transition-all"
              title="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </motion.div>

        {/* Right Column (Col 5) - Profile Photo Card + AI Agent Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5 space-y-6"
        >
          {/* User Official Portrait Photo Card */}
          <div className="relative rounded-3xl bg-[#0b0f19] border border-white/15 p-4 shadow-2xl overflow-hidden group">
            <div className="relative aspect-[4/4.8] w-full rounded-2xl overflow-hidden border border-white/10">
              <img
                src="/kishan_shetty.jpg"
                alt="Kishan S Shetty"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent opacity-80" />

              {/* Overlaid Badges */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono">
                <div className="bg-[#030712]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-cyan-400/40 text-cyan-300 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                  <span className="font-bold">VERIFIED ENGINEER</span>
                </div>
                <div className="bg-[#030712]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-purple-400/40 text-purple-300 flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-purple-400" />
                  <span>MIT MYSORE</span>
                </div>
              </div>
            </div>
          </div>

          {/* AI Agent Initializer Code Card */}
          <div className="rounded-3xl bg-[#0b0f19] border border-white/15 p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              </div>
              <span className="text-[11px] font-mono text-cyan-400 flex items-center gap-1.5 font-semibold">
                <Brain className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
                AI AGENT ONLINE
              </span>
            </div>

            <div className="bg-[#030712] rounded-xl p-4 font-mono text-[11px] text-gray-300 space-y-1.5 border border-white/10">
              <div className="text-cyan-400 font-bold flex items-center justify-between pb-1 border-b border-white/5">
                <span>// agent_initializer.py</span>
                <span className="text-[9px] text-purple-400 bg-purple-500/10 px-1.5 py-0.5 rounded">Python 3.11</span>
              </div>
              <p className="text-purple-300"><span className="text-pink-400">import</span> google.genai <span className="text-pink-400">as</span> genai</p>
              <p className="text-gray-300"><span className="text-yellow-300">class</span> <span className="text-white font-bold">KishanAgent</span>:</p>
              <p className="pl-3 text-emerald-400"><span className="text-cyan-300">def</span> <span className="text-yellow-300">__init__</span>(self):</p>
              <p className="pl-6 text-gray-300">self.skills = [<span className="text-cyan-300">"Agentic AI"</span>, <span className="text-cyan-300">"FastAPI"</span>, <span className="text-cyan-300">"Flutter"</span>]</p>
              <p className="pl-6 text-gray-300">self.college = <span className="text-cyan-300">"MIT Mysore (CS AI & ML)"</span></p>
              <p className="pl-6 text-gray-300">self.role = <span className="text-cyan-300">"InnovateX Tech Coordinator"</span></p>
              <p className="pl-3 text-emerald-400"><span className="text-cyan-300">def</span> <span className="text-yellow-300">execute_mission</span>(self):</p>
              <p className="pl-6 text-pink-400"><span className="text-purple-300">return</span> <span className="text-cyan-300">"Build Next-Gen AI Solutions 🚀"</span></p>
            </div>

            {/* Tech Badges Grid */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block font-semibold">
                FEATURED TECH STACK:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {floatingBadges.map((badge, idx) => (
                  <div
                    key={idx}
                    className="px-2.5 py-0.5 rounded-lg bg-white/5 border border-white/10 flex items-center gap-1 text-[11px] text-gray-200 hover:border-cyan-400/40 transition-colors"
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
