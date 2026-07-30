import { motion } from "framer-motion";
import { GraduationCap, Sparkles, Code2, Users, BookOpen, BrainCircuit, ShieldCheck, MapPin } from "lucide-react";

export function AboutSection() {
  const highlights = [
    {
      icon: <GraduationCap className="w-6 h-6 text-cyan-400" />,
      title: "MIT Mysore CS (AI & ML)",
      description: "Pursuing B.E. in Computer Science Engineering (AI & ML) with strong foundation in core algorithms, neural networks, and software engineering.",
    },
    {
      icon: <Users className="w-6 h-6 text-purple-400" />,
      title: "Technical Coordinator – InnovateX",
      description: "Leading technical event planning, student engagement, innovation hackathons, and community building initiatives.",
    },
    {
      icon: <BrainCircuit className="w-6 h-6 text-pink-400" />,
      title: "Agentic AI & ML Enthusiast",
      description: "Designing multi-agent workflows, LLM orchestration using Google ADK & Gemini 2.5 Flash, and computer vision systems.",
    },
    {
      icon: <Code2 className="w-6 h-6 text-emerald-400" />,
      title: "Flutter & Backend Developer",
      description: "Developing cross-platform mobile applications with Flutter/Dart alongside scalable REST APIs powered by FastAPI and Firebase.",
    },
  ];

  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Heading */}
      <div className="text-center space-y-4 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>PASSION & PURPOSE</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
          About <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500">Kishan S Shetty</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
          A forward-thinking AI & Machine Learning student engineer building intelligent software systems that bridge academic rigor and real-world application.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column - Storytelling Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="p-8 rounded-3xl bg-[#0b0f19] border border-white/10 space-y-6 shadow-2xl relative overflow-hidden">
            <div className="flex items-center gap-4 pb-4 border-b border-white/10">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border border-cyan-400/40 shrink-0">
                <img
                  src="/kishan_shetty.jpg"
                  alt="Kishan S Shetty"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white font-display">
                  Kishan S Shetty
                </h3>
                <span className="text-xs font-mono text-cyan-400 block">
                  AI & ML Engineer • MIT Mysore
                </span>
              </div>
            </div>

            <h4 className="text-lg font-bold text-white font-display flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-cyan-400" />
              Engineering The Future of Intelligence
            </h4>

            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              AI & Machine Learning Engineer passionate about building intelligent systems, Agentic AI applications, scalable backend solutions, and modern mobile apps. Currently pursuing Computer Science (AI & ML) at MIT Mysore and actively exploring the future of AI-driven software development.
            </p>

            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              As **Technical Coordinator at InnovateX**, I lead technical events, hackathons, and innovation workshops, fostering a vibrant engineering community. My technical spectrum spans from training computer vision models with TensorFlow to building production-grade mobile apps using Flutter and backend API services using FastAPI.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-xs font-mono">
              <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                <span className="text-gray-400 block mb-1">LOCATION</span>
                <span className="text-cyan-300 font-semibold flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-cyan-400" /> Mysore, India
                </span>
              </div>
              <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                <span className="text-gray-400 block mb-1">INSTITUTION</span>
                <span className="text-purple-300 font-semibold flex items-center gap-1">
                  <GraduationCap className="w-3 h-3 text-purple-400" /> MIT Mysore
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column - Highlight Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {highlights.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5, scale: 1.02 }}
              className="p-6 rounded-2xl bg-[#0b0f19] border border-white/10 hover:border-cyan-500/40 transition-all duration-200 group shadow-lg"
            >
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 w-fit mb-4 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h4 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                {item.title}
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
