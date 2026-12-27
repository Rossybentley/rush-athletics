import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";
import "../styles/contact.css";

type ContactForm = {
  name: string;
  email: string;
  program: string;
  message: string;
};

type ContactProps = {
  selectedProgram: string;
  selectedPlan: string;
};

const initialForm: ContactForm = {
  name: "",
  email: "",
  program: "",
  message: "",
};

export default function Contact({ selectedProgram, selectedPlan }: ContactProps) {
  const [formData, setFormData] = useState<ContactForm>(initialForm);
  const [emailDraftCreated, setEmailDraftCreated] = useState(false);

  useEffect(() => {
    if (!selectedProgram) return;
    setFormData((previous) => ({ ...previous, program: selectedProgram }));
  }, [selectedProgram]);

  useEffect(() => {
    if (selectedPlan && !selectedProgram) {
      setFormData((previous) => ({ ...previous, program: "Membership" }));
    }
  }, [selectedPlan, selectedProgram]);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent("RUSH Athletics enquiry");
    const body = encodeURIComponent(
      `Name: ${formData.name}
Email: ${formData.email}
Programme: ${formData.program}
Membership plan: ${selectedPlan || "Not selected"}

Message:
${formData.message}`
    );

    window.location.href =
      `mailto:hello@rushathletics.com?subject=${subject}&body=${body}`;
    setEmailDraftCreated(true);
  };

  const resetForm = () => {
    setEmailDraftCreated(false);
    setFormData({ ...initialForm, program: selectedProgram || (selectedPlan ? "Membership" : "") });
  };

  return (
    <section className="rush-contact" id="contact">
      <div className="contact-hero">
        <span className="contact-eyebrow">CONTACT RUSH</span>
        <h2>READY TO JOIN RUSH?</h2>
        <p>Ask us about a membership or training programme.</p>
        <a href="#contact-form" className="contact-main-cta">
          MAKE AN ENQUIRY <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>

      <div className="contact-form-section" id="contact-form">
        <div className="contact-form-heading">
          <span>ENQUIRY</span>
          <h3>HOW CAN WE <span>HELP?</span></h3>
          <p>Send us your details and what you would like to know.</p>
        </div>

        <div className="contact-form-wrapper">
          {emailDraftCreated ? (
            <div className="contact-success" role="status" aria-live="polite">
              <FiCheckCircle aria-hidden="true" />
              <h3>Continue in your email app</h3>
              <p>
                Your email app should open with this enquiry filled in. Review it and press Send to complete your enquiry. Your message has not been sent yet.
              </p>
              <p>
                Didn't open? Email <a href="mailto:hello@rushathletics.com">hello@rushathletics.com</a> instead.
              </p>
              <button type="button" onClick={resetForm}>CREATE ANOTHER ENQUIRY</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {selectedPlan && (
                <p className="contact-selection" aria-live="polite">
                  Selected membership: <strong>{selectedPlan}</strong>
                </p>
              )}

              <div className="contact-input-group">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input-group">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-input-group">
                <label htmlFor="program">What are you interested in?</label>
                <select
                  id="program"
                  name="program"
                  value={formData.program}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose an option</option>
                  <option value="Strength & Conditioning">Strength & Conditioning</option>
                  <option value="HIIT & Cardio">HIIT & Cardio</option>
                  <option value="Yoga & Mobility">Yoga & Mobility</option>
                  <option value="Personal Training">Personal Training</option>
                  <option value="Membership">Membership</option>
                </select>
              </div>

              <div className="contact-input-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  required
                />
              </div>

              <button type="submit" className="contact-submit">
                OPEN EMAIL DRAFT <FiArrowUpRight aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>

      <footer className="rush-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#top" className="footer-logo">RUSH<span>.</span></a>
            <p>Fitness in motion.</p>
          </div>

          <div className="footer-column">
            <h4>EXPLORE</h4>
            <a href="#programs">Programs</a>
            <a href="#membership">Membership</a>
            <a href="#why-rush">Why RUSH</a>
          </div>

          <div className="footer-column">
            <h4>CONTACT</h4>
            <a href="mailto:hello@rushathletics.com">hello@rushathletics.com</a>
            <a href="#contact-form">Make an enquiry</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} RUSH ATHLETICS.</span>
          <a href="#top" aria-label="Back to top">
            BACK TO TOP <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </footer>
    </section>
  );
}
