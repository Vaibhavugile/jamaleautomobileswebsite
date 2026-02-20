import { motion } from "framer-motion";
import "./workshopGallery.css";

/* =========================================
   GALLERY IMAGES
   Add unlimited images anytime
========================================= */

const images = [
  "/g1.jpeg",
  "/g2.jpeg",
  "/g3.jpeg",
  "/g4.jpeg",
  "/g5.jpeg",
  "/g6.jpeg",
  "/g7.jpeg",
  "/g8.jpeg",
];

const WorkshopGallery = () => {
  return (
    <section className="gallery-wrapper">

      {/* Background */}
      <div className="gallery-bg"></div>
      <div className="gallery-overlay"></div>

      <div className="gallery-content">

        {/* ===== Title ===== */}

        <motion.h2
          className="gallery-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Inside Our Workshop
        </motion.h2>

        {/* ===== Subtitle ===== */}

        <motion.p
          className="gallery-subtitle"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        >
          Precision tools • Expert mechanics • Premium servicing environment
        </motion.p>

        {/* ===== Grid ===== */}

        <div className="gallery-grid">

          {images.map((img, i) => (
            <motion.div
              key={i}
              className="gallery-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              viewport={{ once: true }}
            >
              <img src={img} alt="Workshop" />

              {/* Hover Overlay */}
             

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default WorkshopGallery;
