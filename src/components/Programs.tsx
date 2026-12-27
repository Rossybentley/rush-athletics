import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import "../styles/programs.css";

const programs = [
  {
    number: "01",
    name: "Strength & Conditioning",
    title: "STRENGTH &",
    highlight: "CONDITIONING",
    description: "Build strength and develop power.",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1000",
    color: "#d5ff35",
  },
  {
    number: "02",
    name: "HIIT & Cardio",
    title: "HIIT &",
    highlight: "CARDIO",
    description: "High-energy sessions to build endurance.",
    image: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=1000",
    color: "#ff6738",
  },
  {
    number: "03",
    name: "Yoga & Mobility",
    title: "YOGA &",
    highlight: "MOBILITY",
    description: "Improve flexibility, balance and mobility.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1000",
    color: "#b7a2ff",
  },
  {
    number: "04",
    name: "Personal Training",
    title: "PERSONAL",
    highlight: "TRAINING",
    description: "Work towards your goals with a personal coach.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1000",
    color: "#80dcff",
  },
];

type ProgramsProps = {
  onSelectProgram: (program: string) => void;
};

export default function Programs({ onSelectProgram }: ProgramsProps) {
  return (
    <section className="rush-programs" id="programs" aria-labelledby="programs-title">
      <div className="programs-heading">
        <div>
          <span className="programs-eyebrow">TRAINING OPTIONS</span>
          <h2 id="programs-title">
            FIND YOUR
            <br />
            <span>TRAINING</span>
            <br />
            STYLE.
          </h2>
        </div>
        <p>Choose a programme that matches your goals.</p>
      </div>

      <div className="programs-grid">
        {programs.map((program, index) => (
          <motion.a
            className="program-card"
            key={program.number}
            href="#contact-form"
            onClick={() => onSelectProgram(program.name)}
            aria-label={`Ask about ${program.name}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
            style={{ "--program-color": program.color } as CSSProperties}
          >
            <div className="program-image">
              <img src={program.image} alt="" loading="lazy" />
              <span className="program-number">{program.number}</span>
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
              <span className="program-action" aria-hidden="true">
                <span>ASK ABOUT THIS PROGRAM</span>
                <FiArrowUpRight />
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
