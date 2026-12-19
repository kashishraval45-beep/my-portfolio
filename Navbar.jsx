import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { profile } from "../data/portfolioData";
import logo from "../../logo.png";

const links = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
];

export default function Navbar({ onContact }) {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let scrollEndTimer;
    const handleScroll = () => {
      setIsScrolling(true);
      window.clearTimeout(scrollEndTimer);
      scrollEndTimer = window.setTimeout(() => setIsScrolling(false), 180);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.clearTimeout(scrollEndTimer);
    };
  }, []);

  useEffect(() => {
    if (location.pathname !== "/") {
      setActive("");
      return undefined;
    }
    const sections = links.map(({ id }) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort(
          (a, b) => b.intersectionRatio - a.intersectionRatio,
        )[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-22% 0px -58% 0px", threshold: [0, 0.15, 0.35, 0.6] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [location.pathname]);

  const goToSection = (id) => {
    setMenuOpen(false);
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 80);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const contact = () => {
    setMenuOpen(false);
    onContact();
  };

  return (
    <header className="nav-wrap">
      <motion.nav
        layout
        className={`island ${menuOpen ? "island-open" : ""} ${isScrolling && !menuOpen ? "island-scrolling" : ""}`}
        aria-label="Main navigation"
        transition={{ type: "spring", stiffness: 360, damping: 30 }}
      >
        <Link className="island-brand" to="/" aria-label={`${profile.name}, home`} onClick={() => setActive("home")}>
          <img className="brand-logo" src={logo} alt="" />
          <span className="brand-monogram" aria-hidden="true">k.</span>
        </Link>

        <div className="island-links">
          {links.map(({ label, id }) => (
            <button className={`nav-link ${active === id ? "nav-link-active" : ""}`} key={id} onClick={() => goToSection(id)}>
              {active === id && <motion.span className="nav-active-bg" layoutId="nav-active" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="island-actions">
          <span className="availability"><i /> <span>Available</span></span>
          <button className="nav-contact" onClick={contact}>Let&apos;s talk <ArrowUpRight size={14} /></button>
        </div>
        <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
        <AnimatePresence>
          {menuOpen && (
            <motion.div className="mobile-menu" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.28 }}>
              {links.map(({ label, id }, index) => (
                <motion.button key={id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.035 }} onClick={() => goToSection(id)}>
                  <span className="mono">0{index + 1}</span>{label}
                </motion.button>
              ))}
              <button className="mobile-contact" onClick={contact}>Get in touch <ArrowUpRight size={16} /></button>
              <p>{profile.location}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
