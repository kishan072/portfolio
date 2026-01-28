import { motion } from "framer-motion";
import { GlitchText } from "@/components/GlitchText";

const education = [
  {
    institution: "Maharaja Institute of Technology Mysore",
    degree: "Bachelor of Engineering (CSE - AIML)",
    period: "Sep 2023 - June 2027",
    grade: "GPA: 7.71 / 10.0",
    description: "Specializing in Artificial Intelligence and Machine Learning."
  },
  {
    institution: "Sri Ramakrishna Vidyashala",
    degree: "Pre-University Education",
    period: "June 2021 - May 2023",
    grade: "Grade: 89%",
    description: "Completed higher secondary education with a focus on science."
  },
  {
    institution: "Sri Ramakrishna Vidyashala",
    degree: "Secondary Education",
    period: "May 2018 - Mar 2021",
    grade: "Grade: 99.36%",
    description: "Foundation for engineering and computer science."
  }
];

export default function Education() {
  return (
    <div className="min-h-screen px-4 md:px-24 pt-32 pb-12 overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-end justify-between mb-16 border-b border-white/10 pb-8">
          <GlitchText text="EDUCATION" className="text-5xl md:text-7xl font-display font-bold text-white" />
          <span className="font-mono text-primary hidden md:block">04 // ACADEMIC_LOG</span>
        </div>

        <div className="space-y-16">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative p-8 border border-white/10 bg-white/5 backdrop-blur-sm rounded-2xl hover:border-primary/30 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4 mb-4">
                <h3 className="text-2xl font-display font-bold text-white group-hover:text-primary transition-colors">
                  {edu.institution}
                </h3>
                <span className="font-mono text-sm text-secondary/80 bg-secondary/10 px-3 py-1 rounded-full whitespace-nowrap">
                  {edu.period}
                </span>
              </div>

              <div className="text-xl text-primary font-mono mb-2">{edu.degree}</div>
              <div className="text-secondary font-mono text-sm mb-4">{edu.grade}</div>
              
              <p className="text-muted-foreground leading-relaxed">
                {edu.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
