import { motion } from "framer-motion";
import {
  ShieldCheck,
  Wrench,
  Clock,
  BadgeCheck,
  IndianRupee,
  Settings,
} from "lucide-react";

import "./whyChooseUs.css";

/* =========================================
   DATA
========================================= */

const features = [
  {
    icon: <ShieldCheck size={30} />,
    title: "Genuine Parts",
    desc: "We use only OEM & branded components",
  },
  {
    icon: <Wrench size={30} />,
    title: "Expert Mechanics",
    desc: "Certified & experienced technicians",
  },
  {
    icon: <Clock size={30} />,
    title: "Fast Delivery",
    desc: "Same-day service available",
  },
  {
    icon: <Settings size={30} />,
    title: "Modern Tools",
    desc: "Advanced diagnostic equipment",
  },
  {
    icon: <IndianRupee size={30} />,
    title: "Affordable Pricing",
    desc: "Transparent & fair cost structure",
  },
  {
    icon: <BadgeCheck size={30} />,
    title: "Service Warranty",
    desc: "Guaranteed workmanship",
  },
];

/* =========================================
   COMPONENT
========================================= */

const WhyChooseUs = () => {
  return (
    <section className="why-wrapper">

      {/* Background */}

      <div className="why-bg"></div>
      <div className="why-overlay"></div>

      {/* Content */}

      <div className="why-content">

        {/* Title */}

        <motion.h2
          className="why-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          Why Choose Us
        </motion.h2>

        {/* Grid */}

        <div className="why-grid">

          {features.map((item, i) => (
            <motion.div
              key={i}
              className="why-card"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: i * 0.12,
                duration: 0.6,
              }}
              viewport={{ once: true }}
            >

              <div className="why-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>
              <p>{item.desc}</p>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default WhyChooseUs;
