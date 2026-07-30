import { motion, AnimatePresence } from "framer-motion";
import { X, Download, FileText, ExternalLink } from "lucide-react";

export function ResumeModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-4xl w-full h-[88vh] rounded-3xl bg-[#030712] border border-white/20 p-6 flex flex-col justify-between shadow-2xl overflow-hidden"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-display">
                  Kishan S Shetty - Resume
                </h3>
                <span className="text-xs font-mono text-cyan-400">
                  AI & Machine Learning Engineer
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="/Kishan_S_Shetty_Resume.pdf"
                download="Kishan_S_Shetty_Resume.pdf"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold text-xs flex items-center gap-2 shadow-[0_0_15px_rgba(0,240,255,0.4)]"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF</span>
              </a>

              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* PDF Viewer Frame */}
          <div className="flex-1 my-4 rounded-2xl bg-slate-900 border border-white/10 overflow-hidden relative">
            <iframe
              src="/Kishan_S_Shetty_Resume.pdf#toolbar=0"
              title="Kishan S Shetty Resume"
              className="w-full h-full border-none"
            />
          </div>

          {/* Footer Actions */}
          <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs font-mono text-gray-400">
            <span>Mandya, Karnataka, India • kishansshetty72@gmail.com</span>
            <a
              href="/Kishan_S_Shetty_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
            >
              <span>Open PDF in New Tab</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
