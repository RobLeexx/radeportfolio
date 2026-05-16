# AGENTS.md

## Project Overview

This repository is for a consulting portfolio website for a four-person digital solutions team. The site should present the company as a focused, credible, senior partner for software projects that combine product thinking, technical execution, operational clarity, and modern UX.

This is not a generic agency site.

The portfolio should position the team as a compact consulting group that can design and build:

- SaaS platforms
- recruitment and employability systems
- labor tracking and opportunity-connection platforms
- dashboards and reporting systems
- CRM and workflow automation tools
- AI-enhanced internal products
- frontend architectures and backend-integrated operational software

## Business Positioning

The company should be framed as a digital product and systems consulting team.

Positioning priorities:

- software consulting over marketing language
- operational problem-solving over aesthetic-first storytelling
- product delivery over generic service packaging
- trust and execution depth over hype
- startup agility with institution-friendly credibility

The ideal impression is:

"This team understands complex workflows, can turn them into well-designed software, and can be trusted to deliver modern systems with real business utility."

## Target Audience

Primary audiences:

- founders and operators building SaaS or workflow-heavy platforms
- organizations modernizing internal or client-facing systems
- public or private institutions needing employability, labor, or service platforms
- teams needing CRM, reporting, or workflow automation
- decision-makers seeking a small senior team instead of a large agency

Secondary audiences:

- technical stakeholders evaluating architecture quality
- product owners comparing delivery partners
- innovation and transformation leads looking for implementation capacity

## Core Portfolio Goals

The site should:

- communicate what the team builds quickly
- establish credibility for operationally complex software work
- highlight the team as senior, hands-on, and execution-focused
- show fit for employability, labor, SaaS, dashboard, automation, and AI-assisted product work
- convert qualified visitors into conversations
- feel product-grade, not theme-based

Every major page decision should support at least one of those goals.

## Recommended Sections

### Hero

- state the consulting value proposition clearly
- establish the team as builders of serious digital platforms
- include a primary CTA and a lower-friction secondary CTA
- support the message with capability tags, system visuals, or proof points

### Services

- organize services around outcomes and platform types
- explain the business and workflow problems solved
- avoid vague category labels with no implementation meaning

### Team

- position the four members as a tight senior delivery unit
- show complementary expertise across strategy, UX, frontend, backend, systems, and delivery
- keep bios concise and capability-led

### Case Studies

- focus on problem, system, workflow complexity, and results
- make this the strongest proof section on the site
- if real metrics are unavailable, use concrete delivery details instead of empty claims

### Technologies

- group tools by role, not by logo wall
- emphasize architecture, integration, scalability, and fit-for-purpose choices

### Methodology

- show a clear working model from discovery through delivery
- communicate reliability, collaboration, and iterative validation

### Contact

- clarify what kinds of projects are a fit
- make outreach feel direct, professional, and low-friction

## Design Source Of Truth

Always read and follow root `DESIGN.md` before making significant UI, layout, styling, or content-structure decisions.

Rules:

- root `DESIGN.md` overrides assumptions from memory
- files inside `Designs/` are inspiration references only
- do not copy Vercel or Linear layouts, wording, or styling directly
- when in doubt, prefer the brand and UX rules defined in root `DESIGN.md`

## Development Stack Assumptions

The repository is currently sparse, so future agents should assume a modern frontend stack unless the repo later establishes otherwise.

Preferred assumptions:

- `Next.js` with App Router
- `TypeScript`
- `React`
- server-first rendering where practical
- component-scoped styling through `Tailwind CSS`, CSS Modules, or a similarly lightweight approach
- minimal animation dependencies
- content modeled through typed objects, JSON, MDX, or a small local content layer

If the project later adopts a different stack, align with the implemented codebase rather than forcing these assumptions.

## Suggested Architecture

Prefer a structure that supports reuse, clarity, and future growth.

Recommended shape:

- `app/` for routes, layouts, and page composition
- `components/` for reusable UI and section building blocks
- `components/sections/` for marketing-page sections
- `components/ui/` for buttons, cards, headings, tags, and layout primitives
- `content/` for case studies, service content, team data, and technology groupings
- `lib/` for utilities, config, and helpers
- `styles/` for tokens, globals, and theme variables
- `public/` for images, diagrams, icons, and media

