
import { motion } from "framer-motion";
import { FiArrowUpRight, FiPlay } from "react-icons/fi";
import "../styles/hero.css";

export default function Hero() {
  return (
    <section className="rush-hero">

      <div className="hero-content">

        <motion.div
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="hero-dot" />
          FITNESS WITHOUT LIMITS — EST. 2026
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          MOVE
          <br />
          <span>YOUR</span>
          <br />
          <span className="hero-highlight">WORLD.</span>
        </motion.h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          More than a workout. A whole new relationship
          with movement. Find your strength, discover
          your rhythm and become your strongest self.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <a href="#membership" className="hero-primary-btn">
            FIND YOUR FIT <FiArrowUpRight />
          </a>

          <a href="#programs" className="hero-secondary-btn">
            <span><FiPlay /></span>
            EXPLORE PROGRAMS
          </a>
        </motion.div>

      </div>

      <motion.div
        className="hero-image-wrapper"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200"
          alt="Modern fitness training studio"
          className="hero-image"
        />

        <div className="hero-image-label">
          <span>01 / 04</span>
          <span>BUILT TO MOVE</span>
        </div>

       <div className="hero-sticker">
  <span className="sticker-text">
    NO
    <br />
    EXCUSES
  </span>

  <FiArrowUpRight className="sticker-icon" />
</div>
      </motion.div>

      <div className="hero-bottom">
        <span>STRONGER EVERY DAY.</span>
        <span>LAGOS · EVERYWHERE</span>
      </div>

    </section>
  );
}
