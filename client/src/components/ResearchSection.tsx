import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Sparkles, FileText, ArrowRight, X, ExternalLink, Award } from "lucide-react";

export function ResearchSection() {
  const [selectedResearch, setSelectedResearch] = useState<any>(null);

  const researchPapers = [
    {
      id: "waste-segregation-research",
      title: "Automated Waste Sorting via Deep Convolutional Neural Networks",
      domain: "Computer Vision & Sustainable AI",
      status: "Research Showcase",
      abstract: "Investigation into low-latency multi-class waste classification using lightweight CNN architectures optimized for edge deployment. Achieved accurate segregation performance across recyclable, organic, and electronic waste streams.",
      methodology: "Leveraging TensorFlow and OpenCV with transfer learning on MobileNetV2 and custom CNN layers to minimize inferencing latency on constrained edge devices.",
      impact: "Reduces manual sorting hazards and provides automated data telemetry for municipal smart waste management initiatives.",
      tags: ["TensorFlow", "Computer Vision", "Edge AI", "CNN"],
    },
    {
      id: "wildlife-chatbot-research",
      title: "Multilingual Low-Resource NLP for Wildlife Safety & Conservation",
      domain: "Natural Language Processing & Regional AI",
      status: "Research Showcase",
      abstract: "Exploration of zero-shot and few-shot multilingual adaptation using Gemini 2.5 Flash for regional languages (Kannada, Hindi, Tulu) in human-wildlife conflict zones.",
      methodology: "Prompt engineering optimization with audio output synthesis (gTTS) to deliver accessible voice responses to non-English speaking agrarian populations.",
      impact: "Provides immediate safety protocol access to vulnerable rural communities bordering wildlife sanctuaries.",
      tags: ["Gemini 2.5 Flash", "Multilingual NLP", "Speech Synthesis", "Streamlit"],
    },
    {
      id: "future-publications",
      title: "Agentic AI Negotiation Frameworks in Multi-Party Event Coordination",
      domain: "Agentic Systems & Distributed AI",
      status: "Future Publication Roadmap",
      abstract: "Proposal for decentralized agentic consensus protocols using Google ADK to dynamically solve calendar scheduling constraints without exposing private calendar telemetry.",
      methodology: "Autonomous multi-agent negotiation loops with privacy-preserving preference scoring algorithms.",
      impact: "Establishes a foundation for autonomous agent-to-agent transactional workflows.",
      tags: ["Agentic AI", "Google ADK", "Privacy AI", "Python"],
    },
  ];

  return (
    <section id="research" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Heading */}
      <div className="text-center space-y-4 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-300 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>ACADEMIC DISCOVERY</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
          Research & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500">Publications</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
          Investigating deep learning architectures, computer vision systems, and multilingual NLP models for real-world impact.
        </p>
      </div>

      {/* Research Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {researchPapers.map((paper, idx) => (
          <motion.div
            key={paper.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-pink-500/40 transition-all duration-300 backdrop-blur-xl flex flex-col justify-between space-y-6 group shadow-2xl"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-6 h-6 text-pink-400" />
                </div>
                <span className="text-[10px] font-mono text-pink-300 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30">
                  {paper.status}
                </span>
              </div>

              <span className="text-xs font-mono text-cyan-400 block">
                {paper.domain}
              </span>

              <h3 className="text-xl font-bold text-white group-hover:text-pink-300 transition-colors font-display">
                {paper.title}
              </h3>

              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed line-clamp-3">
                {paper.abstract}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/5">
              <div className="flex flex-wrap gap-1.5">
                {paper.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-pink-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <button
                onClick={() => setSelectedResearch(paper)}
                className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white transition-colors flex items-center justify-center gap-2 group/btn"
              >
                <span>Read Full Abstract</span>
                <ArrowRight className="w-3.5 h-3.5 text-pink-400 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Abstract Reader Modal */}
      <AnimatePresence>
        {selectedResearch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedResearch(null)}
            className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full rounded-3xl bg-[#030712] border border-white/20 p-6 sm:p-8 space-y-6 shadow-2xl"
            >
              <button
                onClick={() => setSelectedResearch(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-2">
                <span className="text-xs font-mono text-pink-400 uppercase tracking-widest">
                  {selectedResearch.domain}
                </span>
                <h3 className="text-2xl font-bold text-white font-display">
                  {selectedResearch.title}
                </h3>
              </div>

              <div className="space-y-4 bg-white/5 p-4 rounded-2xl border border-white/5 text-xs sm:text-sm text-gray-300">
                <div>
                  <span className="font-mono text-cyan-400 font-bold block mb-1">ABSTRACT:</span>
                  <p className="leading-relaxed">{selectedResearch.abstract}</p>
                </div>

                <div>
                  <span className="font-mono text-purple-400 font-bold block mb-1">METHODOLOGY:</span>
                  <p className="leading-relaxed">{selectedResearch.methodology}</p>
                </div>

                <div>
                  <span className="font-mono text-emerald-400 font-bold block mb-1">REAL-WORLD IMPACT:</span>
                  <p className="leading-relaxed">{selectedResearch.impact}</p>
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-white/10">
                <button
                  onClick={() => setSelectedResearch(null)}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold text-xs shadow-[0_0_15px_rgba(255,0,127,0.4)]"
                >
                  Close Abstract
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
