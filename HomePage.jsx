import { useMemo, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, MoveUpRight } from "lucide-react";
import { aboutTabs, profile, projects, projectFilters, skillGroups } from "../data/portfolioData";
import Reveal from "../components/Reveal";
import ProjectModal, { ProjectArtwork } from "../components/ProjectModal";

const roles = ["designer", "developer", "thought partner"];

export default function HomePage({ onContact }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [aboutTab, setAboutTab] = useState("Approach");
  const [filter, setFilter] = useState("All");
  const [activeSkill, setActiveSkill] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 650], [0, 115]);

  const visibleProjects = useMemo(() => projects.filter((project) => {
    const categoryMatch = filter === "All" || project.category === filter;
    const skillMatch = !activeSkill || project.stack.some((skill) => skill.toLowerCase() === activeSkill.toLowerCase());
    return categoryMatch && skillMatch;
  }), [filter, activeSkill]);

  const chooseFilter = (value) => {
    setFilter(value);
    setActiveSkill("");
  };

  return (
    <main>
      <section id="home" className="hero-section section-pad">
        <motion.div className="hero-ornament" style={{ y: heroY }} aria-hidden="true">✳</motion.div>
        <div className="hero-meta mono"><span>INDEPENDENT CREATIVE PRACTICE</span><span>EST. 2018 · BK, NY</span></div>
        <div className="hero-grid">
          <div className="hero-copy">
            <motion.p className="eyebrow hero-eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15 }}>A small studio of one, open to good company</motion.p>
            <motion.h1 initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.13, delayChildren: 1.05 } } }}>
              <motion.span variants={{ hidden: { opacity: 0, y: 38 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }}>The internet</motion.span>
              <motion.span variants={{ hidden: { opacity: 0, y: 38 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }}>could use a</motion.span>
              <motion.span className="hero-last-line" variants={{ hidden: { opacity: 0, y: 38 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }}><em>human touch.</em><sup>✳</sup></motion.span>
            </motion.h1>
            <motion.p className="hero-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.72, duration: 0.65 }}>{profile.intro}</motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9 }}>
              <button className="button button-dark" onClick={onContact}>Start a conversation <ArrowUpRight size={16} /></button>
              <button className="button button-text" onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>See selected work <ArrowRight size={15} /></button>
            </motion.div>
          </div>
          <motion.div className="hero-art-wrap" style={{ y: heroY }}>
            <motion.div className="hero-art" initial={{ opacity: 0, rotate: 2, scale: 0.96 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} transition={{ delay: 1.25, duration: 0.95, ease: [0.22, 1, 0.36, 1] }} onPointerMove={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              event.currentTarget.style.setProperty("--tilt-x", `${((event.clientY - rect.top) / rect.height - 0.5) * -5}deg`);
              event.currentTarget.style.setProperty("--tilt-y", `${((event.clientX - rect.left) / rect.width - 0.5) * 5}deg`);
            }} onPointerLeave={(event) => {
              event.currentTarget.style.setProperty("--tilt-x", "0deg");
              event.currentTarget.style.setProperty("--tilt-y", "0deg");
            }}>
              <div className="hero-art-top mono"><span>THE HUMAN<br />CONDITION®</span><span>NO. 001<br />DIGITAL OBJECT</span></div>
              <div className="hero-sculpture"><span className="sculpture-shadow" /><span className="sculpture-orb" /><span className="sculpture-stem" /><span className="sculpture-base" /></div>
              <div className="hero-art-bottom"><span>DESIGN THAT<br />FEELS LIKE SOMETHING.</span><button className="role-switch" onClick={() => setRoleIndex((value) => (value + 1) % roles.length)} aria-label="Change role">
                <span>Currently being a</span><strong>{roles[roleIndex]}</strong><MoveUpRight size={13} />
              </button></div>
            </motion.div>
            <motion.div className="hero-sticker" initial={{ scale: 0, rotate: -25 }} animate={{ scale: 1, rotate: 10 }} transition={{ delay: 2, type: "spring", stiffness: 180, damping: 12 }}>GOOD<br />THINGS<br /><em>take care.</em></motion.div>
          </motion.div>
        </div>
        <div className="hero-bottom mono"><span>SCROLL A LITTLE, STAY A WHILE</span><ArrowDown size={14} /><span>01 — 04</span></div>
      </section>

      <section id="about" className="about-section section-pad">
        <div className="section-heading">
          <Reveal><span className="section-index mono">01 / A LITTLE ABOUT ME</span><h2>Small details.<br /><em>Big feelings.</em></h2></Reveal>
          <Reveal delay={0.12}><p className="section-aside">The best digital work doesn't ask for attention. It earns a little affection, then makes itself genuinely useful.</p></Reveal>
        </div>
        <div className="about-content">
          <Reveal className="about-image-card"><div className="about-still-life"><span className="about-sun" /><span className="about-vase" /><span className="about-book book-one" /><span className="about-book book-two" /><span className="about-image-note mono">A STUDY IN<br />SLOWER THINGS</span></div><p className="image-caption mono">A FEW FAVOURITE THINGS · 40°41' N</p></Reveal>
          <Reveal className="about-copy" delay={0.1}>
            <p className="about-lede">I&apos;m {profile.name} — a designer who codes, a developer who cares about the details.</p>
            <p className="body-copy">I work with good people to make useful, considered digital things. The kind that are clear without being cold, expressive without getting in the way, and built with enough care to stay useful.</p>
            <div className="about-tabs" role="tablist" aria-label={`More about ${profile.name}`}>
              {Object.keys(aboutTabs).map((tab) => <button key={tab} role="tab" aria-selected={aboutTab === tab} className={aboutTab === tab ? "tab-active" : ""} onClick={() => setAboutTab(tab)}>{aboutTab === tab && <motion.span layoutId="about-tab" className="tab-indicator" />}{tab}</button>)}
            </div>
            <AnimatePresence mode="wait">
              <motion.div className="about-tab-panel" key={aboutTab} role="tabpanel" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22 }}>
                <span className="eyebrow">{aboutTabs[aboutTab].eyebrow}</span><h3>{aboutTabs[aboutTab].title}</h3><p>{aboutTabs[aboutTab].copy}</p><span className="mono about-note">{aboutTabs[aboutTab].note}</span>
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>
        <Reveal className="marquee-row"><div className="marquee mono"><span>THOUGHTFUL BY DESIGN ✳ USEFUL BY NATURE ✳ BUILT TO LAST ✳ </span><span aria-hidden="true">THOUGHTFUL BY DESIGN ✳ USEFUL BY NATURE ✳ BUILT TO LAST ✳ </span></div></Reveal>
      </section>

      <section id="projects" className="projects-section section-pad">
        <div className="section-heading projects-heading">
          <Reveal><span className="section-index mono">02 / SELECTED WORK</span><h2>Made with<br /><em>good people.</em></h2></Reveal>
          <Reveal delay={0.12}><p className="section-aside">A handful of collaborations, each with its own question, character, and reason to exist.</p></Reveal>
        </div>
        <div className="project-toolbar">
          <div className="filter-row" role="group" aria-label="Filter projects">
            {projectFilters.map((item) => <button key={item} className={`filter-pill ${filter === item && !activeSkill ? "filter-active" : ""}`} onClick={() => chooseFilter(item)}>{filter === item && !activeSkill && <motion.span layoutId="project-filter" className="filter-indicator" />}{item}</button>)}
          </div>
          {activeSkill && <button className="skill-filter-clear" onClick={() => setActiveSkill("")}>Showing {activeSkill} <span>× Clear</span></button>}
        </div>
        <motion.div layout className="project-grid">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => (
              <motion.button layout key={project.id} className={`project-card ${index % 2 === 1 ? "project-card-offset" : ""}`} onClick={() => setSelectedProject(project)} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.35 }}>
                <div className={`project-visual project-visual-${project.visual}`} style={{ "--project-bg": project.color, "--project-accent": project.accent }}>
                  <ProjectArtwork visual={project.visual} title={project.title} />
                  <span className="project-open"><ArrowUpRight size={19} /></span>
                  <span className="project-art-index mono">{project.number} / {project.year}</span>
                </div>
                <div className="project-card-info"><div><h3>{project.title}</h3><p>{project.subtitle}</p></div><span className="project-category mono">{project.category.toUpperCase()}</span></div>
              </motion.button>
            ))}
          </AnimatePresence>
          {visibleProjects.length === 0 && <p className="empty-projects">No projects tagged with that skill yet. <button onClick={() => setActiveSkill("")}>Show all work</button></p>}
        </motion.div>
        <div className="projects-footnote mono"><span>04 SELECTED PROJECTS</span><span>MORE GOOD WORK IN THE MAKING ↗</span></div>
      </section>

      <section id="skills" className="skills-section section-pad">
        <div className="section-heading">
          <Reveal><span className="section-index mono">03 / THINGS I BRING</span><h2>Range with<br /><em>a point of view.</em></h2></Reveal>
          <Reveal delay={0.12}><p className="section-aside">A useful mix of craft and curiosity, brought together around the problem — not the tool.</p></Reveal>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group, index) => <Reveal className="skill-group" key={group.name} delay={index * 0.08}>
            <div className="skill-group-header"><span className="mono">0{index + 1}</span><h3>{group.name}</h3><ArrowUpRight size={15} /></div>
            <p className="skill-group-intro">{group.intro}</p>
            <div className="skill-list">{group.skills.map((skill) => <button key={skill.name} className={`skill-item ${activeSkill === skill.name ? "skill-item-active" : ""}`} onClick={() => {
              setActiveSkill(activeSkill === skill.name ? "" : skill.name);
              setFilter("All");
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }} title={`Filter projects using ${skill.name}`}>
              <span className="skill-tag">{skill.name}</span><span className="skill-note">{skill.note}</span><ArrowUpRight size={13} />
            </button>)}</div>
          </Reveal>)}
        </div>
        <Reveal className="skills-note"><span className="mono">A GOOD COLLABORATOR, TOO</span><p>Clear communication, kind feedback, and a shared belief that the details are worth getting right.</p></Reveal>
      </section>

      <section className="home-contact section-pad">
        <Reveal><p className="section-index mono">A SMALL INVITATION</p><h2>Make something<br /><em>worth caring about.</em></h2><p className="home-contact-copy">If you have a good question, a generous ambition, or a project with room for thought — I&apos;d like to hear about it.</p><button className="button button-light" onClick={onContact}>Tell me what you&apos;re thinking <ArrowUpRight size={16} /></button></Reveal>
        <span className="contact-spark contact-spark-one">✳</span><span className="contact-spark contact-spark-two">✳</span>
      </section>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </main>
  );
}
