import { motion } from "framer-motion";
import "./googleReviews.css";

/* =========================================
   REVIEWS DATA
========================================= */

const reviews = [
  {
    name: "Rahul Patil",
    rating: 5,
    text: "Best bike service in Pune. My engine feels brand new. Highly recommended!",
    img: "https://i.pravatar.cc/100?img=1",
  },
  {
    name: "Amit Sharma",
    rating: 5,
    text: "Professional mechanics & fast delivery. Pickup & drop is super convenient.",
    img: "https://i.pravatar.cc/100?img=2",
  },
  {
    name: "Vikram Jadhav",
    rating: 4,
    text: "Got alloy wheels & exhaust kit installed. Amazing quality work.",
    img: "https://i.pravatar.cc/100?img=3",
  },
  {
    name: "Sagar More",
    rating: 5,
    text: "Very honest pricing and genuine parts. My go-to workshop now.",
    img: "https://i.pravatar.cc/100?img=4",
  },
  {
    name: "Rohit Kale",
    rating: 5,
    text: "Restoration work was next level. Bike looks showroom new.",
    img: "https://i.pravatar.cc/100?img=5",
  },
];

/* =========================================
   COMPONENT
========================================= */

const GoogleReviews = () => {
  return (
    <section className="reviews-wrapper">

      {/* ===== Background ===== */}
      <div className="reviews-bg"></div>
      <div className="reviews-overlay"></div>

      <div className="reviews-content">

        {/* =====================================
           TITLE FIRST
        ===================================== */}

        <motion.h2
          className="reviews-title"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Trusted by 10,000+ Riders
        </motion.h2>


        {/* =====================================
           SUMMARY RECTANGLE (FILLED)
        ===================================== */}

        <motion.div
          className="reviews-summary"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >

          {/* LEFT SIDE */}

          <div className="summary-left">

            {/* Brand */}

            <div className="summary-brand">

              <img
                src="/jamalelogo.png"
                alt="Jamale Automobile"
              />

              <div>
                <h3>Jamale Automobile</h3>
                <span>Pune’s Trusted Bike Workshop</span>
              </div>

            </div>

            {/* Rating */}

            <div className="summary-rating">
              4.7
            </div>

            <div className="summary-stars">
              ★★★★★
            </div>

            <p className="summary-based">
              Based on 120+ Google Reviews
            </p>

          </div>


          {/* RIGHT SIDE */}

          <div className="summary-right">

            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="summary-btn view-btn"
            >
              ⭐ View all reviews
            </a>

            <a
              href="https://g.page/r/YOUR_GOOGLE_LINK/review"
              target="_blank"
              rel="noopener noreferrer"
              className="summary-btn write-btn"
            >
              ✍️ Write a review
            </a>

          </div>

        </motion.div>


        {/* =====================================
           REVIEWS SLIDER
        ===================================== */}

        <div className="reviews-slider">

          <div className="reviews-track">

            {[...reviews, ...reviews].map((review, i) => (

              <motion.div
                key={i}
                className="review-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >

                {/* User */}

                <div className="review-user">

                  <img
                    src={review.img}
                    alt={review.name}
                  />

                  <div>
                    <h4>{review.name}</h4>

                    <div className="stars">
                      {"★".repeat(review.rating)}
                    </div>
                  </div>

                </div>

                {/* Text */}

                <p>{review.text}</p>

              </motion.div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default GoogleReviews;
