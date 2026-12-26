
import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiActivity,
  FiUsers,
  FiTarget,
  FiZap,
  FiPlus,
} from "react-icons/fi";
import "../styles/difference.css";

const benefits = [
  {
    icon: <FiActivity />,
    number: "01",
    title: "TRAIN YOUR WAY",
    description:
      "Flexible programs designed around your goals, ability and lifestyle.",
  },
  {
    icon: <FiUsers />,
    number: "02",
    title: "REAL COMMUNITY",
    description:
      "Surround yourself with people who motivate you to keep showing up.",
  },
  {
    icon: <FiTarget />,
    number: "03",
    title: "PURPOSEFUL PROGRESS",
    description:
      "Focus on meaningful progress instead of chasing unrealistic perfection.",
  },
  {
    icon: <FiZap />,
    number: "04",
    title: "ENERGY THAT LASTS",
    description:
      "Build healthy habits that extend beyond the gym and into everyday life.",
  },
];

export default function Difference() {
  return (
    <section className="rush-difference">
      <div className="difference-header">
        <span>04 / WHY RUSH?</span>
        <span>NOT YOUR AVERAGE FITNESS CLUB.</span>
      </div>

      <div className="difference-grid">
        <motion.div
          className="difference-image"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200"
            alt="Athletes training in a modern fitness studio"
            loading="lazy"
          />

          <div className="difference-image-caption">
            <span>THIS IS YOUR SPACE.</span>

            <span className="difference-brand">
              RUSH ATHLETICS
              <FiArrowUpRight aria-hidden="true" />
            </span>
          </div>

          <div className="difference-sticker">
            NO
            <br />
            LIMITS.

            <FiPlus
              className="difference-sticker-icon"
              aria-hidden="true"
            />
          </div>
        </motion.div>

        <div className="difference-content">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            NOT JUST
            <br />
            A GYM.
            <br />
            <span>YOUR</span>
            <br />
            <span className="difference-highlight">
              MOVEMENT.
            </span>
          </motion.h2>

          <p className="difference-intro">
            We don't believe in one-size-fits-all fitness.
            We believe in finding what moves you and
            creating an environment where you can thrive.
          </p>

          <div className="difference-benefits">
            {benefits.map((benefit, index) => (
              <motion.div
                className="benefit-item"
                key={benefit.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
              >
                <div className="benefit-icon">
                  {benefit.icon}
                </div>

                <div className="benefit-text">
                  <span>{benefit.number}</span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>

                <FiArrowUpRight
                  className="benefit-arrow"
                  aria-hidden="true"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="difference-stats">
        <div>
          <strong>04</strong>
          <span>UNIQUE PROGRAMS</span>
        </div>

        <div>
          <strong>01</strong>
          <span>CONNECTED COMMUNITY</span>
        </div>

        <div>
          <strong>∞</strong>
          <span>WAYS TO MOVE</span>
        </div>
      </div>
    </section>
  );
}