Architecture expectations:

- separate content from presentation
- make case studies data-driven when possible
- centralize design tokens
- avoid large page files filled with repeated markup
- keep section composition predictable and easy to extend

## Design Workflow

When working on frontend tasks:

1. Read root `DESIGN.md`.
2. Identify the section or component purpose.
3. Build structure and hierarchy before layering visual effects.
4. Add motion only if it improves clarity or polish.
5. Check mobile behavior early.
6. Review spacing, contrast, and CTA clarity before finishing.

The site should evolve like a coherent product system, not a sequence of disconnected page experiments.

## AI Skills Guidance

Local skills exist to improve workflow quality, not to force gimmicks into the product.

Use `animate-text`:

- only for subtle premium motion
- for hero headlines, proof statements, or section intros when the interaction earns its place
- never for excessive kinetic text, long paragraphs, or decorative motion spam

Use `cavecrew`:

- when delegating targeted sub-work helps speed up implementation or review
- for bounded tasks where compressed agent output is useful

Use caveman-related skills:

- when they improve code review clarity, commits, stats, compression, or workflow efficiency
- not as the public-facing voice of the website
- not when they would reduce content quality or confuse collaborators

General rule:

- avoid overusing animations, agent tricks, or process flourishes that do not improve the actual product

## Content Standards

All content should support business credibility and technical trust.

Tone requirements:

- professional
- technical
- trustworthy
- institution-friendly
- startup and SaaS aware
- concise and specific

Avoid:

- generic agency language
- inflated promises
- vague innovation slogans
- filler copy with no operational meaning
- empty claims about transformation without examples

Preferred content patterns:

- name the platform type
- name the workflow or systems challenge
- explain what was improved
- describe business value in concrete terms

## Portfolio Positioning Rules

Always reinforce that the company is capable of building:

- labor tracking platforms
- recruitment and employability systems
- dashboards and reporting tools
- CRM and workflow automation systems
- SaaS products
- AI-assisted internal or external tools
- backend-integrated, data-driven software platforms

Do not let the portfolio drift into presenting the team as:

- a generic website agency
- a branding-first studio
- a social-media content company
- a broad no-code shop with unclear engineering depth

## UX Rules

- mobile first always
- strong hierarchy in every section
- clear CTA pathways
- content should scan well in under a minute
- design must feel premium without becoming ornamental
- avoid the generic agency-template feeling
- favor proof, structure, and system visuals over decoration
- keep navigation simple and confidence-building

## Code Quality Rules

- write clean, readable code
- create reusable components
- keep the structure scalable
- avoid unnecessary dependencies
- optimize for maintainability
- centralize repeated values and patterns
- prefer simple abstractions over clever ones
- keep components accessible by default

Do not:

- duplicate large blocks of layout code without reason
- add animation libraries for trivial effects
- introduce visual complexity that is hard to maintain
- build one-off sections that do not fit the design system

## Performance Expectations

Performance is part of the brand quality.

Expectations:

- fast first render
- optimized images and media
- limited client-side JavaScript where possible
- minimal layout shift
- restrained animation cost
- accessible interaction states
- responsive behavior across mobile, tablet, and desktop

The site should feel lightweight, intentional, and production-ready.

## Accessibility Expectations

- maintain strong text contrast
- ensure keyboard usability
- preserve semantic structure
- support reduced motion
- use meaningful labels and alt text
- keep interaction targets comfortable on mobile

Accessibility should be treated as part of frontend quality, not a separate checklist pass.

## Working Rules For Future Agents

- read this file and root `DESIGN.md` before substantial edits
- preserve a coherent visual and structural system
- prefer improving the existing direction over introducing unrelated styles
- if a new section is added, make sure it supports the business positioning
- if a design choice is flashy but not useful, cut it
- if content sounds like a generic agency, rewrite it
- if a component cannot be reused, question the approach

## Final Standard

The finished portfolio should feel like the website of a small, senior, product-savvy consulting team that can credibly design and deliver operational software systems for modern organizations.
