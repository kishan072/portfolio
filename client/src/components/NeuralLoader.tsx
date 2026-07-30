import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function NeuralLoader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const statusTexts = [
    "INITIALIZING NEURAL NETWORKS...",
    "SYNAPSING AGENTIC WORKFLOWS...",
    "OPTIMIZING HYPERPARAMETERS...",
    "LOADING KISHAN S SHETTY PORTFOLIO...",
  ];

  // Animated canvas neural network
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const nodes: { x: number; y: number; vx: number; vy: number; radius: number }[] = [];
    const nodeCount = Math.min(60, Math.floor(window.innerWidth / 20));

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        radius: Math.random() * 2 + 1,
      });
    }

    let animId: number;
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(0, 240, 255, ${0.4 * (1 - dist / 140)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Draw and update nodes
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#00F0FF";
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#00F0FF";
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, []);

  // Progress simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 600);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 8) + 4;
        return Math.min(next, 100);
      });
    }, 100);

    return () => clearInterval(timer);
  }, [onComplete]);

  // Rotate status text
  useEffect(() => {
    const textTimer = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % statusTexts.length);
    }, 600);
    return () => clearInterval(textTimer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
      className="fixed inset-0 z-[99999] bg-[#030712] flex flex-col items-center justify-center overflow-hidden"
    >
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-40" />

      {/* Cyberpunk Glow Orbs */}
      <div className="absolute w-[500px] h-[500px] bg-gradient-to-tr from-cyan-500/20 to-purple-600/20 rounded-full filter blur-[100px] animate-pulse-slow" />

      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-md w-full">
        {/* Animated Emblem Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative w-24 h-24 mb-8 flex items-center justify-center"
        >
          <div className="absolute inset-0 rounded-2xl border-2 border-cyan-400/30 animate-spin" style={{ animationDuration: '8s' }} />
          <div className="absolute inset-2 rounded-xl border border-purple-500/40 animate-pulse" />
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-500/20 via-purple-500/20 to-pink-500/20 backdrop-blur-md border border-white/20 flex items-center justify-center shadow-[0_0_30px_rgba(0,240,255,0.4)]">
            <span className="font-display font-extrabold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              KS
            </span>
          </div>
        </motion.div>

        {/* Name Reveal */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-display text-2xl md:text-3xl font-bold tracking-wider text-white mb-2"
        >
          KISHAN S SHETTY
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 0.3 }}
          className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-8"
        >
          AI & ML Engineer • Agentic AI Developer
        </motion.p>

        {/* Progress Bar Container */}
        <div className="w-full bg-white/5 border border-white/10 rounded-full h-2 p-0.5 mb-4 relative overflow-hidden backdrop-blur-md">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full shadow-[0_0_15px_rgba(0,240,255,0.8)]"
            style={{ width: `${progress}%` }}
            transition={{ ease: "easeOut" }}
          />
        </div>

        {/* Progress Stats */}
        <div className="w-full flex justify-between items-center text-xs font-mono text-gray-400">
          <AnimatePresence mode="wait">
            <motion.span
              key={textIndex}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-gray-400 truncate max-w-[240px]"
            >
              {statusTexts[textIndex]}
            </motion.span>
          </AnimatePresence>
          <span className="text-cyan-400 font-bold">{progress}%</span>
        </div>
      </div>
    </motion.div>
  );
}
