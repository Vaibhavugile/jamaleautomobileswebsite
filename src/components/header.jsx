// =============================================
// ULTRA PREMIUM 2026 NAVBAR — LOGO + SHOP NAME
// Big Logo • Brand Text • Glass • Responsive
// =============================================

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import "./header.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll detection
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <motion.header
      initial={{ y: -120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className={`premium-navbar-wrapper ${
        isScrolled ? "premium-navbar-scrolled" : ""
      }`}
    >
      <div className="premium-navbar-container">

        {/* =====================================
            LOGO + SHOP NAME
        ===================================== */}

     <motion.a
  href="/"
  whileHover={{ scale: 1.04 }}
  className="premium-navbar-brand"
>
  <img
    src="/jamalelogo.png"
    alt="Jamale Automobile"
  />

  <div className="brand-text-wrapper">
    <div className="brand-text-marathi">
      जमाले ऑटोमोबाईल्स
    </div>
  </div>
</motion.a>




        {/* LINKS */}

        <nav className="premium-navbar-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </nav>

        {/* CTA */}

        <motion.a
          href="#contact"
          whileHover={{ scale: 1.08 }}
          className="premium-navbar-cta"
        >
          Book Service
        </motion.a>

        {/* MOBILE TOGGLE */}

        <div
          className="premium-navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
        </div>
      </div>

      {/* MOBILE MENU */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            className="premium-mobile-menu"
          >
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#gallery" onClick={closeMenu}>Gallery</a>
            <a href="#reviews" onClick={closeMenu}>Reviews</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>

            <a
              href="#contact"
              onClick={closeMenu}
              className="premium-mobile-cta"
            >
              Book Service
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
