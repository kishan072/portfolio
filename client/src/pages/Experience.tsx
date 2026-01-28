import { motion } from "framer-motion";
import { GlitchText } from "@/components/GlitchText";

const experiences = [
  {
    company: "MIT Mysore",
    role: "Aitronix Presentation",
    period: "May 2025",
    description: "Presented the project 'Heart Rate Monitoring System using Arduino & ESP-01' under the theme IoT and Smart Healthcare.",
    tech: ["IoT", "Arduino", "Smart Healthcare"]
  },
  {
    company: "RunShaw Technologies Pvt. Ltd.",
    role: "Mobile App Development Intern",
    period: "July - Aug 2025",
    description: "Participated in an intensive internship program focusing on modern mobile application development practices.",
    tech: ["Flutter", "Mobile Development", "App Architecture"]
  },
  {
    company: "Projects",
    role: "Personal & Academic Projects",
    period: "2025",
    description: "Developed various projects including an IoT Heart Rate Monitor, a Flutter Expense Tracker, and a DBMS-based Rock Paper Scissors game.",
    tech: ["Flutter", "SQL", "Arduino", "IoT"]
  }
];

export default function Experience() {
  return (
    <div className="min-h-screen px-4 md:px-24 pt-32 pb-12 overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-end justify-between mb-16 border-b border-white/10 pb-8">
          <GlitchText text="EXPERIENCE" className="text-5xl md:text-7xl font-display font-bold text-white" />
          <span className="font-mono text-primary hidden md:block">03 // CAREER_LOG</span>
        </div>

        <div className="space-y-24 relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent opacity-30" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative pl-8 md:pl-24 glass-card p-8 rounded-2xl group hover:border-primary/50 transition-all duration-500"
            >
              {/* Timeline Dot */}
              <div className="absolute left-[-4px] md:left-[28px] top-2 w-3 h-3 bg-background border border-primary rounded-full shadow-[0_0_10px_#ff1ead]" />

              <div className="group">
                <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 mb-4">
                  <h3 className="text-3xl font-display font-bold text-white group-hover:text-primary transition-colors">
                    {exp.company}
                  </h3>
                  <span className="font-mono text-sm text-secondary/80 bg-secondary/10 px-2 py-1 rounded">
                    {exp.period}
                  </span>
                </div>

                <div className="text-xl text-white/80 font-mono mb-4">{exp.role}</div>
                
                <p className="text-muted-foreground max-w-2xl mb-6 leading-relaxed">
                  {exp.description}
                </p>

                <div className="flex gap-3 flex-wrap">
                  {exp.tech.map((t, i) => (
                    <span 
                      key={i} 
                      className="px-3 py-1 border border-white/10 rounded-full text-xs font-mono text-white/60 hover:border-primary/50 hover:text-primary transition-colors cursor-default"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
