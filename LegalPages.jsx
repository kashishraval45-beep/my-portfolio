import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { legalUpdated, projects, profile } from "../data/portfolioData";
import Reveal from "../components/Reveal";

const policySections = [
  {
    title: "Information you choose to share",
    paragraphs: [
      `If you contact ${profile.name} by email or use the contact form, your email application will prepare a message addressed to ${profile.email}. This website does not transmit or store form submissions. Any information you choose to send is received in the ordinary course of email correspondence.`,
      "Please avoid sending sensitive personal information unless it is necessary to your enquiry.",
    ],
  },
  {
    title: "Analytics, cookies & local storage",
    paragraphs: [
      "This portfolio does not currently use analytics, advertising cookies, or local storage to track visitors. Your browser may store basic technical data as part of normal website operation.",
      "If this changes, this policy will be updated to explain what is collected and why.",
    ],
  },
  {
    title: "Third-party services and links",
    paragraphs: [
      "The site loads typefaces from Google Fonts and links to external social platforms. Those services may receive technical information such as your IP address when your browser requests their content. Their own privacy policies govern that processing.",
      `External sites are provided for convenience; ${profile.name} is not responsible for their privacy practices or content.`,
    ],
  },
  {
    title: "Your choices and rights",
    paragraphs: [
      `You can choose not to contact the site, block third-party requests in your browser, or use the email link directly. Depending on where you live, you may have rights to access, correct, or request deletion of personal information shared with ${profile.name}. Contact ${profile.email} to make a request.`,
      "This site is a personal portfolio and does not knowingly collect information from children.",
    ],
  },
  {
    title: "Changes to this policy",
    paragraphs: ["This policy may be updated when the site or its practices change. The date at the top indicates the most recent revision."],
  },
];

const termsSections = [
  {
    title: "The work you see here",
    paragraphs: [
      `Unless stated otherwise, the writing, design, code, images, and other original material on this site belong to ${profile.name} or the credited rights holder and are protected by applicable intellectual-property laws.`,
      "Portfolio projects may include work created with clients or collaborators. Their names, marks, and work remain the property of their respective owners.",
    ],
  },
  {
    title: "Permitted use",
    paragraphs: [
      "You may browse and share links to this portfolio for personal, non-commercial reference. Please do not reproduce, adapt, distribute, or use portfolio work commercially without prior written permission from the relevant rights holder.",
      "To discuss permission or collaboration, contact " + profile.email + ".",
    ],
  },
  {
    title: "Acceptable use",
    paragraphs: [
      "Do not misuse this site, attempt to interfere with its operation, or use its content in a way that violates applicable law or another person's rights.",
      "The site is provided for general information and portfolio purposes, not as professional, legal, or technical advice.",
    ],
  },
  {
    title: "Availability and disclaimers",
    paragraphs: [
      "The portfolio is provided “as is” and may change or become unavailable without notice. While care is taken to keep information accurate, no guarantee is made that every item is current, complete, or error-free.",
      `To the extent permitted by law, ${profile.name} is not liable for losses arising from reliance on this site or from third-party websites linked here.`,
    ],
  },
  {
    title: "General terms",
    paragraphs: [
      `These terms are governed by the laws applicable where ${profile.name} operates, without regard to conflict-of-law rules. Any rights that cannot be limited by applicable law remain unaffected.`,
      "If any part of these terms is unenforceable, the remaining terms continue to apply. These terms may be updated from time to time; continued use of the site after an update means you accept the revised terms.",
    ],
  },
];

export function SitemapPage() {
  return (
    <main className="legal-page section-pad">
      <LegalMasthead index="DIRECTORY / 00" title={<>A map of<br /><em>the good stuff.</em></>} description="A little guide to what lives here, and where to find it." />
      <div className="sitemap-grid">
        <Reveal className="sitemap-group"><span className="mono">01 / ON THIS PAGE</span><h2>The portfolio</h2>{[
          ["Home", "/", "A hello, a point of view, and a small invitation."],
          ["About", "/#about", "A little context on how I think and work."],
          ["Selected work", "/#projects", "A few projects made with good people."],
          ["Capabilities", "/#skills", "The craft and curiosity I bring to a project."],
        ].map(([label, href, detail]) => <a className="sitemap-link" href={href} key={label}><span><strong>{label}</strong><small>{detail}</small></span><ArrowUpRight size={15} /></a>)}</Reveal>
        <Reveal className="sitemap-group" delay={0.1}><span className="mono">02 / SELECTED WORK</span><h2>Projects</h2>{projects.map((project) => <a className="sitemap-link" href="/#projects" key={project.id}><span><strong>{project.title}</strong><small>{project.category} · {project.year}</small></span><ArrowUpRight size={15} /></a>)}</Reveal>
        <Reveal className="sitemap-group" delay={0.18}><span className="mono">03 / THE USEFUL BITS</span><h2>Elsewhere</h2>{[
          ["Privacy policy", "/privacy-policy", "How this small site handles your information."],
          ["Terms & conditions", "/terms-and-conditions", "The ground rules for this portfolio."],
        ].map(([label, href, detail]) => <Link className="sitemap-link" to={href} key={label}><span><strong>{label}</strong><small>{detail}</small></span><ArrowUpRight size={15} /></Link>)}<a className="sitemap-link" href={`mailto:${profile.email}`}><span><strong>Get in touch</strong><small>A direct line to {profile.name}.</small></span><ArrowUpRight size={15} /></a></Reveal>
      </div>
    </main>
  );
}

export function PrivacyPolicyPage() {
  return <LegalPage index="THE USEFUL BITS / 01" title={<>Privacy,<br /><em>plainly.</em></>} description="A simple explanation of what happens to your information when you visit this portfolio." sections={policySections} />;
}

export function TermsPage() {
  return <LegalPage index="THE USEFUL BITS / 02" title={<>Terms of<br /><em>the visit.</em></>} description="A few clear ground rules for using this website and viewing the work." sections={termsSections} />;
}

function LegalPage({ index, title, description, sections }) {
  return (
    <main className="legal-page section-pad">
      <LegalMasthead index={index} title={title} description={description} />
      <div className="legal-updated mono">LAST UPDATED · {legalUpdated.toUpperCase()}</div>
      <div className="legal-content">{sections.map((section, index) => <Reveal className="legal-section" key={section.title} delay={index * 0.04}><span className="mono">0{index + 1}</span><div><h2>{section.title}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></Reveal>)}</div>
    </main>
  );
}

function LegalMasthead({ index, title, description }) {
  return <div className="legal-masthead"><Link to="/" className="back-home"><ArrowLeft size={14} /> Back to the portfolio</Link><Reveal><span className="section-index mono">{index}</span><h1>{title}</h1><p>{description}</p></Reveal></div>;
}

export function NotFoundPage() {
  return <main className="not-found section-pad"><span className="mono">404 / NOT QUITE</span><h1>Looks like this<br /><em>isn't the place.</em></h1><p>Maybe the link wandered off. Let&apos;s get you back to something good.</p><Link className="button button-dark" to="/">Back to the portfolio <ArrowUpRight size={15} /></Link></main>;
}
