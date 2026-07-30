import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, Code, Server, Layout, Wrench, Sparkles, CheckCircle2 } from "lucide-react";

export function SkillsSection() {
  const [activeTab, setActiveTab] = useState("all");

  const skillCategories = [
    {
      id: "ai",
      title: "AI & Machine Learning",
      icon: <Brain className="w-5 h-5 text-cyan-400" />,
      skills: [
        { name: "Agentic AI", level: 92, icon: "🤖" },
        { name: "Machine Learning", level: 90, icon: "📊" },
        { name: "Deep Learning", level: 85, icon: "🧠" },
        { name: "Computer Vision", level: 88, icon: "👁️" },
        { name: "NLP", level: 84, icon: "💬" },
        { name: "Generative AI", level: 90, icon: "✨" },
      ],
    },
    {
      id: "prog",
      title: "Programming Languages",
      icon: <Code className="w-5 h-5 text-purple-400" />,
      skills: [
        { name: "Python", level: 95, icon: "🐍" },
        { name: "Dart", level: 90, icon: "🎯" },
        { name: "Java", level: 82, icon: "☕" },
        { name: "SQL", level: 88, icon: "🛢️" },
      ],
    },
    {
      id: "backend",
      title: "Backend Development",
      icon: <Server className="w-5 h-5 text-pink-400" />,
      skills: [
        { name: "FastAPI", level: 92, icon: "⚡" },
        { name: "REST APIs", level: 94, icon: "🔌" },
        { name: "Firebase", level: 88, icon: "🔥" },
        { name: "Supabase", level: 84, icon: "⚡" },
      ],
    },
    {
      id: "frontend",
      title: "Frontend & Mobile",
      icon: <Layout className="w-5 h-5 text-emerald-400" />,
      skills: [
        { name: "Flutter", level: 92, icon: "📱" },
        { name: "React", level: 88, icon: "⚛️" },
        { name: "Next.js", level: 85, icon: "▲" },
        { name: "Tailwind CSS", level: 92, icon: "🎨" },
      ],
    },
    {
      id: "tools",
      title: "Tools & Ecosystem",
      icon: <Wrench className="w-5 h-5 text-amber-400" />,
      skills: [
        { name: "Git", level: 90, icon: "🌿" },
        { name: "GitHub", level: 92, icon: "🐙" },
        { name: "VS Code", level: 95, icon: "💻" },
        { name: "Android Studio", level: 85, icon: "🤖" },
        { name: "Vercel", level: 88, icon: "▲" },
        { name: "Streamlit", level: 90, icon: "🎈" },
      ],
    },
  ];

  const filteredCategories = activeTab === "all" 
    ? skillCategories 
    : skillCategories.filter((cat) => cat.id === activeTab);

  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center space-y-4 mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>TECHNICAL CAPABILITIES</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
          Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500">Expertise</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
          A comprehensive breakdown of artificial intelligence, software engineering, mobile development, and backend technology stack.
        </p>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 pt-6">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              activeTab === "all"
                ? "bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-[0_0_15px_rgba(0,240,255,0.4)]"
                : "bg-white/5 border border-white/10 text-gray-400 hover:text-white"
            }`}
          >
            All Skills
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-2 transition-all ${
                activeTab === cat.id
                  ? "bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-[0_0_15px_rgba(0,240,255,0.4)]"
                  : "bg-white/5 border border-white/10 text-gray-400 hover:text-white"
              }`}
            >
              {cat.icon}
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* Skills Matrix Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCategories.map((category) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl hover:border-cyan-500/30 transition-all shadow-xl space-y-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6 pb-3 border-b border-white/10">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-white font-display">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-gray-200 font-medium flex items-center gap-2">
                        <span>{skill.icon}</span>
                        {skill.name}
                      </span>
                      <span className="text-cyan-400 font-mono">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden border border-white/5 p-0.5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: idx * 0.1 }}
                        className="h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full shadow-[0_0_8px_rgba(0,240,255,0.6)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 flex items-center gap-2 text-[11px] font-mono text-gray-400">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>Production & Academic Tested</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
