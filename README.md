# Mara Ellis — Portfolio

A responsive editorial portfolio built with React, React Router, Tailwind CSS, and Framer Motion.

## Run locally

Requires Node.js 18 or newer.

```sh
npm install
npm run dev
```

Vite prints the local development URL after startup. To create and preview a production build:

```sh
npm run build
npm run preview
```

## Customize

- Update the sample profile, project case studies, skills, and social links in `src/data/portfolioData.js`.
- The contact form validates in the browser and prepares an email in the visitor's email app; it does not transmit or store submissions. Replace this behavior with a server-side form endpoint if you need direct submission.
- The sitemap, privacy policy, and terms are separate React Router routes. Review and adapt the policy copy to your actual services and jurisdiction before publishing.

## Visual system

- **Bone** (`#F5F1E8`) gives the page a warm, paper-like ground; **ink** (`#22211D`) keeps text crisp; **brick** (`#A43E25`) is a restrained, high-contrast accent; **olive** (`#626B45`) is used sparingly for status details. Hairline rules, a subtle grain overlay, and generous spacing give the interface an editorial studio feel.
- **Instrument Serif** carries expressive headlines, **DM Sans** handles readable interface and body copy, and **JetBrains Mono** is reserved for small indices and metadata. Google Fonts are loaded in `index.html`.
- Motion is composed with Framer Motion and respects the visitor's reduced-motion preference.
