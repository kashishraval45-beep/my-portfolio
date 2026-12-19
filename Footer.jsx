import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { profile, socials } from "../data/portfolioData";
import logo from "../../logo.png";

export default function Footer({ onContact }) {
  return (
    <footer className="site-footer">
      <div className="footer-cta">
        <div><p className="eyebrow">The next good thing starts somewhere</p><h2>Have a good one<br /><em>in mind?</em></h2></div>
        <button className="footer-contact" onClick={onContact}>Tell me about it <ArrowRight size={18} /></button>
      </div>
      <div className="footer-main">
        <div className="footer-brand"><Link to="/" className="footer-logo"><img src={logo} alt={profile.name} /></Link><p>{profile.role}.<br />Thoughtful by design, useful by nature.</p></div>
        <div className="footer-col"><span className="mono">EXPLORE</span><a href="/#about">About</a><a href="/#projects">Selected work</a><a href="/#skills">Capabilities</a></div>
        <div className="footer-col"><span className="mono">ELSEWHERE</span>{socials.map(({ label, href }) => <a href={href} target="_blank" rel="noreferrer" key={label}>{label} <ArrowUpRight size={12} /></a>)}</div>
        <div className="footer-col"><span className="mono">THE SMALL PRINT</span><Link to="/sitemap">Sitemap</Link><Link to="/privacy-policy">Privacy policy</Link><Link to="/terms-and-conditions">Terms & conditions</Link></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {profile.name}. Made with intention.</span><span className="mono">BROOKLYN, NY · {profile.availability.toUpperCase()}</span></div>
    </footer>
  );
}
