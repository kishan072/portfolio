import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Trophy, Rocket, Code2, Users, Bot, Sparkles } from "lucide-react";

function Counter({ end, duration = 2 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const increment = end / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}</span>;
}

export function AchievementsSection() {
  const stats = [
    {
      label: "Hackathons & Events",
      value: 12,
      suffix: "+",
      icon: <Trophy className="w-6 h-6 text-yellow-400" />,
      description: "Inter-college technical hackathons & competitions",
    },
    {
      label: "Projects Developed",
      value: 15,
      suffix: "+",
      icon: <Code2 className="w-6 h-6 text-cyan-400" />,
      description: "AI, Flutter, Web & IoT production builds",
    },
    {
      label: "AI Agents Deployed",
      value: 8,
      suffix: "+",
      icon: <Bot className="w-6 h-6 text-pink-400" />,
      description: "Autonomous multi-agent & LLM applications",
    },
    {
      label: "Students Mentored",
      value: 200,
      suffix: "+",
      icon: <Users className="w-6 h-6 text-purple-400" />,
      description: "Engineering peers guided in tech workshops",
    },
  ];

  return (
    <section id="achievements" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-white/[0.04] via-white/[0.02] to-white/[0.04] border border-white/10 backdrop-blur-2xl shadow-2xl space-y-12">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>NUMERICAL METRICS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Key <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">Achievements</span> & Metrics
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="text-center space-y-3 p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 mx-auto rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                {stat.icon}
              </div>

              <div className="text-4xl sm:text-5xl font-extrabold text-white font-display">
                <Counter end={stat.value} />
                <span className="text-cyan-400">{stat.suffix}</span>
              </div>

              <div className="text-sm font-bold text-gray-200">
                {stat.label}
              </div>

              <p className="text-xs text-gray-400">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
