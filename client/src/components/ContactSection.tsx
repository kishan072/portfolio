import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Github, Linkedin, Send, Sparkles, CheckCircle2, MapPin, Globe } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertMessageSchema, type InsertMessage } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

function NetworkGlobeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 400;
    canvas.height = 400;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 140;

    const points: { x: number; y: number; z: number; baseAngle: number }[] = [];
    const count = 70;

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      points.push({
        x: radius * Math.cos(theta) * Math.sin(phi),
        y: radius * Math.sin(theta) * Math.sin(phi),
        z: radius * Math.cos(phi),
        baseAngle: theta,
      });
    }

    let angleY = 0;
    let animId: number;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      angleY += 0.008;

      const projected: { x: number; y: number; scale: number }[] = [];

      points.forEach((pt) => {
        // Rotate around Y
        const cos = Math.cos(angleY);
        const sin = Math.sin(angleY);

        const rx = pt.x * cos - pt.z * sin;
        const rz = pt.x * sin + pt.z * cos;

        const scale = 250 / (250 + rz);
        const px = centerX + rx * scale;
        const py = centerY + pt.y * scale;

        projected.push({ x: px, y: py, scale });
      });

      // Connections
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].x - projected[j].x;
          const dy = projected[i].y - projected[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 55) {
            ctx.beginPath();
            ctx.moveTo(projected[i].x, projected[i].y);
            ctx.lineTo(projected[j].x, projected[j].y);
            ctx.strokeStyle = `rgba(0, 240, 255, ${0.25 * (1 - dist / 55)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      // Draw points
      projected.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1, 2 * p.scale), 0, Math.PI * 2);
        ctx.fillStyle = p.scale > 1 ? "#00F0FF" : "#FF007F";
        ctx.shadowBlur = 8;
        ctx.shadowColor = "#00F0FF";
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, []);

  return <canvas ref={canvasRef} className="w-full max-w-[360px] aspect-square mx-auto pointer-events-none" />;
}

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InsertMessage>({
    resolver: zodResolver(insertMessageSchema),
  });

  const onSubmit = async (data: InsertMessage) => {
    setIsSubmitting(true);
    setErrorMessage("");
    try {
      await apiRequest("POST", "/api/contact", data);
      setIsSuccess(true);
      reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Heading */}
      <div className="text-center space-y-4 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>START A CONVERSATION</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
          Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500">Touch</span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
          Interested in AI collaboration, research partnerships, internship opportunities, or building innovative projects together?
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Contact Info & Globe (Col 5) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 space-y-8"
        >
          <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl space-y-6 shadow-2xl relative overflow-hidden">
            <h3 className="text-2xl font-bold text-white font-display">
              Let's Connect & Innovate
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              I am always eager to discuss AI engineering, multi-agent systems, mobile applications, research ideas, or industry opportunities.
            </p>

            <div className="space-y-4 pt-4 border-t border-white/10 text-sm">
              <a
                href="mailto:kishan.s.shetty072@gmail.com"
                className="flex items-center gap-3 text-gray-300 hover:text-cyan-400 transition-colors group p-3 rounded-xl hover:bg-white/5"
              >
                <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-400 block">EMAIL</span>
                  <span className="font-semibold text-xs sm:text-sm">kishan.s.shetty072@gmail.com</span>
                </div>
              </a>

              <a
                href="https://github.com/kishan072"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-300 hover:text-purple-400 transition-colors group p-3 rounded-xl hover:bg-white/5"
              >
                <div className="p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-400">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-400 block">GITHUB</span>
                  <span className="font-semibold text-xs sm:text-sm">github.com/kishan072</span>
                </div>
              </a>

              <a
                href="https://linkedin.com/in/kishan-s-shetty-7013112b7"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-300 hover:text-pink-400 transition-colors group p-3 rounded-xl hover:bg-white/5"
              >
                <div className="p-2.5 rounded-lg bg-pink-500/10 border border-pink-500/30 text-pink-400">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-400 block">LINKEDIN</span>
                  <span className="font-semibold text-xs sm:text-sm">linkedin.com/in/kishan-s-shetty-7013112b7</span>
                </div>
              </a>

              <div className="flex items-center gap-3 text-gray-300 p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-400 block">LOCATION</span>
                  <span className="font-semibold text-xs sm:text-sm">Mysore, Karnataka, India (MIT Mysore)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Network Globe Visual */}
          <div className="relative flex justify-center">
            <NetworkGlobeCanvas />
          </div>
        </motion.div>

        {/* Right Contact Form (Col 7) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-7"
        >
          <div className="p-8 sm:p-10 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-2xl shadow-2xl space-y-6">
            <h3 className="text-2xl font-bold text-white font-display">
              Send a Direct Message
            </h3>

            <AnimatePresence>
              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-2"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>Your message has been sent successfully! Kishan will respond shortly.</span>
                </motion.div>
              )}

              {errorMessage && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-4 rounded-xl bg-red-500/20 border border-red-500/40 text-red-300 text-xs font-semibold"
                >
                  {errorMessage}
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-gray-300 uppercase tracking-wider block">
                    Your Name *
                  </label>
                  <input
                    {...register("name")}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                  {errors.name && (
                    <span className="text-[11px] text-pink-400 font-mono block">
                      {errors.name.message}
                    </span>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-gray-300 uppercase tracking-wider block">
                    Your Email *
                  </label>
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-cyan-400 transition-colors"
                  />
                  {errors.email && (
                    <span className="text-[11px] text-pink-400 font-mono block">
                      {errors.email.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-gray-300 uppercase tracking-wider block">
                  Subject / Topic
                </label>
                <input
                  placeholder="AI Project Collaboration / Opportunity"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-gray-300 uppercase tracking-wider block">
                  Message *
                </label>
                <textarea
                  {...register("message")}
                  rows={5}
                  placeholder="Write your message details..."
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                />
                {errors.message && (
                  <span className="text-[11px] text-pink-400 font-mono block">
                    {errors.message.message}
                  </span>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 text-white font-semibold text-sm shadow-[0_0_30px_rgba(0,240,255,0.4)] hover:shadow-[0_0_45px_rgba(0,240,255,0.6)] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Transmitting Message...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
