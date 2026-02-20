import { motion } from "framer-motion";
import "./contactUs.css";

const ContactUs = () => {

  const message =
    "Hello, I want to enquire about your motorcycle services & kits.";
      const whatsappNumber = "917057589647";

  const encodedMessage = encodeURIComponent(message);


  return (
    <section className="contact-wrapper">

      {/* Background */}
      <div className="contact-bg"></div>
      <div className="contact-overlay"></div>

      <div className="contact-content">

        {/* ===== Title ===== */}

        <motion.h2
          className="contact-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Contact Us
        </motion.h2>

        <motion.p
          className="contact-subtitle"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        >
          Have questions about repairs, upgrades or kits?  
          Reach out — we’re here to help.
        </motion.p>

        {/* ===== Grid ===== */}

        <div className="contact-grid">

          {/* ================= FORM ================= */}

          <motion.form
            className="contact-form"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >

            <div className="form-row">
              <input type="text" placeholder="Your Name" required />
              <input type="tel" placeholder="Phone Number" required />
            </div>

            <input type="email" placeholder="Email Address" />

            <input type="text" placeholder="Bike Model / Service Needed" />

            <textarea
              rows="5"
              placeholder="Tell us about your requirement..."
            ></textarea>

            <button type="submit">
              Send Enquiry
            </button>

          </motion.form>

          {/* ================= INFO ================= */}

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >

            <h3>Workshop Details</h3>

            <p>
              Jamale Automobiles <br />
              Motorcycle Repair & Custom Kits
            </p>

            <div className="info-item">
              📍जमाले ऑटोमोबाईल,लातूर-बार्शी रोड,मार्किट यार्ड,कसबे तडवळे.धाराशिव
            </div>

            <div className="info-item">
              📞 +91 7057589647
            </div>

            <div className="info-item">
              ✉️ jamaleautomobiles@gmail.com
            </div>

            {/* WhatsApp CTA */}

            <a
                  href={`https://wa.me/${whatsappNumber}?text=${encodedMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
              className="whatsapp-btn"
            >
              Chat on WhatsApp
            </a>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default ContactUs;
