import * as THREE from "three";
import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";
import { MdArrowUpward } from "react-icons/md";
import { smoother } from "./Navbar";
import "./styles/Footer.css";

function FloatingShape({ geometry, position, speed, rotationSpeed, color }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const targetScale = hovered ? 1.25 : 1;
  const currentScale = useRef(1);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    currentScale.current = THREE.MathUtils.lerp(currentScale.current, targetScale, 0.1);
    meshRef.current.scale.setScalar(currentScale.current);

    meshRef.current.rotation.x += rotationSpeed[0] * delta;
    meshRef.current.rotation.y += rotationSpeed[1] * delta;
    meshRef.current.rotation.z += rotationSpeed[2] * delta;

    meshRef.current.position.y =
      position[1] + Math.sin(state.clock.getElapsedTime() * speed + position[0]) * 0.15;
  });

  return (
    <mesh
      ref={meshRef}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {geometry}
      <MeshDistortMaterial
        color={color}
        clearcoat={0.9}
        clearcoatRoughness={0.15}
        metalness={0.9}
        roughness={0.1}
        distort={0.25}
        speed={1.5}
      />
    </mesh>
  );
}

function Scene({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      mouse.current.y * 0.15,
      0.05
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      mouse.current.x * 0.15,
      0.05
    );
  });

  return (
    <group ref={groupRef}>
      <FloatingShape
        geometry={<torusGeometry args={[0.5, 0.18, 16, 48]} />}
        position={[-2.2, 0.3, 0]}
        speed={1}
        rotationSpeed={[0.15, 0.25, 0.1]}
        color="#5eead4"
      />
      <FloatingShape
        geometry={<icosahedronGeometry args={[0.6, 0]} />}
        position={[2.2, -0.3, 0]}
        speed={1.2}
        rotationSpeed={[0.2, 0.1, 0.15]}
        color="#a5f3fc"
      />
      <FloatingShape
        geometry={<octahedronGeometry args={[0.45, 0]} />}
        position={[0, 0.8, -0.8]}
        speed={0.8}
        rotationSpeed={[0.1, 0.15, 0.3]}
        color="#22d3ee"
      />
    </group>
  );
}

const Footer = () => {
  const [isInView, setIsInView] = useState(false);
  const footerRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setIsInView(visible);
        // Hide fixed resume/social sidebar while footer is visible
        if (visible) {
          document.body.classList.add("footer-in-view");
        } else {
          document.body.classList.remove("footer-in-view");
        }
      },
      { threshold: 0.05 }
    );

    const current = footerRef.current;
    if (current) observer.observe(current);

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      if (current) observer.unobserve(current);
      window.removeEventListener("mousemove", handleMouseMove);
      document.body.classList.remove("footer-in-view");
    };
  }, []);

  const handleBackToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    if (smoother) {
      smoother.scrollTo(0, true);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section" ref={footerRef} id="footer">
      <div className="footer-bg-canvas">
        {isInView && (
          <Canvas
            dpr={[1, 1.5]}
            gl={{ alpha: true, antialias: true }}
            camera={{ position: [0, 0, 4.5], fov: 45 }}
          >
            <ambientLight intensity={1.5} />
            <directionalLight position={[2, 4, 3]} intensity={2.5} />
            <pointLight position={[-3, -3, -2]} intensity={1.5} color="#5eead4" />
            <Scene mouse={mouse} />
          </Canvas>
        )}
      </div>

      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <h2 className="footer-logo-text">SHANTANU TIWARI</h2>
            <p className="footer-tagline">
              Crafting immersive digital experiences through clean code and modern 3D designs.
            </p>
          </div>

          <div className="footer-links-grid">
            <div className="footer-nav-col">
              <h4>Navigation</h4>
              <ul>
                <li>
                  <a
                    href="#about"
                    onClick={(e) => {
                      e.preventDefault();
                      if (smoother) smoother.scrollTo("#about", true, "top top");
                    }}
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#career"
                    onClick={(e) => {
                      e.preventDefault();
                      if (smoother) smoother.scrollTo("#career", true, "top top");
                    }}
                  >
                    Work
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer-nav-col">
              <h4>Social</h4>
              <ul>
                <li>
                  <a href="https://github.com/shantanutewari12" target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/shantanutiwari12/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/shantanutiwari08/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <div className="footer-copy">
            &copy; {currentYear} &middot; Designed &amp; Developed with 💙 by Shantanu Tiwari. All
            rights reserved.
          </div>
          <button className="back-to-top-btn" onClick={handleBackToTop} aria-label="Back to Top">
            <span>Back to Top</span>
            <MdArrowUpward />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
