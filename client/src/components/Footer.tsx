import { ArrowUp, Github, Linkedin, Mail, Heart, Sparkles, Terminal } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#030712]/90 backdrop-blur-2xl py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Branding */}
        <div className="flex items-center gap-3 text-center md:text-left">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-white/20 flex items-center justify-center text-cyan-400">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <span className="font-display font-bold text-white text-base block">
              Kishan S Shetty
            </span>
            <span className="text-[11px] font-mono text-gray-400 block">
              AI & ML Engineer • Agentic AI Developer
            </span>
          </div>
        </div>

        {/* Center Links & Tech Tag */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-gray-400">
          <span>Built with React, Vite, Three.js & Tailwind</span>
          <span className="text-gray-600">•</span>
          <a
            href="https://github.com/kishan072"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition-colors"
          >
            github.com/kishan072
          </a>
        </div>

        {/* Right Socials & Back to top */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/kishan072"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-cyan-400 transition-colors"
            title="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href="https://linkedin.com/in/kishan-s-shetty-7013112b7"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-cyan-400 transition-colors"
            title="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          <button
            onClick={scrollToTop}
            className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 transition-all flex items-center gap-1 text-xs font-mono"
            title="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>

      <div className="text-center text-[11px] font-mono text-gray-500 pt-8 mt-8 border-t border-white/5">
        © {new Date().getFullYear()} Kishan S Shetty. All rights reserved. Designed for excellence.
      </div>
    </footer>
  );
}
