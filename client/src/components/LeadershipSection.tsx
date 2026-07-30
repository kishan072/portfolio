import { motion } from "framer-motion";
import { Users, Award, Sparkles, Trophy, Calendar, Star } from "lucide-react";

export function LeadershipSection() {
  const activities = [
    {
      title: "Technical Coordinator – InnovateX",
      category: "Student Leadership",
      description: "Spearheading overall technical event planning, managing coding competitions, guiding junior student developers, and establishing hackathon judging criteria.",
      impact: "Organized technical events engaging 500+ participants across departments.",
      icon: <Trophy className="w-6 h-6 text-yellow-400" />,
    },
    {
      title: "VisionX Event Management",
      category: "Event Planning & Operations",
      description: "Directed logistics, schedule orchestration, and stage technology setup for VisionX flagship tech fest.",
      impact: "Delivered flawless event execution for keynotes, tech talks, and project expos.",
      icon: <Star className="w-6 h-6 text-cyan-400" />,
    },
    {
      title: "Department Activities Coordinator",
      category: "Community Building",
      description: "Organizing weekly technical workshops, peer learning circles, and guest lectures in Computer Science Engineering (AI & ML).",
      impact: "Elevated student coding participation and project submissions.",
      icon: <Users className="w-6 h-6 text-purple-400" />,
    },
    {
      title: "Innovation & Tech Mentorship",
      category: "Student Empowerment",
      description: "Mentoring junior engineering students in Flutter mobile app development, Python fundamentals, and git version control.",
      impact: "Guided 10+ student teams to complete their first full-stack projects.",
      icon: <Award className="w-6 h-6 text-emerald-400" />,
    },
  ];

  return (
    <section id="leadership" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center space-y-4 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>IMPACT & COMMUNITY</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
          Leadership & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500">Activities</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
          Driving technical excellence, leading student communities, and organizing flagship engineering events at MIT Mysore.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {activities.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ y: -6 }}
            className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-cyan-500/40 transition-all duration-300 backdrop-blur-xl space-y-6 shadow-2xl flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                  {item.icon}
                </div>
                <span className="text-[11px] font-mono text-cyan-400 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30">
                  {item.category}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white font-display">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-xs text-cyan-300 font-mono flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>{item.impact}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
