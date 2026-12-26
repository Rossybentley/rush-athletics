
import "../styles/marquee.css";

const messages = [
  "MOVE DIFFERENT",
  "STAY UNSTOPPABLE",
  "GET STRONGER",
  "NO LIMITS",
];

export default function Marquee() {
  return (
    <section className="rush-marquee" aria-label="Our fitness philosophy">
      <div className="marquee-track">
        {[1, 2].map((copy) => (
          <div
            className="marquee-group"
            key={copy}
            aria-hidden={copy === 2}
          >
            {messages.map((message) => (
              <div className="marquee-item" key={message}>
                <span>{message}</span>
                <span className="marquee-star">✳</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
