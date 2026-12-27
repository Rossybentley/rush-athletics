import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import "../styles/testimonials.css";

type Testimonial = {
  name: string;
  role: string;
  quote: string;
  image: string;
};

// Verify member identity, quote approval and image permission before publishing.
const testimonials: Testimonial[] = [
  {
    name: "AMARA JOHNSON",
    role: "RUSH MEMBER",
    quote: "RUSH completely changed how I approach fitness. I stopped comparing myself to everyone else and started enjoying my own progress.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300",
  },
  {
    name: "DAVID OKAFOR",
    role: "RUSH MEMBER",
    quote: "The energy, the people and the environment make showing up something I actually look forward to. It feels like a community.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300",
  },
  {
    name: "ZARA WILLIAMS",
    role: "RUSH MEMBER",
    quote: "I love that there is something for everyone. I can challenge myself, take things at my own pace and still feel supported.",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300",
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
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <p className="testimonial-quote">“{testimonial.quote}”</p>
      <div className="testimonial-divider" />
      <div className="testimonial-author">
        <img src={testimonial.image} alt="" loading="lazy" />
        <div>
          <h3>{testimonial.name}</h3>
          <span>{testimonial.role}</span>
        </div>
      </div>
    </motion.article>
  );
}

export default function Testimonials() {
  return (
    <section
      className="rush-testimonials"
      id="testimonials"
      aria-labelledby="testimonials-title"
    >
      <div className="testimonials-heading">
        <div>
          <span className="testimonials-eyebrow">MEMBER STORIES</span>
          <h2 id="testimonials-title">
            TRAINING IS
            <br />
            <span>BETTER TOGETHER.</span>
          </h2>
        </div>
        <p>Hear from people who train with RUSH.</p>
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
        <span>READY TO GET STARTED?</span>
        <a href="#contact-form">
          MAKE AN ENQUIRY <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
