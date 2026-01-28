import { motion } from "framer-motion";
import { GlitchText } from "@/components/GlitchText";

export default function About() {
  return (
    <div className="min-h-screen px-4 md:px-24 pt-32 pb-12 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16"
      >
        <div className="space-y-8">
          <GlitchText text="WHO AM I?" className="text-5xl md:text-7xl font-display font-bold text-white mb-8" />
          
          <div className="prose prose-invert prose-lg">
            <p className="text-xl text-white font-light leading-relaxed">
              I'm a <span className="text-primary font-bold">Computer Science & Engineering Student</span> specializing in AI and Machine Learning at MIT Mysore. I blend technical foundations with practical problem-solving.
            </p>
            <p className="font-mono text-sm text-muted-foreground border-l border-primary/30 pl-4">
              // STATUS: SPECIALIZING IN AIML<br/>
              // LOCATION: MANDYA, KARNATAKA<br/>
              // GPA: 7.71 / 10.0
            </p>
            <p>
              Experienced in building Flutter apps and IoT systems, I am passionate about applying AIML concepts to real-world solutions. I thrive on creativity and knowledge to contribute to impactful software projects.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="p-6 border border-white/10 bg-white/5 backdrop-blur-sm rounded-lg hover:border-secondary/50 transition-colors group">
              <h3 className="text-secondary font-mono text-sm mb-2 group-hover:neon-glow">Fluent Languages</h3>
              <p className="text-sm text-muted-foreground">English, Kannada, Hindi, Tulu (Fluent), Malayalam (Basic).</p>
            </div>
            <div className="p-6 border border-white/10 bg-white/5 backdrop-blur-sm rounded-lg hover:border-primary/50 transition-colors group">
              <h3 className="text-primary font-mono text-sm mb-2 group-hover:neon-glow">Interests</h3>
              <p className="text-sm text-muted-foreground">Badminton, Cycling, Sports, Travelling, Driving.</p>
            </div>
          </div>
        </div>

        <div className="relative">
          {/* Abstract Portrait Representation */}
          <div className="relative aspect-[3/4] w-full max-w-md mx-auto">
            <div className="absolute inset-0 border-2 border-white/20 translate-x-4 translate-y-4" />
            <div className="absolute inset-0 border-2 border-primary/20 -translate-x-4 -translate-y-4" />
            
            {/* Image Placeholder */}
            {/* rave cyberpunk aesthetic portrait */}
            <div className="absolute inset-0 overflow-hidden bg-zinc-900 flex items-center justify-center group">
               <img 
                 src="https://images.unsplash.com/photo-1535295972055-1c762f4483e5?w=800&q=80" 
                 alt="Abstract cyberpunk portrait"
                 className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0 mix-blend-luminosity group-hover:mix-blend-normal"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
            </div>

            {/* Decorative Tech Elements */}
            <div className="absolute -bottom-8 -right-8 font-mono text-xs text-secondary/50">
              ID: DEV_001<br/>
              SYS: ONLINE
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
