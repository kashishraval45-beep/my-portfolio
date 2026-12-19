export const profile = {
  name: "Kashish Rawal",
  role: "Independent designer & front-end developer",
  location: "Brooklyn, NY · Working everywhere",
  email: "hello@maraellis.studio",
  availability: "Available for select projects",
  intro:
    "I turn thoughtful ideas into digital experiences that feel as good as they work — considered in every detail, built to last.",
};

export const projects = [
  {
    id: "fieldnotes",
    number: "01",
    title: "Fieldnotes",
    subtitle: "A slower kind of shopping",
    category: "Web Apps",
    year: "2025",
    color: "#F2D8E4",
    accent: "#9D4268",
    visual: "field",
    description:
      "A commerce experience for a small-batch maker collective, designed to make provenance feel tangible and buying feel considered.",
    role: "Product design, art direction, front-end development",
    architecture: "Custom React storefront with a modular editorial CMS and lightweight product filtering.",
    outcome: "A quieter, story-led shop that makes the people behind each object part of the purchase.",
    stack: ["React", "Shopify", "Motion", "Figma"],
    featured: true,
  },
  {
    id: "common-ground",
    number: "02",
    title: "Common Ground",
    subtitle: "A place for better conversations",
    category: "UI / Motion",
    year: "2025",
    color: "#EBC4D5",
    accent: "#74304F",
    visual: "common",
    description:
      "A warm, welcoming identity and digital home for a neighborhood listening room and its changing program of events.",
    role: "Visual identity, interaction design, creative development",
    architecture: "Responsive event calendar with accessible motion and an editorial content system.",
    outcome: "A distinct community voice carried consistently from the first visit through event sign-up.",
    stack: ["React", "Framer Motion", "CSS", "Figma"],
    featured: true,
  },
  {
    id: "goodmeasure",
    number: "03",
    title: "Good Measure",
    subtitle: "Make the numbers mean something",
    category: "Systems",
    year: "2024",
    color: "#F4E2E9",
    accent: "#8D4566",
    visual: "measure",
    description:
      "A clear, human-centered dashboard that helps independent food producers understand their environmental footprint.",
    role: "Product strategy, interface design, front-end development",
    architecture: "A component-led React dashboard with accessible charts and reusable data visualizations.",
    outcome: "Turned a dense set of operational metrics into a practical tool for everyday decisions.",
    stack: ["React", "TypeScript", "D3", "Storybook"],
    featured: false,
  },
  {
    id: "still-life",
    number: "04",
    title: "Still Life",
    subtitle: "Objects with a story to tell",
    category: "Web Apps",
    year: "2024",
    color: "#E7C8D6",
    accent: "#A13C68",
    visual: "still",
    description:
      "An image-led portfolio and journal for a ceramic artist whose work sits somewhere between useful and precious.",
    role: "Art direction, website design, development",
    architecture: "A flexible, performance-minded portfolio with an image-first publishing workflow.",
    outcome: "A simple digital gallery that gives the work room to breathe across every screen.",
    stack: ["React", "Sanity", "CSS", "Figma"],
    featured: false,
  },
];

export const projectFilters = ["All", "Web Apps", "UI / Motion", "Systems"];

export const aboutTabs = {
  Approach: {
    eyebrow: "How I work",
    title: "Good work starts with good questions.",
    copy:
      "I bring design and development into the same conversation early. That means fewer hand-offs, more useful experiments, and digital details that feel intentional instead of decorative.",
    note: "Curiosity first. Craft all the way through.",
  },
  Experience: {
    eyebrow: "A few chapters",
    title: "Independent by nature, collaborative by choice.",
    copy:
      "Over the past eight years I've partnered with small teams, independent founders, and established studios to shape identities and build digital products with care.",
    note: "2018 — now · Independent design & development",
  },
  Now: {
    eyebrow: "At the moment",
    title: "Making room for the right next thing.",
    copy:
      "Currently exploring more tactile interfaces, collecting printed ephemera, and working with a few thoughtful teams on what comes next.",
    note: "Brooklyn based · Open to select collaborations",
  },
};

export const skillGroups = [
  {
    name: "Frontend",
    intro: "Turning well-considered systems into fast, accessible interfaces.",
    skills: [
      { name: "React", note: "Component systems, product interfaces, and thoughtful state." },
      { name: "JavaScript", note: "Modern, maintainable interactions with progressive enhancement." },
      { name: "CSS", note: "Responsive layouts, design systems, and the details between breakpoints." },
      { name: "Accessibility", note: "Keyboard-first interaction, semantics, and inclusive defaults." },
    ],
  },
  {
    name: "Motion & UI",
    intro: "Movement with purpose: a little character, never a barrier.",
    skills: [
      { name: "Interaction design", note: "Clear feedback and useful transitions from first click to last." },
      { name: "Framer Motion", note: "Orchestrated motion, shared layouts, and scroll-aware moments." },
      { name: "Prototyping", note: "Quick experiments to make an idea tangible before it gets expensive." },
      { name: "Art direction", note: "A coherent visual world, from type choices to the smallest surface." },
    ],
  },
  {
    name: "Tooling",
    intro: "A practical toolkit for collaborative, durable work.",
    skills: [
      { name: "Figma", note: "Exploration, interface systems, and useful handoff documentation." },
      { name: "Git", note: "Small, reviewable changes and a healthy collaborative workflow." },
      { name: "Shopify", note: "Commerce experiences that put products and their makers first." },
      { name: "Storybook", note: "Shared component libraries with real-world states and examples." },
    ],
  },
];

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Are.na", href: "https://www.are.na/" },
];

export const legalUpdated = "December 15, 2026";
