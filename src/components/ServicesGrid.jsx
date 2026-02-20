// =============================================
// ULTRA PREMIUM SERVICES GRID — IMAGE VERSION
// Cinematic • Glass • Background Cards
// =============================================

import { motion } from "framer-motion";
import {
  Wrench,
  Bike,
  Disc,
  Droplet,
  Zap,
  Sparkles,
  PaintRollerIcon,
  FireExtinguisher,
} from "lucide-react";

import "./services.css";
import { GiAutoRepair } from "react-icons/gi";

/* =========================================
   SERVICES DATA — WITH BACKGROUND IMAGES
========================================= */

const services = [
  {
    icon: <Bike size={26} />,
    title: "Full Bike Service",
    desc: "Comprehensive servicing package with complete inspection.",
    img: "/service1.jpeg",
    featured: true,
  },
  {
    icon: <Wrench size={26} />,
    title: "Engine Repair",
    desc: "Complete engine diagnostics & rebuild solutions.",
    img: "/service2.jpeg",
  },
  {
    icon: <PaintRollerIcon size={26} />,
    title: "Ceramic Coating",
    desc: "",
    img: "/service3.jpeg",
  },
  {
    icon: <Droplet size={26} />,
    title: "Oil Change",
    desc: "Premium oil & filter replacement service.",
    img: "/service4.jpeg",
  },
  {
    icon: <Sparkles size={26} />,
    title: "PPF",
    desc: "",
    img: "/service5.jpeg",
  },
  {
    icon: <GiAutoRepair size={26} />,
    title: "Bike Modification",
    desc: "Complete vintage bike modification & detailing.",
    img: "/service6.jpeg",
  },
];

/* =========================================
   COMPONENT
========================================= */

const ServicesGrid = () => {
  return (
    <section className="services-wrapper">

      {/* ===== Background Layers ===== */}

      <div className="services-bg"></div>
      <div className="services-overlay"></div>

      {/* ===== Content ===== */}

      <div className="services-content">

        {/* ===== Title ===== */}

        <motion.h2
          className="services-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          Our Premium Services
        </motion.h2>

        {/* ===== Services Grid ===== */}

        <div className="services-grid">

          {services.map((service, i) => (
            <motion.div
              key={i}
              className={`service-card ${
                service.featured ? "featured" : ""
              }`}
              style={{
                backgroundImage: `url(${service.img})`,
              }}
              initial={{ opacity: 0, y: 60, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: i * 0.12,
                duration: 0.6,
                ease: "easeOut",
              }}
              viewport={{ once: true }}
            >

              {/* Overlay */}

              <div className="service-overlay-card"></div>

              {/* Inner Content */}

              <div className="service-content-inner">

                {/* Icon */}

                <div className="service-icon">
                  {service.icon}
                </div>

                {/* Text */}

                <h3>{service.title}</h3>
                <p>{service.desc}</p>

              </div>

            </motion.div>
          ))}

        </div>

        {/* =========================================
           CTA STRIP
        ========================================= */}

        <motion.div
          className="services-cta"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h3>Your Bike Deserves Premium Care</h3>

          <p>
            Book your service today and experience expert
            servicing with pickup & same-day delivery.
          </p>

          <a href="#contact">
            Book Service Now
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default ServicesGrid;
