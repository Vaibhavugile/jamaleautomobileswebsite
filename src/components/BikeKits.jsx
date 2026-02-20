import { motion } from "framer-motion";
import "./bikeKits.css";

/* =========================================
   TRENDING MOTORCYCLE KITS
   Add unlimited kits anytime
========================================= */

const kits = [
  {
    img: "/kit1.jpeg",
    name: "Passion Pro Kit",
    price: "₹1,499",
    tag: "Trending",
  },
  {
    img: "/kit2.jpeg",
    name: "HF Delux Kit",
    price: "₹1,299",
    tag: "Hot",
  },
  {
    img: "/kit3.jpeg",
    name: "Splender Kit",
    price: "₹1,099",
    tag: "Trending",
  },
  {
    img: "/kit4.jpeg",
    name: "RX 100 Kit",
    price: "₹4,999",
    tag: "Popular",
  },
  {
    img: "/kit5.jpeg",
    name: "Access Kit",
    price: "₹",
    tag: "Hot",
  },
  {
    img: "/kit6.jpeg",
    name: "Pulsar Kit",
    price: "₹3,299",
    tag: "Trending",
  },
  {
    img: "/kit7.jpeg",
    name: "CT 100 Kit",
    price: "₹1,199",
    tag: "Trending",
  },
  {
    img: "/kit8.jpeg",
    name: "Activa Kit",
    price: "₹1,999",
    tag: "Popular",
  },
];

/* =========================================
   COMPONENT
========================================= */

const BikeKits = () => {
  return (
    <section className="kits-wrapper">

      {/* ===== Background ===== */}
      <div className="kits-bg"></div>
      <div className="kits-overlay"></div>

      <div className="kits-content">

        {/* ===== Section Badge ===== */}
        <motion.div
          className="kits-badge"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          🔥 Trending Upgrades
        </motion.div>

        {/* ===== Title ===== */}
        <motion.h2
          className="kits-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          Most Popular Motorcycle Kits
        </motion.h2>

        {/* ===== Grid Layout ===== */}
        <div className="kits-grid">

          {kits.map((kit, i) => {

                const whatsappNumber = "917057589647";

  const message =
              `Hello, I'm interested in ${kit.name}. Please share more details.`;

  const encodedMessage = encodeURIComponent(message);


            return (
              <motion.div
                key={i}
                className="kit-card"
                initial={{ opacity: 0, y: 60, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  delay: i * 0.08,
                  duration: 0.6,
                  ease: "easeOut",
                }}
                viewport={{ once: true }}
              >

                {/* ===== Tag ===== */}
                <div className="kit-tag">
                  {kit.tag}
                </div>

                {/* ===== Image ===== */}
                <div className="kit-img">
                  <img src={kit.img} alt={kit.name} />
                </div>

                {/* ===== Info ===== */}
                <div className="kit-info">

                  <h3>{kit.name}</h3>

                  <p className="kit-price">
                    {kit.price}
                  </p>

      <a
        href={`https://wa.me/${whatsappNumber}?text=${encodedMessage}`}
        target="_blank"
        rel="noopener noreferrer"
                    className="kit-btn"
                  >
                    Enquire Now
                  </a>

                </div>

              </motion.div>
            );
          })}

        </div>

        {/* ===== View All Button ===== */}

        <motion.div
          className="kits-viewall"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
        >
          <a href="/all-kits" className="viewall-btn">
            View All Bike Kits →
          </a>
        </motion.div>

      </div>

    </section>
  );
};

export default BikeKits;
