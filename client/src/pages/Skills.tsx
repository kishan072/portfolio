import { motion } from "framer-motion";
import { GlitchText } from "@/components/GlitchText";
import { Canvas } from "@react-three/fiber";
import { Float, Text, OrbitControls } from "@react-three/drei";
import { Suspense } from "react";

const skills = [
  { name: "React", color: "#61dafb" },
  { name: "Three.js", color: "#ffffff" },
  { name: "TypeScript", color: "#3178c6" },
  { name: "Node.js", color: "#339933" },
  { name: "WebGL", color: "#ff1ead" },
  { name: "CSS3", color: "#264de4" },
  { name: "PostgreSQL", color: "#336791" },
  { name: "Next.js", color: "#ffffff" },
];

function FloatingSkills() {
  return (
    <group>
      {skills.map((skill, i) => (
        <Float key={i} speed={2} rotationIntensity={1.5} floatIntensity={2} position={[
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 6,
          (Math.random() - 0.5) * 4
        ]}>
          <Text
            fontSize={0.8}
            font="/fonts/SpaceGrotesk-Bold.ttf" // Fallback to system font if unavailable in drei
            color={skill.color}
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.02}
            outlineColor="#000000"
          >
            {skill.name}
          </Text>
        </Float>
      ))}
    </group>
  );
}

export default function Skills() {
  return (
    <div className="h-screen w-full relative pt-20 px-4 flex flex-col items-center">
      <div className="z-10 text-center mb-8">
        <GlitchText text="TECH_STACK" className="text-5xl md:text-7xl font-display font-bold text-white" />
        <p className="text-muted-foreground font-mono mt-4">Drag to explore the universe</p>
      </div>

      <div className="absolute inset-0 top-20 z-0">
        <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <Suspense fallback={null}>
            <FloatingSkills />
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
          </Suspense>
        </Canvas>
      </div>

      <div className="absolute bottom-12 left-0 right-0 z-10 px-4 md:px-24 pointer-events-none">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
           {skills.map((skill) => (
             <div key={skill.name} className="flex items-center gap-2 bg-black/40 backdrop-blur-sm p-3 rounded border border-white/5 pointer-events-auto hover:border-primary/50 transition-colors">
               <div className="w-2 h-2 rounded-full" style={{ backgroundColor: skill.color }} />
               <span className="text-white font-mono text-sm">{skill.name}</span>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}
