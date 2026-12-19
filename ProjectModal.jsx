import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { profile } from "../data/portfolioData";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("modal-open");
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("modal-open");
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
          <motion.section className="project-drawer" role="dialog" aria-modal="true" aria-labelledby="project-title" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
            <div className="drawer-top"><span className="mono">{project.number} / SELECTED WORK</span><button className="icon-button" onClick={onClose} aria-label="Close project details"><X size={20} /></button></div>
            <div className={`project-visual project-visual-${project.visual} drawer-visual`} style={{ "--project-bg": project.color, "--project-accent": project.accent }}>
              <ProjectArtwork visual={project.visual} title={project.title} />
            </div>
            <div className="drawer-title-row">
              <div><p className="eyebrow">{project.category} · {project.year}</p><h2 id="project-title">{project.title}</h2><p>{project.subtitle}</p></div>
              <span className="mono drawer-number">{project.number}</span>
            </div>
            <p className="drawer-description">{project.description}</p>
            <div className="drawer-details">
              <div><span className="mono">MY ROLE</span><p>{project.role}</p></div>
              <div><span className="mono">BUILT WITH</span><div className="tag-row">{project.stack.map((item) => <span className="skill-tag" key={item}>{item}</span>)}</div></div>
              <div><span className="mono">THE APPROACH</span><p>{project.architecture}</p></div>
              <div><span className="mono">THE OUTCOME</span><p>{project.outcome}</p></div>
            </div>
            <a className="text-link" href={`mailto:${profile.email}?subject=${encodeURIComponent(`Tell me about ${project.title}`)}`}>Ask about this project <ArrowUpRight size={16} /></a>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ProjectArtwork({ visual, title }) {
  return (
    <div className={`artwork artwork-${visual}`} aria-label={`${title} project artwork`} role="img">
      {visual === "field" && <><span className="art-sun" /><span className="art-leaf leaf-one" /><span className="art-leaf leaf-two" /><span className="art-word">FIELD<br /><em>notes</em></span><span className="art-caption">OBJECTS FOR THE EVERYDAY</span></>}
      {visual === "common" && <><span className="common-disc" /><span className="common-ring" /><span className="art-word common-word">common<br /><em>ground</em></span><span className="art-caption">ROOM FOR EVERY VOICE</span></>}
      {visual === "measure" && <><span className="measure-sun" /><span className="measure-grid" /><span className="measure-word">good<br /><em>measure</em></span><span className="measure-stat">+24%<small>BETTER BY DESIGN</small></span></>}
      {visual === "still" && <><span className="still-vase" /><span className="still-shadow" /><span className="still-word">still life</span><span className="art-caption">FORM · FUNCTION · FEELING</span></>}
    </div>
  );
}
