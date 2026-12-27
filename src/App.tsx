import { useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Programs from "./components/Programs";
import Difference from "./components/Difference";
import Membership from "./components/Membership";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";

import "./App.css";
import "./styles/direction-b.css";

function App() {
  const [selectedProgram, setSelectedProgram] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("");

  const handleProgramSelect = (program: string) => {
    setSelectedProgram(program);
    setSelectedPlan("");
  };

  const handlePlanSelect = (plan: string) => {
    setSelectedPlan(plan);
    setSelectedProgram("");
  };

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <Programs onSelectProgram={handleProgramSelect} />
        <Membership onSelectPlan={handlePlanSelect} />
        <Difference />
        <Testimonials />
        <Contact
          selectedProgram={selectedProgram}
          selectedPlan={selectedPlan}
        />
      </main>
    </MotionConfig>
  );
}

export default App;
