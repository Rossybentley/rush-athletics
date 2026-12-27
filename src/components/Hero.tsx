import { motion } from "framer-motion";
import { FiArrowUpRight, FiPlay } from "react-icons/fi";
import "../styles/hero.css";

export default function Hero() {
  return (
    <section className="rush-hero" id="top" aria-labelledby="hero-title">
      <div className="hero-content">
        <motion.div
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <span className="hero-dot" />
          FITNESS IN LAGOS
        </motion.div>

        <motion.h1
          id="hero-title"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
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
          transition={{ delay: 0.12, duration: 0.4 }}
        >
          Find a training programme that fits your goals, your pace and your life.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.3 }}
        >
          <a href="#membership" className="hero-primary-btn">
            VIEW MEMBERSHIPS <FiArrowUpRight aria-hidden="true" />
          </a>
          <a href="#programs" className="hero-secondary-btn">
            <span><FiPlay aria-hidden="true" /></span>
            EXPLORE PROGRAMS
          </a>
        </motion.div>
      </div>

      <motion.div
        className="hero-image-wrapper"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55 }}
      >
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200"
          alt="Modern fitness training studio"
          className="hero-image"
          fetchPriority="high"
        />
        <div className="hero-image-label">
          <span>RUSH ATHLETICS</span>
          <span>BUILT TO MOVE</span>
        </div>
      </motion.div>

      <div className="hero-bottom" aria-hidden="true">
        <span>STRONGER EVERY DAY.</span>
        <span>LAGOS</span>
      </div>
    </section>
  );
}
