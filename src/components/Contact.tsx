
import { useState, type FormEvent, type ChangeEvent } from "react";
import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiArrowUp,
  FiInstagram,
  FiFacebook,
  FiTwitter,
  FiCheckCircle,
} from "react-icons/fi";

import "../styles/contact.css";

type ContactForm = {
  name: string;
  email: string;
  program: string;
  message: string;
};

const initialForm: ContactForm = {
  name: "",
  email: "",
  program: "",
  message: "",
};

export default function Contact() {
  const [formData, setFormData] = useState<ContactForm>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent("New RUSH Membership Enquiry");

    const body = encodeURIComponent(
      `Name: ${formData.name}
Email: ${formData.email}
Program: ${formData.program}

Message:
${formData.message}`
    );

    window.location.href =
      `mailto:hello@rushathletics.com?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  return (
    <section className="rush-contact" id="contact">
      <div className="contact-hero">
        <span className="contact-eyebrow">
          07 / YOUR NEXT CHAPTER STARTS HERE
        </span>

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          READY
          <br />
          TO MAKE
          <br />
          <span>YOUR</span>
          <br />
          <span className="contact-highlight">MOVE?</span>
        </motion.h2>

        <p>
          Stop waiting for the perfect moment.
          Your journey starts with one decision.
          Let's make it happen.
        </p>

        <a href="#contact-form" className="contact-main-cta">
          LET'S GET MOVING
          <FiArrowUpRight aria-hidden="true" />
        </a>

        <div className="contact-decoration">R.</div>
      </div>

      <div className="contact-form-section" id="contact-form">
        <div className="contact-form-heading">
          <span>LET'S TALK FITNESS.</span>

          <h3>
            TAKE THE
            <br />
            <span>FIRST STEP.</span>
          </h3>

          <p>
            Tell us a little about yourself.
            We'll help you find the right place to start.
          </p>
        </div>

        <div className="contact-form-wrapper">
          {submitted ? (
            <div className="contact-success">
              <FiCheckCircle aria-hidden="true" />

              <h3>Your email draft is ready!</h3>

              <p>
                If your email application opened, review and send
                your enquiry to complete the process.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormData(initialForm);
                }}
              >
                SEND ANOTHER ENQUIRY
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="contact-input-group">
                <label htmlFor="name">YOUR NAME</label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input-group">
                <label htmlFor="email">EMAIL ADDRESS</label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input-group">
                <label htmlFor="program">WHAT INTERESTS YOU?</label>

                <select
                  id="program"
                  name="program"
                  value={formData.program}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose a program</option>
                  <option value="Strength & Conditioning">
                    Strength & Conditioning
                  </option>
                  <option value="HIIT & Cardio">HIIT & Cardio</option>
                  <option value="Yoga & Mobility">Yoga & Mobility</option>
                  <option value="Personal Training">
                    Personal Training
                  </option>
                  <option value="Membership">Membership</option>
                </select>
              </div>

              <div className="contact-input-group">
                <label htmlFor="message">TELL US MORE</label>

                <textarea
                  id="message"
                  name="message"
                  placeholder="What are your fitness goals?"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  required
                />
              </div>

              <button type="submit" className="contact-submit">
                SEND YOUR ENQUIRY
                <FiArrowUpRight aria-hidden="true" />
              </button>

              <p className="contact-form-note">
                Your next chapter starts with a conversation.
              </p>
            </form>
          )}
        </div>
      </div>

      <footer className="rush-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#" className="footer-logo">
              RUSH<span>.</span>
            </a>

            <p>
              More than a workout.
              A whole new relationship with movement.
            </p>
          </div>

          <div className="footer-column">
            <h4>EXPLORE</h4>
            <a href="#about">Our Story</a>
            <a href="#programs">Programs</a>
            <a href="#membership">Membership</a>
            <a href="#testimonials">Community</a>
          </div>

          <div className="footer-column">
            <h4>CONNECT</h4>
            <a href="mailto:hello@rushathletics.com">Email Us</a>
            <a href="#contact-form">Join RUSH</a>
            <a href="#contact">Get Started</a>
          </div>

          <div className="footer-column">
            <h4>FOLLOW US</h4>

            <div className="footer-socials">
              <a href="https://instagram.com" aria-label="Instagram">
                <FiInstagram aria-hidden="true" />
              </a>

              <a href="https://facebook.com" aria-label="Facebook">
                <FiFacebook aria-hidden="true" />
              </a>

              <a href="https://x.com" aria-label="X">
                <FiTwitter aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 RUSH ATHLETICS. ALL RIGHTS RESERVED.</span>
          <span>BUILT TO MOVE. DESIGNED TO INSPIRE.</span>

          <a href="#" aria-label="Back to top">
            BACK TO TOP
            <FiArrowUp aria-hidden="true" />
          </a>
        </div>
      </footer>
    </section>
  );
}
