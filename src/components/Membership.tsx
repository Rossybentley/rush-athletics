import { motion } from "framer-motion";
import { FiArrowUpRight, FiCheck } from "react-icons/fi";
import "../styles/membership.css";

type MembershipPlan = {
  name: string;
  description: string;
  price: string;
  features: string[];
  featured?: boolean;
};

const plans: MembershipPlan[] = [
  {
    name: "STARTER",
    description: "A flexible way to get started.",
    price: "25,000",
    features: [
      "8 gym sessions monthly",
      "Access to strength training",
      "Locker room access",
      "Community membership",
    ],
  },
  {
    name: "UNLIMITED",
    description: "For regular training throughout the month.",
    price: "45,000",
    featured: true,
    features: [
      "Unlimited gym access",
      "All group fitness programs",
      "HIIT and cardio sessions",
      "Monthly fitness assessment",
      "Priority class booking",
    ],
  },
  {
    name: "ELITE",
    description: "More personal support for your goals.",
    price: "75,000",
    features: [
      "Everything in Unlimited",
      "4 personal training sessions",
      "Personal fitness plan",
      "Nutrition guidance",
      "Priority trainer access",
    ],
  },
];

type MembershipCardProps = {
  plan: MembershipPlan;
  index: number;
  onSelectPlan: (plan: string) => void;
};

function MembershipCard({ plan, index, onSelectPlan }: MembershipCardProps) {
  return (
    <motion.article
      className={`membership-card ${plan.featured ? "membership-featured" : ""}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
    >
      <div className="membership-card-top">
        <span className="membership-plan-name">{plan.name}</span>
        <p>{plan.description}</p>
      </div>

      <div className="membership-price">
        <span>₦</span>
        <strong>{plan.price}</strong>
        <small>/ MONTH</small>
      </div>

      <a
        href="#contact-form"
        className="membership-button"
        onClick={() => onSelectPlan(plan.name)}
      >
        ASK ABOUT {plan.name}
        <FiArrowUpRight aria-hidden="true" />
      </a>

      <div className="membership-divider" />
      <span className="membership-includes">INCLUDED</span>
      <ul>
        {plan.features.map((feature) => (
          <li key={feature}>
            <span className="membership-check">
              <FiCheck aria-hidden="true" />
            </span>
            {feature}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

type MembershipProps = {
  onSelectPlan: (plan: string) => void;
};

export default function Membership({ onSelectPlan }: MembershipProps) {
  return (
    <section className="rush-membership" id="membership" aria-labelledby="membership-title">
      <div className="membership-heading">
        <div>
          <span className="membership-eyebrow">MEMBERSHIP</span>
          <h2 id="membership-title">
            CHOOSE YOUR
            <br />
            <span>PLAN.</span>
          </h2>
        </div>
        <p>Compare plans and choose the access that works for you.</p>
      </div>

      <div className="membership-grid">
        {plans.map((plan, index) => (
          <MembershipCard
            key={plan.name}
            plan={plan}
            index={index}
            onSelectPlan={onSelectPlan}
          />
        ))}
      </div>
    </section>
  );
}
