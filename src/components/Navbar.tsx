import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import "../styles/navbar.css";

const navLinks = [
  { name: "Programs", href: "#programs" },
  { name: "Membership", href: "#membership" },
  { name: "Why RUSH", href: "#why-rush" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="rush-header">
      <nav className="rush-nav" aria-label="Main navigation">
        <a
          href="#top"
          className="rush-logo"
          onClick={closeMenu}
          aria-label="RUSH home"
        >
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
          VIEW MEMBERSHIPS <FiArrowUpRight aria-hidden="true" />
        </a>

        <button
          type="button"
          className="rush-menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="rush-mobile-menu"
        >
          {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="rush-mobile-menu"
            className="rush-mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
          >
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} onClick={closeMenu}>
                {link.name}
                <FiArrowUpRight aria-hidden="true" />
              </a>
            ))}
            <a href="#membership" className="rush-mobile-cta" onClick={closeMenu}>
              VIEW MEMBERSHIPS <FiArrowUpRight aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
