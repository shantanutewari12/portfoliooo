import * as THREE from "three";
import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";
import { MdArrowUpward } from "react-icons/md";
import Marquee from "react-fast-marquee";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { smoother } from "./Navbar";
import "./styles/Footer.css";

/* ─── 3D SCENE ─── */
function FloatingOrb({ position, color, speed, size }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += 0.08 * delta;
    meshRef.current.rotation.y += 0.12 * delta;
    meshRef.current.position.y =
      position[1] + Math.sin(state.clock.getElapsedTime() * speed) * 0.3;
  });
  return (
    <mesh ref={meshRef} position={position}>
      <icosahedronGeometry args={[size, 1]} />
      <MeshDistortMaterial
        color={color}
        clearcoat={1}
        clearcoatRoughness={0.05}
        metalness={1}
        roughness={0}
        distort={0.35}
        speed={2.5}
      />
    </mesh>
  );
}

function Scene({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x, mouse.current.y * 0.12, 0.03
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y, mouse.current.x * 0.12, 0.03
    );
  });
  return (
    <group ref={groupRef}>
      <FloatingOrb position={[-4, 0, -2]} color="#5eead4" speed={0.7} size={1.1} />
      <FloatingOrb position={[4, 0.5, -2]} color="#a5f3fc" speed={1.0} size={0.8} />
      <FloatingOrb position={[0, -0.5, -3]} color="#0d9488" speed={0.85} size={1.4} />
    </group>
  );
}

/* ─── MARQUEE ITEMS ─── */
const marqueeItems = [
  "Full Stack Developer",
  "Open to Work",
  "4 Years Experience",
  "React",
  "Node.js",
  "Three.js",
  "UI · UX",
  "Based in India",
];

const socials = [
  { label: "GitHub", href: "https://github.com/shantanutewari12" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shantanutiwari12/" },
  { label: "Instagram", href: "https://www.instagram.com/shantanutiwari08/" },
];

/* ─── FOOTER ─── */
const Footer = () => {
  const [isInView, setIsInView] = useState(false);
  const footerRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const trigger = ScrollTrigger.create({
      trigger: footerRef.current,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => {
        setIsInView(self.isActive);
        document.body.classList.toggle("footer-in-view", self.isActive);
      },
    });

    const onMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMouseMove);

    return () => {
      trigger.kill();
      window.removeEventListener("mousemove", onMouseMove);
      document.body.classList.remove("footer-in-view");
    };
  }, []);

  const handleBackToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    if (smoother) smoother.scrollTo(0, true);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section" ref={footerRef} id="footer">

      {/* 3D canvas — full background */}
      <div className="footer-canvas-wrap">
        {isInView && (
          <Canvas dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}
            camera={{ position: [0, 0, 6], fov: 40 }}>
            <ambientLight intensity={0.8} />
            <directionalLight position={[4, 6, 4]} intensity={2} />
            <pointLight position={[-5, -3, -2]} intensity={3} color="#5eead4" />
            <Scene mouse={mouse} />
          </Canvas>
        )}
      </div>

      {/* Noise overlay for texture */}
      <div className="footer-noise" />

      <div className="footer-inner">

        {/* ── Big CTA block ── */}
        <div className="footer-cta-block">
          <span className="footer-status-dot" />
          <span className="footer-status-label">Available for opportunities</span>
          <h2 className="footer-big-cta">
            Got an idea?<br />
            <a
              href="mailto:shantanitiwari12@gmail.com"
              className="footer-email-link"
              data-cursor="disable"
            >
              Let's talk.
            </a>
          </h2>
        </div>

        {/* ── Infinite marquee ── */}
        <div className="footer-marquee-wrap">
          <Marquee speed={40} gradient={false} pauseOnHover>
            {marqueeItems.map((item, i) => (
              <span key={i} className="footer-marquee-item">
                {item}
                <span className="footer-marquee-sep">✦</span>
              </span>
            ))}
          </Marquee>
        </div>

        {/* ── Bottom bar ── */}
        <div className="footer-bottom">
          <span className="footer-copy">© {currentYear}</span>

          <div className="footer-socials">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                className="footer-social-link" data-cursor="disable">
                {s.label}
              </a>
            ))}
          </div>

          <button className="footer-top-btn" onClick={handleBackToTop}
            aria-label="Back to Top">
            <MdArrowUpward />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
