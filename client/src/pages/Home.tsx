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
          className="text-6xl md:text-9xl font-display font-bold uppercase tracking-tighter leading-none mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(255,0,127,0.3)]" 
        />
        
        <GlitchText 
          text="Creative Developer" 
          className="text-4xl md:text-7xl font-display font-bold uppercase tracking-tighter leading-none text-transparent text-stroke hover:text-white transition-all duration-500 hover:tracking-[0.1em]" 
        />

        <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl font-mono leading-relaxed border-l-2 border-secondary pl-6">
          Computer Science and Engineering student specializing in AI and Machine Learning.
          Passionate about building Flutter apps, IoT systems, and applying AIML concepts to real-world solutions.
        </p>

        <div className="mt-12 flex flex-wrap gap-6">
          <Link href="/contact" className="group relative px-10 py-5 bg-primary text-primary-foreground font-bold uppercase tracking-widest overflow-hidden rounded-full transition-all hover:shadow-[0_0_40px_rgba(255,0,127,0.6)] hover:scale-105 active:scale-95">
            <span className="relative z-10 flex items-center gap-2 text-lg">
              Start Project <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </Link>

          <Link href="/experience" className="group px-10 py-5 border-2 border-white/20 text-white font-bold uppercase tracking-widest hover:bg-white/5 transition-all flex items-center gap-2 rounded-full hover:border-secondary hover:shadow-[0_0_30px_rgba(0,242,255,0.3)] hover:scale-105 active:scale-95">
            <Code className="w-6 h-6 text-secondary animate-pulse" />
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
