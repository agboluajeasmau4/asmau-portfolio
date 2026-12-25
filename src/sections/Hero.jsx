
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { motion } from "framer-motion";

import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Sparkles,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import "../styles/Hero.css";

function LavenderSculpture() {
  return (
    <Float
      speed={1.5}
      rotationIntensity={0.35}
      floatIntensity={0.8}
    >
      <mesh rotation={[0.4, 0.2, 0]}>
        <torusKnotGeometry args={[1, 0.32, 180, 24, 2, 3]} />
        <MeshDistortMaterial
          color="#BBA6F5"
          roughness={0.2}
          metalness={0.65}
          distort={0.25}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

function OrbScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={1.2} />
      <directionalLight position={[3, 4, 5]} intensity={2} />
      <pointLight position={[-3, -2, 2]} color="#A98BFF" intensity={3} />

      <Suspense fallback={null}>
        <LavenderSculpture />
      </Suspense>
    </Canvas>
  );
}

function DeveloperAvatar() {
  return (
    <div className="avatar-illustration" aria-label="Illustrated developer avatar">
      <svg
        viewBox="0 0 180 180"
        role="img"
        aria-hidden="true"
      >
        <circle cx="90" cy="90" r="88" fill="#302A3D" />
        <circle cx="90" cy="90" r="75" fill="#45395E" />

        {/* Clothing */}
        <path
          d="M36 174 C39 130 55 116 90 116 C125 116 141 130 144 174Z"
          fill="#BBA6F5"
        />

        {/* Head and illustrated hijab */}
        <path
          d="M47 86 C38 30 64 15 91 15 C126 15 142 46 132 91 L145 154 C127 138 111 134 90 134 C67 134 51 140 35 154Z"
          fill="#D8C9FF"
        />

        <path
          d="M57 76 C57 43 72 34 91 34 C111 34 125 49 124 79 L121 111 C111 127 102 132 90 132 C76 132 65 122 59 109Z"
          fill="#A58DD8"
        />

        {/* Face */}
        <path
          d="M65 74 C65 52 76 43 91 43 C108 43 118 57 117 78 L113 103 C109 116 100 123 90 123 C79 123 70 114 66 101Z"
          fill="#A97864"
        />

        {/* Facial features */}
        <path d="M76 82 Q82 77 87 82" stroke="#34221E" strokeWidth="2" fill="none" />
        <path d="M96 82 Q102 77 107 82" stroke="#34221E" strokeWidth="2" fill="none" />
        <path d="M86 104 Q91 108 97 104" stroke="#6D3937" strokeWidth="2" fill="none" />

        {/* Hijab framing */}
        <path
          d="M54 76 C43 42 65 20 91 20 C122 20 140 44 129 89 C125 65 111 43 92 39 C73 42 62 56 54 76Z"
          fill="#D8C9FF"
        />
      </svg>

      <span className="avatar-sparkle">
        <Sparkles size={15} />
      </span>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="home">

      <div className="hero-container container">

        {/* LEFT CONTENT */}
        <div className="hero-copy">

            <motion.div
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            >
            <span className="availability-dot" />
            DEVELOPER · DIGITAL CREATOR · FOUNDER
            </motion.div>

           
                <motion.h1
                className="hero-title"
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                >
                I turn ideas into
                <br />
                <span>digital experiences</span>
                <br />
                that work.
                </motion.h1>

                <motion.p
                className="hero-description"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                >
                I'm Asmau Agboluaje, a frontend and website developer
                passionate about building meaningful digital experiences.
                I design and develop websites, create digital products,
                and help businesses use technology to solve real problems.
                I'm also the founder of Zento, a digital solutions agency.
                </motion.p>


          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <a href="#projects" className="hero-btn hero-btn-primary">
              Explore my work
              <ArrowUpRight size={17} />
            </a>

            <a href="#contact" className="hero-btn hero-btn-secondary">
              Let's connect
            </a>
          </motion.div>

          <motion.div
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <span>FIND ME ON</span>

            <a
                href="https://github.com/agboluajeasmau4"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                >
                <FaGithub size={18} />
                </a>

                <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                >
                <FaLinkedin size={18} />
                </a>
          </motion.div>

        </div>

        {/* RIGHT VISUAL */}
        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >

          <div className="art-glow" />

          {/* 3D OBJECT */}
          <div className="sculpture">
            <OrbScene />
          </div>

          {/* DEVELOPER WORKSPACE */}
          <motion.div
            className="workspace-card"
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="workspace-top">
              <div className="window-controls">
                <i />
                <i />
                <i />
              </div>

              <span>about-me.jsx</span>
              <Code2 size={15} />
            </div>

            <div className="workspace-code">
              <p><span className="syntax-purple">const</span> Asmau = {"{"}</p>
              <p className="code-indent">
                name: <span className="syntax-green">"Asma'u Ayoku"</span>,
              </p>
              <p className="code-indent">
                role: <span className="syntax-green">"Developer"</span>,
              </p>
              <p className="code-indent">
                stack: <span className="syntax-yellow">["React", "JS"]</span>,
              </p>
              <p className="code-indent">
                founder: <span className="syntax-orange">"Zento"</span>,
              </p>
              <p className="code-indent">
                mindset: <span className="syntax-green">"Problem solver"</span>
              </p>
              <p>{"}"}</p>
            </div>

            <div className="workspace-bottom">
              <span className="workspace-status" />
              Building something meaningful
            </div>
          </motion.div>

          {/* AVATAR CARD */}
          <motion.div
            className="avatar-card"
            animate={{ y: [0, 7, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <DeveloperAvatar />

            <div className="avatar-details">
              <strong>Asma'u Ayoku</strong>
              <span>Developer & Product Builder</span>
            </div>
          </motion.div>

          {/* FLOATING BADGE */}
          <div className="floating-tech">
            <span>REACT</span>
            <span>JAVASCRIPT</span>
            <span>CREATIVITY</span>
          </div>

        </motion.div>

      </div>

      <a href="#about" className="hero-scroll">
        <span>SCROLL TO DISCOVER</span>
        <ArrowDown size={15} />
      </a>

      <div className="hero-bottom-line" />

    </section>
  );
}

export default Hero;
