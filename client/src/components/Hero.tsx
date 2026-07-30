import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  Sparkles,
  Bot,
  Terminal,
  Cpu,
  Brain,
  Code2,
  ExternalLink,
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

  // Typing effect logic
  useEffect(() => {
    const currentFullTitle = titles[titleIndex];
    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && typedTitle === currentFullTitle) {
      speed = 2200; // Pause at end of word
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
    { name: "Python", icon: "🐍", color: "from-amber-400 to-yellow-600" },
    { name: "FastAPI", icon: "⚡", color: "from-teal-400 to-emerald-600" },
    { name: "Agentic AI", icon: "🤖", color: "from-cyan-400 to-blue-600" },
    { name: "Flutter", icon: "📱", color: "from-sky-400 to-blue-500" },
    { name: "Dart", icon: "🎯", color: "from-blue-400 to-indigo-600" },
    { name: "Next.js", icon: "▲", color: "from-gray-200 to-gray-400" },
    { name: "React", icon: "⚛️", color: "from-cyan-400 to-sky-500" },
    { name: "TensorFlow", icon: "🧠", color: "from-orange-400 to-red-600" },
    { name: "OpenCV", icon: "👁️", color: "from-green-400 to-teal-600" },
    { name: "Firebase", icon: "🔥", color: "from-yellow-400 to-amber-600" },
    { name: "Machine Learning", icon: "📊", color: "from-purple-400 to-pink-600" },
    { name: "Tailwind CSS", icon: "🎨", color: "from-cyan-300 to-blue-500" },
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
      window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Main Content (Col 7) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 space-y-8"
        >
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] border border-cyan-500/30 backdrop-blur-md shadow-[0_0_20px_rgba(0,240,255,0.2)]">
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
            Building intelligent AI systems, agentic workflows, scalable backend applications, and impactful software solutions that solve real-world problems.
          </p>

          {/* Expertise Chips */}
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
              className="group relative px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 text-white font-semibold text-sm shadow-[0_0_30px_rgba(0,240,255,0.4)] hover:shadow-[0_0_45px_rgba(0,240,255,0.6)] transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="https://github.com/kishan072"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/15 text-white font-semibold text-sm transition-all duration-300 backdrop-blur-md hover:border-cyan-400/50 flex items-center gap-2"
            >
              <span>Download Resume</span>
              <ExternalLink className="w-4 h-4 text-cyan-400" />
            </a>

            <button
              onClick={() => scrollToSection("contact")}
              className="px-6 py-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-semibold text-sm hover:bg-cyan-500/20 transition-all duration-300 backdrop-blur-md flex items-center gap-2"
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

        {/* Right Floating Visual Card (Col 5) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          {/* Main Floating Glass Hologram Card */}
          <div className="relative rounded-3xl bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-white/15 p-6 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] space-y-6">
            
            {/* Card Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-xs font-mono text-cyan-400 flex items-center gap-1.5">
                <Brain className="w-4 h-4 animate-pulse" />
                AI AGENT ONLINE
              </span>
            </div>

            {/* Neural Code Snippet Box */}
            <div className="bg-[#030712]/80 rounded-xl p-4 font-mono text-xs text-gray-300 space-y-2 border border-white/10">
              <div className="text-cyan-400 font-bold flex items-center justify-between">
                <span>// agent_initializer.py</span>
                <span className="text-[10px] text-purple-400">Python 3.11</span>
              </div>
              <p className="text-purple-300">import <span className="text-pink-400">google.genai</span> as genai</p>
              <p className="text-gray-400">class <span className="text-yellow-300">KishanAgent</span>:</p>
              <p className="pl-4 text-emerald-400">def __init__(self):</p>
              <p className="pl-8 text-cyan-300">self.skills = ["Agentic AI", "FastAPI", "Flutter"]</p>
              <p className="pl-8 text-cyan-300">self.college = "MIT Mysore (CS AI & ML)"</p>
              <p className="pl-8 text-cyan-300">self.role = "InnovateX Tech Coordinator"</p>
              <p className="pl-4 text-emerald-400">def execute_mission(self):</p>
              <p className="pl-8 text-pink-400">return "Build Next-Gen AI Solutions 🚀"</p>
            </div>

            {/* Tech Badges Grid */}
            <div className="space-y-2">
              <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block">
                Featured Tech Stack:
              </span>
              <div className="flex flex-wrap gap-2">
                {floatingBadges.map((badge, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 flex items-center gap-1.5 text-xs text-gray-200 cursor-default"
                  >
                    <span>{badge.icon}</span>
                    <span>{badge.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>

          {/* Decorative Floating Glowing Orbs */}
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-cyan-500/20 rounded-full filter blur-2xl animate-pulse pointer-events-none" />
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-pink-500/20 rounded-full filter blur-2xl animate-pulse pointer-events-none" />
        </motion.div>

      </div>
    </section>
  );
}
