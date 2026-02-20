import {
  FaWhatsapp,
  FaInstagram
} from "react-icons/fa";

import "./floatingSocials.css";

const FloatingSocials = () => {

  /* =====================================
     WhatsApp Setup
  ===================================== */

  const whatsappNumber = "917057589647";

  const message =
    "Hi, I want to book bike service at Jamale Automobile.";

  const encodedMessage = encodeURIComponent(message);


  /* =====================================
     Google Maps Location
     👉 Replace with your exact shop link
  ===================================== */

  const mapsLink =
    "https://www.google.com/maps?q=18.375335,76.051977";


  return (
    <div className="floating-socials">

      {/* =====================================
         WhatsApp
      ===================================== */}

      <a
        href={`https://wa.me/${whatsappNumber}?text=${encodedMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="social-btn whatsapp"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp size={26} />
      </a>


      {/* =====================================
         Instagram
      ===================================== */}

      <a
        href="https://www.instagram.com/jamale_automobile"
        target="_blank"
        rel="noopener noreferrer"
        className="social-btn instagram"
        aria-label="Visit Instagram"
      >
        <FaInstagram size={24} />
      </a>


      {/* =====================================
         Google Maps (Color Icon)
         👉 Put icon in public/icons/google-maps.png
      ===================================== */}

      <a
        href={mapsLink}
        target="_blank"
        rel="noopener noreferrer"
        className="social-btn maps-icon"
        aria-label="Open Location in Maps"
      >
        <img
          src="/maps.png"
          alt="Google Maps"
        />
      </a>

    </div>
  );
};

export default FloatingSocials;
