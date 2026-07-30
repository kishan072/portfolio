import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Particles({ isMobile }: { isMobile: boolean }) {
  const count = isMobile ? 35 : 70;
  const mesh = useRef<THREE.InstancedMesh>(null!);
  const dummy = useRef(new THREE.Object3D());

  const particles = useRef(
    Array.from({ length: count }, () => ({
      position: [
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.5) * 8,
      ],
      speed: 0.001 + Math.random() * 0.003,
      factor: 0.2 + Math.random() * 0.8,
    }))
  );

  const colors = ["#00F0FF", "#8A2BE2", "#00FFFF", "#00FF88", "#FF007F"];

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
      dummy.current.position.set(
        particle.position[0] + Math.sin(t * speed + factor) * 0.3,
        particle.position[1] + Math.cos(t * speed + factor) * 0.3,
        particle.position[2]
      );
      const scale = 0.03 + Math.sin(t * factor + i) * 0.01;
      dummy.current.scale.set(scale, scale, scale);
      dummy.current.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.current.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial transparent opacity={0.4} blending={THREE.AdditiveBlending} />
    </instancedMesh>
  );
}

export function RaveBackground() {
  const [isMobile, setIsMobile] = useState(false);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);

    // Direct DOM manipulation for mouse tracking - ZERO React re-renders!
    const handleMouseMove = (e: MouseEvent) => {
      if (!bgRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 15;
      const y = (e.clientY / window.innerHeight - 0.5) * 15;
      bgRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#030712]">
      {/* Aurora Gradient Blobs - GPU accelerated will-change */}
      <div
        ref={bgRef}
        className="absolute inset-0 pointer-events-none transition-transform duration-300 ease-out will-change-transform"
      >
        <div
          className="absolute -top-[10%] -left-[10%] w-[55vw] h-[55vw] rounded-full opacity-25 filter blur-[60px] pointer-events-none will-change-transform"
          style={{
            background: "radial-gradient(circle, rgba(0,240,255,0.6) 0%, rgba(138,43,226,0.2) 50%, rgba(0,0,0,0) 70%)",
          }}
        />
        <div
          className="absolute -bottom-[10%] -right-[10%] w-[60vw] h-[60vw] rounded-full opacity-20 filter blur-[70px] pointer-events-none will-change-transform"
          style={{
            background: "radial-gradient(circle, rgba(255,0,127,0.6) 0%, rgba(0,255,136,0.2) 50%, rgba(0,0,0,0) 70%)",
          }}
        />
      </div>

      {/* Lightweight Grid Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.05] bg-[linear-gradient(to_right,#00F0FF_1px,transparent_1px),linear-gradient(to_bottom,#00F0FF_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      {/* Lightweight R3F Particle Canvas */}
      {!isMobile && (
        <div className="absolute inset-0 z-10 pointer-events-none">
          <Canvas
            camera={{ position: [0, 0, 8], fov: 60 }}
            gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
            style={{ pointerEvents: "none" }}
          >
            <Particles isMobile={isMobile} />
          </Canvas>
        </div>
      )}
    </div>
  );
}
