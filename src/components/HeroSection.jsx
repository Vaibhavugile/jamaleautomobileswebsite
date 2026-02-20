import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import "./hero.css";


const heroImages = [
  // "/hero-bg.png",
  // "/hero-bg2.jpg",
  "/hero-bg3.png",
   "/hero-bg4.png",
   "/hero-bg5.png"

];

const HeroSection = () => {
  const [index, setIndex] = useState(0);

  // Auto change background every 5 sec
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="video-hero-wrapper">

      {/* ========== BACKGROUND IMAGE SLIDER ========== */}
      {heroImages.map((img, i) => (
        <img
          key={i}
          src={img}
          alt="Workshop Background"
          className={`hero-bg-slide ${
            i === index ? "active" : ""
          }`}
        />
      ))}

      {/* ========== DARK OVERLAY ========== */}
      <div className="video-overlay"></div>

      {/* ========== GLOW LIGHTS ========== */}
      <div className="hero-glow glow-1"></div>
      <div className="hero-glow glow-2"></div>

      {/* ========== CONTENT ========== */}
      <div className="video-hero-content">

        {/* TRUST BADGE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="trust-badge"
        >
          ⭐ 4.9 Rating • 10K+ Bikes Serviced • Since 2024
        </motion.div>

        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="hero-title-3d"
        >
          एक कॉल. प्रॉब्लेम  सोल्व्ह. <br />

        </motion.h1>

        {/* SUBTITLE */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="hero-subtitle"
        >
          Premium bike servicing • Expert mechanics  • Same-day delivery
        </motion.p>

        {/* QUICK STATS */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="hero-stats"
        >

          <div className="stat-card">
            <h3>10K+</h3>
            <p>Bikes Repaired</p>
          </div>

          <div className="stat-card">
            <h3>5★</h3>
            <p>Customer Rating</p>
          </div>

          <div className="stat-card">
            <h3>10+ </h3>
            <p>Experienced Mechanics</p>
          </div>

          <div className="stat-card">
            <h3>Same Day</h3>
            <p>Delivery</p>
          </div>

        </motion.div>

      </div>

      {/* SCROLL INDICATOR */}
      <div className="scroll-indicator">
        <div className="scroll-dot"></div>
      </div>

    </section>
  );
};

export default HeroSection;
