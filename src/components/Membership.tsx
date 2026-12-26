
import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiCheck,
  FiZap,
} from "react-icons/fi";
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
    description: "Your first step towards a stronger you.",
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
    description: "For those ready to make movement a lifestyle.",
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
    description: "A more personal approach to your fitness goals.",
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

function MembershipCard({
  plan,
  index,
}: {
  plan: MembershipPlan;
  index: number;
}) {
  return (
    <motion.article
      className={`membership-card ${
        plan.featured ? "membership-featured" : ""
      }`}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
    >
      {plan.featured && (
        <div className="membership-popular">
          <FiZap aria-hidden="true" />
          MOST POPULAR
        </div>
      )}

      <div className="membership-card-top">
        <span className="membership-plan-name">
          {plan.name}
        </span>

        <p>{plan.description}</p>
      </div>

      <div className="membership-price">
        <span>₦</span>
        <strong>{plan.price}</strong>
        <small>/ MONTH</small>
      </div>

      <a
        href="#contact"
        className="membership-button"
      >
        CHOOSE {plan.name}
        <FiArrowUpRight aria-hidden="true" />
      </a>

      <div className="membership-divider" />

      <span className="membership-includes">
        WHAT'S INCLUDED
      </span>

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

export default function Membership() {
  return (
    <section className="rush-membership" id="membership">

      <div className="membership-heading">
        <div>
          <span className="membership-eyebrow">
            05 / YOUR NEXT MOVE
          </span>

          <h2>
            INVEST IN
            <br />
            <span>YOURSELF.</span>
          </h2>
        </div>

        <p>
          Your fitness journey deserves the right
          environment. Find a membership that
          matches your goals and start moving.
        </p>
      </div>

      <div className="membership-grid">
        {plans.map((plan, index) => (
          <MembershipCard
            key={plan.name}
            plan={plan}
            index={index}
          />
        ))}
      </div>

      <div className="membership-footer">
        <span>YOUR JOURNEY. YOUR RULES.</span>

        <a href="#contact">
          READY TO GET STARTED?
          <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>

    </section>
  );
}
