
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import "../styles/experience.css";

export default function Experience() {
  return (
    <section className="rush-experience" id="about">
      <div className="experience-top">
        <span>02 / THE RUSH EXPERIENCE</span>
        <span>MORE THAN FITNESS. IT'S A MOVEMENT.</span>
      </div>

      <div className="experience-grid">
        <div className="experience-content">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            NOT HERE
            <br />
            TO FIT IN.
            <br />
            <span>HERE TO</span>
            <br />
            <span className="experience-highlight">
              STAND OUT.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            We believe fitness should feel different.
            No pressure to be perfect. No competition
            with anyone but yourself.

            Just movement, energy, community and
            the freedom to become more.
          </motion.p>

          <a href="#programs" className="experience-link">
            DISCOVER OUR PHILOSOPHY
            <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <motion.div
          className="experience-visual"
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1000"
            alt="RUSH fitness training environment"
          />

          <div className="experience-image-tag">
            <span>BUILT DIFFERENT.</span>
            <FiArrowUpRight aria-hidden="true" />
          </div>

          <div className="experience-number">
            100%
            <span>YOUR JOURNEY</span>
          </div>
        </motion.div>
      </div>

      <div className="experience-bottom">
        <span>MOVE WITH PURPOSE.</span>

        <span className="experience-bottom-link">
          GROW WITH RUSH.
          <FiArrowUpRight aria-hidden="true" />
        </span>
      </div>
    </section>
  );
}
