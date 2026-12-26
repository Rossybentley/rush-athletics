
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import "../styles/navbar.css";

const navLinks = [
  { name: "Programs", href: "#programs" },
  { name: "Our Story", href: "#about" },
  { name: "Membership", href: "#membership" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="rush-header">
      <nav className="rush-nav">
        <a href="#" className="rush-logo" onClick={closeMenu}>
          RUSH<span>.</span>
        </a>

        <div className="rush-nav-links">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href}>
              {link.name}
            </a>
          ))}
        </div>

        <a href="#membership" className="rush-nav-cta">
          JOIN THE CLUB <FiArrowUpRight />
        </a>

        <button
          className="rush-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="rush-mobile-menu"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08 }}
              >
                {link.name}
                <FiArrowUpRight />
              </motion.a>
            ))}

            <a
              href="#membership"
              className="rush-mobile-cta"
              onClick={closeMenu}
            >
              JOIN THE CLUB <FiArrowUpRight />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
