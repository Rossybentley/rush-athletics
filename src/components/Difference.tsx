import { motion } from "framer-motion";
import { FiActivity, FiUsers, FiTarget, FiZap } from "react-icons/fi";
import "../styles/difference.css";

const benefits = [
  {
    icon: <FiActivity aria-hidden="true" />,
    title: "Choose your training",
    description: "Strength, cardio, mobility and personal training in one place.",
  },
  {
    icon: <FiUsers aria-hidden="true" />,
    title: "Train with others",
    description: "Join group sessions and meet people working towards their goals.",
  },
  {
    icon: <FiTarget aria-hidden="true" />,
    title: "Set your own pace",
    description: "Choose an approach that fits your current ability and routine.",
  },
  {
    icon: <FiZap aria-hidden="true" />,
    title: "Build a routine",
    description: "Make movement part of your week, one session at a time.",
  },
];

export default function Difference() {
  return (
    <section
      className="rush-difference"
      id="why-rush"
      aria-labelledby="difference-title"
    >
      <div className="difference-header">
        <span>WHY RUSH</span>
        <span>TRAINING THAT FITS YOUR GOALS</span>
      </div>

      <div className="difference-grid">
        <motion.div
          className="difference-image"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <img
            src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200"
            alt="People training in a fitness studio"
            loading="lazy"
          />
          <div className="difference-image-caption">
            <span>RUSH ATHLETICS</span>
            <span>BUILT TO MOVE.</span>
          </div>
        </motion.div>

        <div className="difference-content">
          <h2 id="difference-title">
            TRAIN WITH
            <br />
            <span>INTENTION.</span>
          </h2>
          <p className="difference-intro">
            Find the training and support that help you keep moving.
          </p>

          <div className="difference-benefits">
            {benefits.map((benefit, index) => (
              <motion.div
                className="benefit-item"
                key={benefit.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04, duration: 0.25 }}
              >
                <div className="benefit-icon">{benefit.icon}</div>
                <div className="benefit-text">
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
