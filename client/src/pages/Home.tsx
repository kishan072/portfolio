import { motion } from "framer-motion";
import { GlitchText } from "@/components/GlitchText";
import { Link } from "wouter";
import { ArrowRight, Code, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-center px-4 md:px-24 pt-20 pb-12 relative overflow-hidden">
      
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-5xl z-10"
      >
        <div className="flex items-center gap-4 mb-6">
          <span className="px-3 py-1 rounded-full border border-primary/50 text-primary text-xs font-mono uppercase tracking-widest bg-primary/10 backdrop-blur-sm">
            Available for hire
          </span>
          <span className="h-px w-24 bg-gradient-to-r from-primary/50 to-transparent" />
        </div>

        <GlitchText 
          text="Kishan S Shetty" 
          className="text-6xl md:text-9xl font-display font-bold uppercase tracking-tighter leading-none mb-4" 
        />
        
        <GlitchText 
          text="Creative Developer" 
          className="text-4xl md:text-7xl font-display font-bold uppercase tracking-tighter leading-none text-transparent text-stroke hover:text-white transition-colors duration-300" 
        />

        <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl font-mono leading-relaxed border-l-2 border-secondary pl-6">
          Computer Science and Engineering student specializing in AI and Machine Learning.
          Passionate about building Flutter apps, IoT systems, and applying AIML concepts to real-world solutions.
        </p>

        <div className="mt-12 flex flex-wrap gap-6">
          <Link href="/contact" className="group relative px-8 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-wider overflow-hidden">
            <span className="relative z-10 flex items-center gap-2">
              Start Project <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-white mix-blend-overlay opacity-0 group-hover:opacity-20 transition-opacity" />
            <div className="absolute bottom-0 left-0 h-1 w-full bg-yellow-400 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
          </Link>

          <Link href="/experience" className="group px-8 py-4 border border-white/20 text-white font-bold uppercase tracking-wider hover:bg-white/5 transition-colors flex items-center gap-2">
            <Code className="w-5 h-5 text-secondary" />
            View Works
          </Link>
        </div>
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />

      {/* Floating Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 right-8 md:right-16 flex flex-col items-center gap-4 z-10"
      >
        <span className="writing-vertical-rl text-xs font-mono text-muted-foreground tracking-widest uppercase">Scroll to explore</span>
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-white/50 to-transparent" />
      </motion.div>
    </div>
  );
}
