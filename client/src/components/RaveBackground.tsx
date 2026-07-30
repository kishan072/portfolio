import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Particles({ isMobile }: { isMobile: boolean }) {
  const count = isMobile ? 50 : 120;
  const mesh = useRef<THREE.InstancedMesh>(null!);
  const dummy = useRef(new THREE.Object3D());

  const particles = useRef(
    Array.from({ length: count }, () => ({
      position: [
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 10,
      ],
      rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0],
      speed: 0.002 + Math.random() * 0.005,
      factor: 0.2 + Math.random() * 0.8,
    }))
  );

  const colors = [
    "#00F0FF", // Electric Blue
    "#8A2BE2", // Neon Purple
    "#00FFFF", // Cyan
    "#00FF88", // Emerald Green
    "#FF007F", // Magenta
  ];

  useEffect(() => {
    if (!mesh.current) return;
    const colorObj = new THREE.Color();
    particles.current.forEach((particle, i) => {
      colorObj.set(colors[i % colors.length]);
      mesh.current.setColorAt(i, colorObj);
    });
    mesh.current.instanceColor!.needsUpdate = true;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    particles.current.forEach((particle, i) => {
      const { speed, factor } = particle;
      particle.position[1] += Math.sin(t * speed + factor) * 0.01;
      particle.position[0] += Math.cos(t * speed + factor) * 0.008;

      dummy.current.position.set(
        particle.position[0],
        particle.position[1],
        particle.position[2]
      );
      dummy.current.rotation.set(
        t * speed * 0.5,
        t * speed * 0.8,
        0
      );
      const scale = 0.04 + Math.sin(t * factor + i) * 0.02;
      dummy.current.scale.set(scale, scale, scale);
      dummy.current.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.current.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 16, 16]} />
      <meshBasicMaterial transparent opacity={0.6} blending={THREE.AdditiveBlending} />
    </instancedMesh>
  );
}

export function RaveBackground() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [targetMouse, setTargetMouse] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setTargetMouse({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // Smooth lerp mouse coordinates for 60fps parallax
  useEffect(() => {
    let animId: number;
    const loop = () => {
      setMouse((prev) => ({
        x: prev.x + (targetMouse.x - prev.x) * 0.05,
        y: prev.y + (targetMouse.y - prev.y) * 0.05,
      }));
      animId = requestAnimationFrame(loop);
    };
    loop();
    return () => cancelAnimationFrame(animId);
  }, [targetMouse]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#030712]">
      {/* Background Layer - Slow Parallax */}
      <div
        className="absolute inset-0 transition-transform duration-75 ease-out"
        style={{
          transform: `translate3d(${mouse.x * -10}px, ${mouse.y * -10}px, 0)`,
        }}
      >
        {/* Cyberpunk Aurora Gradient Blobs */}
        <div
          className="absolute -top-[20%] -left-[10%] w-[65vw] h-[65vw] rounded-full mix-blend-screen filter blur-[100px] opacity-40 animate-aurora"
          style={{
            background: "radial-gradient(circle, rgba(0,240,255,0.8) 0%, rgba(138,43,226,0.3) 50%, rgba(0,0,0,0) 70%)",
          }}
        />
        <div
          className="absolute -bottom-[20%] -right-[10%] w-[70vw] h-[70vw] rounded-full mix-blend-screen filter blur-[120px] opacity-35 animate-aurora"
          style={{
            animationDelay: "-8s",
            background: "radial-gradient(circle, rgba(255,0,127,0.8) 0%, rgba(0,255,136,0.3) 50%, rgba(0,0,0,0) 70%)",
          }}
        />
        <div
          className="absolute top-[35%] left-[25%] w-[50vw] h-[50vw] rounded-full mix-blend-screen filter blur-[90px] opacity-30 animate-pulse-slow"
          style={{
            background: "radial-gradient(circle, rgba(0,255,255,0.6) 0%, rgba(138,43,226,0.4) 60%, rgba(0,0,0,0) 80%)",
          }}
        />
      </div>

      {/* Midground Layer - Medium Parallax Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.12] bg-[linear-gradient(to_right,#00F0FF_1px,transparent_1px),linear-gradient(to_bottom,#00F0FF_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"
        style={{
          transform: `translate3d(${mouse.x * -20}px, ${mouse.y * -20}px, 0)`,
        }}
      />

      {/* Interactive Cursor Radial Spotlight Light */}
      <div
        className="absolute w-[450px] h-[450px] rounded-full pointer-events-none transition-transform duration-75 ease-out mix-blend-screen filter blur-[50px] opacity-30"
        style={{
          left: `calc(50% + ${mouse.x * (window.innerWidth / 2.2)}px - 225px)`,
          top: `calc(50% + ${mouse.y * (window.innerHeight / 2.2)}px - 225px)`,
          background: "radial-gradient(circle, rgba(0,240,255,0.7) 0%, rgba(255,0,127,0.4) 40%, transparent 70%)",
        }}
      />

      {/* Foreground Layer - Fast Parallax Three.js Particle Mesh */}
      <div
        className="absolute inset-0 z-10"
        style={{
          transform: `translate3d(${mouse.x * -35}px, ${mouse.y * -35}px, 0)`,
        }}
      >
        <Canvas camera={{ position: [0, 0, 8], fov: 60 }} gl={{ alpha: true, antialias: false }}>
          <Particles isMobile={isMobile} />
        </Canvas>
      </div>

      {/* Cinematic Grain Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.035] z-20 mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />
    </div>
  );
}
