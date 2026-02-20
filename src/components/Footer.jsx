import { FaWhatsapp, FaInstagram, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer-wrapper">

      {/* Background */}
      <div className="footer-bg"></div>
      <div className="footer-overlay"></div>

      <div className="footer-content">

        {/* ================= TOP GRID ================= */}

        <div className="footer-grid">

          {/* ===== BRAND ===== */}

          <div className="footer-brand">

            <h2>Jamale Automobiles</h2>

            <p>
              Premium motorcycle servicing, performance upgrades,
              restoration builds & custom kits — all under one roof.
            </p>

            <div className="footer-socials">

              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp />
              </a>

              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram />
              </a>

            </div>

          </div>

          {/* ===== QUICK LINKS ===== */}

          <div className="footer-links">

            <h3>Quick Links</h3>

            <a href="#">Home</a>
            <a href="#">Services</a>
            <a href="#">Trending Kits</a>
            <a href="#">Workshop Reels</a>
            <a href="#">Contact</a>

          </div>

          {/* ===== SERVICES ===== */}

          <div className="footer-links">

            <h3>Our Services</h3>

            <a href="#">Bike Servicing</a>
            <a href="#">Engine Repair</a>
            <a href="#">Custom Builds</a>
            <a href="#">Performance Kits</a>
            <a href="#">Pickup & Drop</a>

          </div>

          {/* ===== CONTACT ===== */}

          <div className="footer-contact">

            <h3>Contact Info</h3>

            <p>📍जमाले ऑटोमोबाईल,लातूर-बार्शी रोड,मार्किट यार्ड,कसबे तडवळे.धाराशिव</p>

            <div className="contact-item">
              <FaPhoneAlt /> +91 7057589647
            </div>

            <div className="contact-item">
              <FaEnvelope /> jamaleautomobiles@gmail.com
            </div>

          </div>

        </div>

        {/* ================= BOTTOM BAR ================= */}

        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} Jamale Automobiles.
            All Rights Reserved.
          </p>

          <span>
            Built with ❤️ for Riders
          </span>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
