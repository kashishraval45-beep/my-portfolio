import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, X } from "lucide-react";
import { profile, socials } from "../data/portfolioData";

export default function ContactModal({ open, onClose }) {
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("modal-open");
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("modal-open");
      setFeedback("");
    };
  }, [open, onClose]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setFeedback("Email copied to clipboard.");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setFeedback("Clipboard access is unavailable. You can select the email address above to copy it.");
    }
  };

  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `${data.get("topic")} enquiry from ${data.get("name")}`;
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Topic: ${data.get("topic")}`,
      "",
      data.get("message"),
    ].join("\n");
    setFeedback("Your email app should open with your message ready to send.");
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="modal-backdrop contact-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
          <motion.section className="contact-drawer" role="dialog" aria-modal="true" aria-labelledby="contact-title" initial={{ x: "8%", opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: "5%", opacity: 0 }} transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}>
            <div className="drawer-top"><span className="mono">A GOOD PLACE TO START</span><button className="icon-button" onClick={onClose} aria-label="Close contact form"><X size={20} /></button></div>
            <p className="eyebrow">Have something in mind?</p>
            <h2 id="contact-title">Let&apos;s make<br /><em>it matter.</em></h2>
            <div className="contact-email-row"><a href={`mailto:${profile.email}`}>{profile.email}</a><button onClick={copyEmail} className="copy-button" aria-label="Copy email address">{copied ? <Check size={16} /> : <Copy size={16} />}</button></div>
            <form className="contact-form" onSubmit={submit}>
              <label>Your name<input name="name" autoComplete="name" required maxLength="100" placeholder="How should I address you?" /></label>
              <label>Your email<input name="email" type="email" autoComplete="email" required maxLength="254" placeholder="you@somewhere.com" /></label>
              <label>What are you thinking?
                <select name="topic" defaultValue="" required>
                  <option value="" disabled>Choose a project type</option>
                  <option>Website or digital product</option>
                  <option>Identity and art direction</option>
                  <option>Creative development</option>
                  <option>Something else</option>
                </select>
              </label>
              <label>A little more about it<textarea name="message" rows="3" required maxLength="3000" placeholder="A few details, a rough timeline, anything useful..." /></label>
              <button className="button button-dark form-submit" type="submit">Prepare an email <ArrowUpRight size={16} /></button>
              <p className="form-note">This form opens your email app; nothing is sent or stored on this site.</p>
              <p className="form-feedback" aria-live="polite">{feedback}</p>
            </form>
            <div className="contact-socials">{socials.map(({ label, href }) => <a href={href} target="_blank" rel="noreferrer" key={label}>{label} <ArrowUpRight size={12} /></a>)}</div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
