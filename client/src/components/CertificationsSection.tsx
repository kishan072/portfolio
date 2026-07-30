import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Sparkles, Eye, FileCheck, X, ExternalLink } from "lucide-react";

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<any>(null);

  const certificates = [
    {
      id: "ai-ml-cert",
      title: "Artificial Intelligence & Machine Learning Specialization",
      issuer: "DeepLearning.AI / Coursera",
      date: "2024",
      skills: ["Neural Networks", "Deep Learning", "TensorFlow", "Supervised Learning"],
      description: "Comprehensive mastery of neural network architectures, hyperparameter tuning, computer vision models, and natural language processing techniques.",
    },
    {
      id: "flutter-cert",
      title: "Professional Flutter & Dart Application Development",
      issuer: "Google / Flutter Academy",
      date: "2024",
      skills: ["Flutter", "Dart", "State Management", "REST API Integration"],
      description: "Advanced cross-platform mobile application development mastering Provider, Bloc state management, custom UI paint rendering, and native device feature access.",
    },
    {
      id: "python-cert",
      title: "Python Data Science & Algorithm Mastery",
      issuer: "Python Software Foundation / HackerRank",
      date: "2023",
      skills: ["NumPy", "Pandas", "Algorithms", "Data Structures"],
      description: "In-depth problem solving using Python data structures, vector mathematics, data analysis libraries, and algorithmic complexity optimization.",
    },
    {
      id: "cloud-cert",
      title: "Cloud Computing & Serverless Architecture",
      issuer: "Firebase & Supabase Cloud",
      date: "2024",
      skills: ["Firebase", "FastAPI Cloud Deployment", "Vercel", "REST APIs"],
      description: "Building production cloud services, serverless route handlers, continuous integration, and real-time database synchronizations.",
    },
    {
      id: "gen-ai-cert",
      title: "Generative AI & Agentic Systems Engineering",
      issuer: "Google Cloud AI / ADK",
      date: "2025",
      skills: ["Agentic AI", "Gemini 2.5", "LLM Fine-tuning", "Prompt Design"],
      description: "Designing multi-agent autonomous loops, context window optimization, tool call integration, and generative AI application deployment.",
    },
  ];

  return (
    <section id="certifications" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Heading */}
      <div className="text-center space-y-4 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>VERIFIED CREDENTIALS</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
          Certifications & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500">Qualifications</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
          Industry-recognized certifications in AI & ML, Flutter mobile engineering, Python data structures, and Generative AI.
        </p>
      </div>

      {/* Certificate Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {certificates.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ y: -6 }}
            className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-purple-500/40 transition-all duration-300 backdrop-blur-xl flex flex-col justify-between space-y-6 group shadow-2xl"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                  <Award className="w-6 h-6 text-purple-400" />
                </div>
                <span className="text-[11px] font-mono text-purple-300 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30">
                  {cert.date}
                </span>
              </div>

              <span className="text-xs font-mono text-cyan-400 block">
                {cert.issuer}
              </span>

              <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors font-display">
                {cert.title}
              </h3>

              <p className="text-xs text-gray-300 leading-relaxed line-clamp-3">
                {cert.description}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/5">
              <div className="flex flex-wrap gap-1.5">
                {cert.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-purple-300"
                  >
                    #{skill}
                  </span>
                ))}
              </div>

              <button
                onClick={() => setSelectedCert(cert)}
                className="w-full py-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/20 transition-colors flex items-center justify-center gap-2"
              >
                <Eye className="w-4 h-4" />
                <span>Preview Certificate</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* PDF / Certificate Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-xl w-full rounded-3xl bg-[#030712] border border-white/20 p-6 sm:p-8 space-y-6 shadow-2xl"
            >
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Certificate Mock Frame */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-900/30 via-slate-900 to-cyan-900/30 border-2 border-cyan-400/40 text-center space-y-4 shadow-inner relative overflow-hidden">
                <div className="w-12 h-12 mx-auto rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-300">
                  <FileCheck className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block">
                  VERIFIED CERTIFICATE OF ACHIEVEMENT
                </span>
                <h3 className="text-xl font-bold text-white font-display">
                  {selectedCert.title}
                </h3>
                <p className="text-xs text-purple-300 font-mono">
                  Issued by {selectedCert.issuer} • {selectedCert.date}
                </p>
                <div className="pt-2 border-t border-white/10 text-[11px] text-gray-300 italic">
                  Granted to Kishan S Shetty for demonstrating verified technical proficiency.
                </div>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed">
                {selectedCert.description}
              </p>

              <div className="flex justify-end pt-4 border-t border-white/10">
                <button
                  onClick={() => setSelectedCert(null)}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold text-xs shadow-[0_0_15px_rgba(0,240,255,0.4)]"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
