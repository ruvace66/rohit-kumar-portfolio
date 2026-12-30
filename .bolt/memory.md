# Project memory

## Product intent & audience

- Personal developer portfolio for Rohit Kumar, positioned as a "creative coding journal" — premium, memorable, recruiter-friendly.
- Sections: Hero, About, Skills, Featured Projects (Crumb & Co., Workora), Developer Journey timeline, interactive terminal, Contact + Footer.
- Audience: recruiters, collaborators, potential clients. Site must clearly convey who Rohit is, his stack, projects, and contact paths.
- Strict truthfulness rules: never invent employment history, degrees, achievements, stats, testimonials, proficiency percentages, or fake screenshots/resume. Workora must be presented as collaborative with Rohit's frontend-only contribution highlighted. Resume CTA stays a safe placeholder until a real PDF is supplied.

## Brand personality & voice

- Handwritten accents ("Always learning. Always building.", thank-you note) layered over professional developer branding.
- Tone: warm, learning-focused, builder-minded — "personal creative journal," not childish, not generic template.
- Balance: creative scrapbook aesthetic vs. professional Full Stack Developer identity; avoid overused gradients/glow and sticker clutter.

## Visual design & UX direction

- Scrapbook motif: polaroid cards, tape, sticky notes, floating stickers, paper cards, browser-window mockups for project previews (CSS-based, no fake screenshots).
- Dual theme: light scrapbook / dark "creative coding" editor theme, smooth transition, persisted preference.
- Signatures: custom cursor (expands on interactives, "VIEW" over project cards, disabled on touch), scroll progress bar, RK-branded loading screen, back-to-top button.
- Motion: scroll-triggered reveals, character-by-character text, 3D tilt on project cards, gradient borders, magnetic buttons, terminal typing animation; must respect `prefers-reduced-motion`.
- Terminal: dark editor style, commands `whoami/about/skills/projects/contact/help/clear`, command history, blinking cursor.
- Skills grouped into four categories (Frontend, Backend, Database, Tools) as interactive scrapbook cards with tech icons and gradient labels.
- Mobile: simplify decorations, avoid overlapping stickers, touch-friendly buttons, maintain scrapbook feel.
- SEO: semantic HTML, OG metadata, RK favicon, descriptive alt text, auto-updating copyright year.

## Decisions, constraints & rationale

- Stack: Vite + React (JS), Tailwind CSS, Framer Motion, Lucide React; `@/` path alias; no extra UI/icon packages unless requested (per `.bolt/prompt`).
- Contact form persists messages to a managed database; requires validation, duplicate-submit prevention, real success/error states, and a mailto fallback — never fake a successful send. Secure storage/credentials must not be committed to memory.
- Verified external links: Crumb & Co. (Vercel + GitHub), Workora GitHub, personal GitHub, LinkedIn, email, phone.
- No dates/milestones in the Journey timeline except verified ones (Dice Academy Full Stack training is the only verified credential).
- Completion checklist: test all sections, navigation, mobile, links, then `npm run build` and fix errors.

## Open questions & assumptions

- No profile photo supplied yet — using a polaroid placeholder area.
- No real resume PDF yet — Resume CTA shows a friendly placeholder.
- Hero collage on small screens was flagged for a visual QA pass; rendered preview wasn't verified in-session.
- Assume email delivery stays on the mailto/DB-message path until an email service is configured.