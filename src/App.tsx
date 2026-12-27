
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Experience from "./components/Experience";
import Programs from "./components/Programs";
import Difference from "./components/Difference";
import Membership from "./components/Membership";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <main>
  <Hero />
  <Marquee />
  <Experience />
  <Programs />
  <Difference />
  <Membership />
  <Testimonials />
  <Contact />
</main>
    </>
  );
}

export default App;
