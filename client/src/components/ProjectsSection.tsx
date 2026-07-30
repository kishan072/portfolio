import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Sparkles, Bot, HeartPulse, Trash2, Smartphone, Users, Globe, X, ArrowUpRight, Clock } from "lucide-react";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  longDescription: string;
  tech: string[];
  github?: string;
  demo?: string;
  isComingSoon?: boolean;
  icon: React.ReactNode;
  gradient: string;
  highlights: string[];
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: "people-meet-agent",
      title: "PeopleMeetAgent",
      subtitle: "Agentic AI Event Discovery Platform",
      category: "Agentic AI & Web",
      description: "An autonomous agentic AI platform that discovers, matches, and coordinates events based on participant preferences and real-time schedule alignment.",
      longDescription: "PeopleMeetAgent leverages Agentic AI framework with Google ADK, FastAPI, and Python to autonomously analyze user profiles, search suitable event venues, orchestrate notifications, and handle schedule negotiation between attendees without manual intervention.",
      tech: ["Agentic AI", "Google ADK", "Python", "FastAPI"],
      github: "https://github.com/kishan072",
      isComingSoon: true,
      icon: <Bot className="w-6 h-6 text-cyan-400" />,
      gradient: "from-cyan-500 via-blue-600 to-purple-600",
      highlights: [
        "Multi-Agent orchestration using Google Agent Development Kit (ADK)",
        "FastAPI high-speed backend asynchronous route handlers",
        "Autonomous event recommendation & automated invitations",
      ],
    },
    {
      id: "wildlife-chatbot",
      title: "Wildlife Multilingual Chatbot",
      subtitle: "AI Wildlife Awareness & Conservation Assistant",
      category: "Generative AI",
      description: "Multilingual AI Assistant delivering instant wildlife awareness and safety guidance across English, Kannada, Hindi, and Tulu.",
      longDescription: "Integrated with Gemini 2.5 Flash and Streamlit, this chatbot provides real-time voice and text responses to rural and regional communities in native languages including Kannada, Hindi, and Tulu (using Google Text-to-Speech gTTS integration).",
      tech: ["Gemini 2.5 Flash", "Streamlit", "gTTS", "Python"],
      github: "https://github.com/kishan072",
      isComingSoon: true,
      icon: <Globe className="w-6 h-6 text-emerald-400" />,
      gradient: "from-emerald-500 via-teal-600 to-cyan-600",
      highlights: [
        "Native support for 4 regional languages: English, Kannada, Hindi, and Tulu",
        "Sub-second response generation via Gemini 2.5 Flash",
        "Text-to-speech audio playback for accessible field deployment",
      ],
    },
    {
      id: "drs-system",
      title: "Department Request System (DRS)",
      subtitle: "Multi-Role Workflow Management Platform",
      category: "Mobile App",
      description: "Centralized department request approval and asset workflow management system built for educational institutions.",
      longDescription: "DRS streamlines multi-tiered request submissions between students, faculty, and department heads. Built using Flutter with Firebase real-time data sync and local offline state persistence using Shared Preferences.",
      tech: ["Flutter", "Firebase", "Shared Preferences", "Dart"],
      github: "https://github.com/kishan072",
      isComingSoon: true,
      icon: <Users className="w-6 h-6 text-purple-400" />,
      gradient: "from-purple-500 via-pink-600 to-red-600",
      highlights: [
        "Role-based authentication (Student, Faculty, HOD)",
        "Real-time request status updates & push notifications",
        "Offline caching & local persistence with Shared Preferences",
      ],
    },
    {
      id: "expense-tracker",
      title: "Expense Tracker App",
      subtitle: "Personal Finance & Budgeting Companion",
      category: "Mobile App",
      description: "Feature-rich mobile expense tracking app with intuitive category analytics, visual spending charts, and budget limits.",
      longDescription: "Designed with modern Flutter UI/UX components, this application helps users track daily income and expenditure, categorize purchases, set financial goals, and view interactive breakdown charts.",
      tech: ["Flutter", "Dart", "UI/UX", "Charts"],
      github: "https://github.com/kishan072",
      isComingSoon: true,
      icon: <Smartphone className="w-6 h-6 text-pink-400" />,
      gradient: "from-pink-500 via-rose-600 to-orange-600",
      highlights: [
        "Interactive visual category breakdown graphs",
        "Instant transaction logging & monthly budget alerts",
        "Smooth Framer Motion inspired Flutter animations",
      ],
    },
    {
      id: "heart-rate-monitor",
      title: "Heart Rate Monitoring System",
      subtitle: "IoT Real-Time Health & Pulse Telemetry",
      category: "IoT & Embedded",
      description: "IoT health monitoring hardware-software setup tracking cardiac pulse rates in real time with remote alert telemetry.",
      longDescription: "Combines Arduino microcontroller, ESP-01 Wi-Fi module, and optical Pulse Sensor to capture real-time heart rate signals, calculate BPM, and transmit wireless telemetry updates to cloud dashboards for remote patient monitoring.",
      tech: ["Arduino", "ESP-01", "Pulse Sensor", "IoT"],
      github: "https://github.com/kishan072",
      isComingSoon: true,
      icon: <HeartPulse className="w-6 h-6 text-red-400" />,
      gradient: "from-red-500 via-orange-600 to-amber-600",
      highlights: [
        "Real-time BPM pulse sampling and threshold filtering",
        "Wireless telemetry via ESP-01 Wi-Fi module",
        "Automated emergency threshold alert triggers",
      ],
    },
    {
      id: "waste-segregation",
      title: "Smart Waste Segregation System",
      subtitle: "AI Computer Vision Classification",
      category: "AI & Computer Vision",
      description: "Automated waste sorting system utilizing deep learning computer vision models to classify waste into recyclable categories.",
      longDescription: "Powered by TensorFlow and OpenCV, this system analyzes video feeds from cameras at disposal points to classify waste into biodegradable, non-biodegradable, and recyclable categories in real time.",
      tech: ["TensorFlow", "Computer Vision", "OpenCV", "Python"],
      github: "https://github.com/kishan072",
      isComingSoon: true,
      icon: <Trash2 className="w-6 h-6 text-teal-400" />,
      gradient: "from-teal-500 via-emerald-600 to-green-600",
      highlights: [
        "Convolutional Neural Network (CNN) image classification",
        "Real-time object detection and confidence scoring",
        "Automated sorting mechanism integration capabilities",
      ],
    },
  ];

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Heading */}
      <div className="text-center space-y-4 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>FEATURED INNOVATIONS</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
          Projects & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500">AI Applications</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
          A showcase of agentic AI systems, multilingual chatbots, mobile platforms, and IoT engineering solutions built by Kishan S Shetty.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ y: -6 }}
            className="group relative rounded-3xl bg-[#0b0f19] border border-white/10 hover:border-cyan-500/40 transition-all duration-200 flex flex-col justify-between overflow-hidden shadow-2xl"
          >
            {/* Header Banner */}
            <div className={`h-2 w-full bg-gradient-to-r ${project.gradient}`} />

            <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                    {project.icon}
                  </div>
                  <span className="text-[11px] font-mono text-cyan-400 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                    {project.category}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors font-display">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-gray-400 mt-1">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed line-clamp-3">
                  {project.description}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/5">
                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-cyan-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 group/btn"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>

                  <div className="flex items-center gap-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
                        title="GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 transition-colors"
                        title="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    ) : (
                      <span className="px-2.5 py-1 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[10px] font-mono flex items-center gap-1">
                        <Clock className="w-3 h-3 text-purple-400" />
                        Demo Coming Soon
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-3xl bg-[#030712] border border-white/20 p-6 sm:p-8 space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                  {selectedProject.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white font-display">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs font-mono text-cyan-400">
                    {selectedProject.subtitle}
                  </p>
                </div>
              </div>

              <p className="text-sm text-gray-300 leading-relaxed">
                {selectedProject.longDescription}
              </p>

              <div className="space-y-3">
                <h4 className="text-xs font-mono text-gray-400 uppercase tracking-widest">
                  Key Technical Highlights:
                </h4>
                <div className="space-y-2">
                  {selectedProject.highlights.map((h, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2 text-xs text-gray-200">
                      <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-mono text-gray-400 uppercase tracking-widest">
                  Technologies Used:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono text-cyan-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-6 border-t border-white/10">
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold text-xs transition-colors flex items-center gap-2"
                  >
                    <Github className="w-4 h-4" />
                    View GitHub Repository
                  </a>
                )}
                {selectedProject.demo ? (
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold text-xs shadow-[0_0_15px_rgba(0,240,255,0.4)] flex items-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Launch Live Demo
                  </a>
                ) : (
                  <span className="px-4 py-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300 font-mono text-xs flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-purple-400" />
                    Demo Coming Soon
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
