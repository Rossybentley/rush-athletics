
import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import {
  FiStar,
  FiArrowUpRight,
  FiMessageSquare,
} from "react-icons/fi";
import "../styles/testimonials.css";

type Testimonial = {
  name: string;
  role: string;
  quote: string;
  image: string;
  color: string;
};

const testimonials: Testimonial[] = [
  {
    name: "AMARA JOHNSON",
    role: "RUSH MEMBER",
    quote:
      "RUSH completely changed how I approach fitness. I stopped comparing myself to everyone else and started enjoying my own progress.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300",
    color: "#d5ff35",
  },
  {
    name: "DAVID OKAFOR",
    role: "RUSH MEMBER",
    quote:
      "The energy, the people and the environment make showing up something I actually look forward to. It feels like a community.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300",
    color: "#ff6738",
  },
  {
    name: "ZARA WILLIAMS",
    role: "RUSH MEMBER",
    quote:
      "I love that there is something for everyone. I can challenge myself, take things at my own pace and still feel supported.",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300",
    color: "#b7a2ff",
  },
];

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  return (
    <motion.article
      className="testimonial-card"
      style={
        {
          "--testimonial-color": testimonial.color,
        } as CSSProperties
      }
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -8 }}
    >
      <div
        className="testimonial-stars"
        role="img"
        aria-label="5 out of 5 stars"
      >
        {[1, 2, 3, 4, 5].map((star) => (
          <FiStar key={star} aria-hidden="true" />
        ))}
      </div>

      <FiMessageSquare
        className="testimonial-quote-mark"
        aria-hidden="true"
      />

      <p className="testimonial-quote">
        {testimonial.quote}
      </p>

      <div className="testimonial-divider" />

      <div className="testimonial-author">
        <img
          src={testimonial.image}
          alt=""
          loading="lazy"
        />

        <div>
          <h3>{testimonial.name}</h3>
          <span>{testimonial.role}</span>
        </div>

        <FiArrowUpRight
          className="testimonial-arrow"
          aria-hidden="true"
        />
      </div>
    </motion.article>
  );
}

export default function Testimonials() {
  return (
    <section className="rush-testimonials" id="testimonials">
      <div className="testimonials-heading">
        <div>
          <span className="testimonials-eyebrow">
            06 / THE PEOPLE MAKE THE RUSH
          </span>

          <h2>
            REAL PEOPLE.
            <br />
            <span>REAL ENERGY.</span>
          </h2>
        </div>

        <p>
          Fitness is better when we're in it together.
          Meet the people who make the RUSH community
          what it is.
        </p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((testimonial, index) => (
          <TestimonialCard
            key={testimonial.name}
            testimonial={testimonial}
            index={index}
          />
        ))}
      </div>

      <div className="testimonials-bottom">
        <span>EVERY BODY HAS A STORY.</span>

        <a href="#membership">
          START YOURS
          <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
