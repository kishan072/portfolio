import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle2, Sparkles, Building2 } from "lucide-react";

export function ExperienceSection() {
  const experiences = [
    {
      role: "Technical Coordinator",
      company: "InnovateX",
      period: "2023 – Present",
      location: "MIT Mysore, India",
      type: "Student Leadership",
      description: "Leading technical operations, organizing inter-college hackathons, managing student engineering communities, and executing innovation initiatives.",
      points: [
        "Architected technical event workflows and managed competitive hackathon platforms.",
        "Spearheaded student developer engagement, workshops, and hands-on coding bootcamps.",
        "Coordinated cross-functional teams to drive innovation projects and tech expos.",
        "Fostered collaborative engineering culture across AI, Web, and App development domains.",
      ],
      skills: ["Event Management", "Leadership", "Community Building", "Hackathon Organization"],
      gradient: "from-cyan-500 to-purple-600",
    },
    {
      role: "Flutter Developer Intern",
      company: "RunShaw Technologies Pvt Ltd",
      period: "Internship",
      location: "Remote / On-site",
      type: "Software Engineering Intern",
      description: "Contributed to building cross-platform mobile applications, responsive UI components, state management architectures, and REST API integrations.",
      points: [
        "Engineered production-grade mobile interfaces in Flutter & Dart for iOS and Android.",
        "Integrated REST APIs and Firebase backend services with strict type safety and error handling.",
        "Implemented state management patterns for smooth data flow and reactive UI updates.",
        "Optimized app performance, reducing render latency and enhancing user navigation.",
      ],
      skills: ["Flutter", "Dart", "REST APIs", "State Management", "Mobile UI/UX"],
      gradient: "from-purple-500 to-pink-600",
    },
  ];

  return (
    <section id="experience" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center space-y-4 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>CAREER & LEADERSHIP</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
          Work & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500">Leadership Experience</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
          Proven track record in software engineering internships, technical leadership, event coordination, and community building.
        </p>
      </div>

      {/* Timeline Container */}
      <div className="relative max-w-4xl mx-auto">
        {/* Central Vertical Glow Line */}
        <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-purple-500 to-pink-500 transform -translate-x-1/2 opacity-30 hidden sm:block" />

        <div className="space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className={`relative flex flex-col sm:flex-row items-center ${
                idx % 2 === 0 ? "sm:flex-row-reverse" : ""
              }`}
            >
              {/* Timeline Node Icon (Center Desktop) */}
              <div className="absolute left-4 sm:left-1/2 transform -translate-x-1/2 w-10 h-10 rounded-full bg-[#030712] border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.6)] z-10 mb-4 sm:mb-0">
                <Briefcase className="w-4 h-4 text-cyan-400" />
              </div>

              {/* Card Container */}
              <div className="w-full sm:w-[calc(50%-2rem)] p-6 sm:p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl hover:border-cyan-500/40 transition-all duration-300 shadow-2xl space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
                  <div>
                    <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block">
                      {exp.type}
                    </span>
                    <h3 className="text-xl font-bold text-white font-display">
                      {exp.role}
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-300 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    {exp.period}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm text-purple-300 font-semibold">
                  <Building2 className="w-4 h-4 text-purple-400" />
                  <span>{exp.company}</span>
                  <span className="text-gray-500">•</span>
                  <span className="text-gray-400 text-xs flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {exp.location}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  {exp.description}
                </p>

                <div className="space-y-2 pt-2">
                  {exp.points.map((pt, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-2.5 text-xs text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                  {exp.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-mono text-cyan-300"
                    >
                      #{skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
