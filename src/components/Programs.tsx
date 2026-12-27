
import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import "../styles/programs.css";

const programs = [
  {
    number: "01",
    title: "STRENGTH &",
    highlight: "CONDITIONING",
    description: "Build strength. Develop power. Become unstoppable.",
    category: "BUILD YOUR POWER",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1000",
    color: "#d5ff35",
  },
  {
    number: "02",
    title: "HIIT &",
    highlight: "CARDIO",
    description: "Push your limits with high-energy workouts.",
    category: "FEEL THE ENERGY",
    image:
      "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=1000",
    color: "#ff6738",
  },
  {
    number: "03",
    title: "YOGA &",
    highlight: "MOBILITY",
    description: "Find balance, improve flexibility and recharge.",
    category: "MOVE WITH PURPOSE",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1000",
    color: "#b7a2ff",
  },
  {
    number: "04",
    title: "PERSONAL",
    highlight: "TRAINING",
    description: "Your goals. Your pace. Your personal coach.",
    category: "YOUR JOURNEY",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1000",
    color: "#80dcff",
  },
];

export default function Programs() {
  return (
    <section className="rush-programs" id="programs">
      <div className="programs-heading">
        <div>
          <span className="programs-eyebrow">
            03 / FIND YOUR MOVEMENT
          </span>

          <h2>
            MADE FOR
            <br />
            <span>YOUR KIND</span>
            <br />
            OF STRONG.
          </h2>
        </div>

        <p>
          Different goals. Different journeys.
          One community. Find the movement
          that makes you feel alive.
        </p>
      </div>

      <div className="programs-grid">
        {programs.map((program, index) => (
          <motion.article
            className="program-card"
            key={program.number}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            style={
              { "--program-color": program.color } as CSSProperties
            }
          >
            <div className="program-image">
              <img
                src={program.image}
                alt={`${program.title} ${program.highlight}`}
                loading="lazy"
              />

              <span className="program-number">
                {program.number}
              </span>

              <span className="program-category">
                {program.category}
              </span>

              <div className="program-overlay">
                <span>EXPLORE PROGRAM</span>
                <FiArrowUpRight aria-hidden="true" />
              </div>
            </div>

            <div className="program-info">
              <div>
                <h3>
                  {program.title}
                  <br />
                  <span>{program.highlight}</span>
                </h3>

                <p>{program.description}</p>
              </div>

              <a
                href="#membership"
                aria-label={`Explore ${program.highlight}`}
              >
                <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="programs-footer">
        <span>FIND YOUR STRENGTH. FIND YOUR RUSH.</span>

        <span className="programs-footer-link">
          04 PROGRAMS. INFINITE POSSIBILITIES.
          <FiArrowUpRight aria-hidden="true" />
        </span>
      </div>
    </section>
  );
}
