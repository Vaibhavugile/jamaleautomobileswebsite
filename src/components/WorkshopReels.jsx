import { motion } from "framer-motion";
import { useRef } from "react";
import { Volume2, VolumeX, Instagram } from "lucide-react";

import "./workshopReels.css";

/* =========================================
   REELS DATA
========================================= */

const reels = [
  {
    video: "/reel1.mp4",
    link: "https://www.instagram.com/jamale_automobile?igsh=MTZtc2NwcmF3MGFpMw==",
  },
  {
    video: "/reel2.mp4",
    link: "https://www.instagram.com/jamale_automobile?igsh=MTZtc2NwcmF3MGFpMw==",
  },
  {
    video: "/reel3.mp4",
    link: "https://www.instagram.com/jamale_automobile?igsh=MTZtc2NwcmF3MGFpMw==",
  },
  {
    video: "/reel4.mp4",
    link: "https://www.instagram.com/jamale_automobile?igsh=MTZtc2NwcmF3MGFpMw==",
  },
  {
    video: "/reel5.mp4",
    link: "https://www.instagram.com/jamale_automobile?igsh=MTZtc2NwcmF3MGFpMw==",
  },
  {
    video: "/reel6.mp4",
    link: "https://www.instagram.com/jamale_automobile?igsh=MTZtc2NwcmF3MGFpMw==",
  },
];

/* Duplicate for loop */

const loopReels = [...reels, ...reels];

/* =========================================
   COMPONENT
========================================= */

const WorkshopReels = () => {
  return (
    <section className="reels-wrapper">

      <div className="reels-bg"></div>
      <div className="reels-overlay"></div>

      <div className="reels-content">

        <motion.h2
          className="reels-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          Workshop In Action
        </motion.h2>

        <div className="reels-slider">
          <div className="reels-track">

            {loopReels.map((reel, i) => (
              <ReelCard reel={reel} key={i} />
            ))}

          </div>
        </div>

      </div>
    </section>
  );
};

export default WorkshopReels;


/* =========================================
   SINGLE REEL CARD
========================================= */

const ReelCard = ({ reel }) => {
  const videoRef = useRef();

  const toggleMute = () => {
    videoRef.current.muted = !videoRef.current.muted;
  };

  const playSound = () => {
    videoRef.current.muted = false;
  };

  const muteSound = () => {
    videoRef.current.muted = true;
  };

  return (
    <div
      className="reel-card"
      onMouseEnter={playSound}
      onMouseLeave={muteSound}
    >
      {/* VIDEO */}

      <video
        ref={videoRef}
        src={reel.video}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* OVERLAY UI */}

      <div className="reel-overlay">

        {/* MUTE BUTTON */}

        <button
          className="reel-mute-btn"
          onClick={toggleMute}
        >
          {videoRef.current?.muted ? (
            <VolumeX size={18} />
          ) : (
            <Volume2 size={18} />
          )}
        </button>

        {/* INSTAGRAM LINK */}

        <a
          href={reel.link}
          target="_blank"
          rel="noopener noreferrer"
          className="reel-insta-btn"
        >
          <Instagram size={18} />
          View
        </a>

      </div>
    </div>
  );
};
