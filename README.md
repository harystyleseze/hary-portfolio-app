# Hary: Harrison Eze's Portfolio

## 🎯 Learn from this person, do not copy, learn from the person

This portfolio belongs to **Harrison Eze** (handle: **Hary**), a Lagos-based software engineer and blockchain developer. Everything here is intentionally shared so you can **learn the patterns, the positioning, and the philosophy** — not to clone a template.

> **Do not copy this portfolio.**  
> **Do learn how he built it, why he positioned himself the way he did, and how he documents his evolution.** Take the ideas, not the implementation.

---

## 👤 Who Is Hary?

**Harrison Eze** — Software engineer, blockchain developer, and DevRel advocate in Lagos, Nigeria.

- **Online:** @harystyleshq (X/Twitter) • linkedin.com/in/harrison-eze-dev • github.com/harystyleseze
- **Tagline:** *"I build applications, smart contracts, and AI agents — mostly where software touches money, governance, or infrastructure."*
- **Philosophy:** *"Harystyles" means Harrison's way of doing things: make it work, read it back, revise it until it's right. That goes for code and for writing.*

He started his IT journey in **2016** (a certificate from that year proves it), and since then has evolved through several roles, earned awards and hackathon wins, contributed to open source, and built a public body of work that traces his growth from a curious beginner to a full-stack blockchain engineer and developer-relations advocate.

---

## 📦 What's In This Repo

This is a **Next.js 16 + React 19 + Tailwind 4** portfolio mirroring the **Privex Labs** stack conventions (Geist font, design tokens, component patterns).

### Pages

| Route | What You'll Find |
|-------|-----------------|
| `/` | Hero with positioning, evolution timeline since 2016, featured work, practice areas, Hary Academy & Labs, awards/certs preview, social/Instagram highlights, contact CTA |
| `/about` | Full story, year-by-year evolution timeline, work experience with impact bullets, technical skills |
| `/projects` | All 9 projects with tags, live demos, repositories |
| `/writing` | Essays & publications (Nelson Mandela Essay Prize/Yale 2026, YNAG Top 25, research notes) |
| `/certificates` | Awards + certificates with verification links (Coursera RegTech, Technion Nanotech, NVIDIA Jetson Nano, Microsoft Power BI, ATF AI Challenge, ALX, NECO 2015) |
| `/academy` | Hary Academy — AI/home labs, blockchain fundamentals, developer tooling guides |
| `/contact` | Contact form + email/location/social links |

### Key Design Principles

- **One clear positioning line** leading the visitor in, then fan out into topic hubs so it's not overwhelming
- **Everything grounded in real data** — certificates, transcripts, awards, project histories from the source folder
- **No over-engineering** — simple, clear, easy for anyone to understand
- **Images where appropriate** — portrait photos on hero/about, certificate thumbnails, natural visual flow
- **Build-in-public philosophy** — ship, read it back, revise until it's right, then teach it so others can build too

---

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + Tailwind 4
- **Design Tokens:** Same conventions as Privex Labs (Geist sans/mono, brand indigo, card shadows, rounded radii)
- **Font:** Geist (Geist Sans, Geist Mono) — Google Fonts integration
- **Deployment:** Ready for Vercel (same as Privex Labs)

---

## 📁 Folder Structure

```
hary-portfolio-app/
├── app/                    ← Next.js 16 app router
│   ├── layout.tsx          ← Root layout with metadata
│   ├── page.tsx            ← Homepage (hero + all sections)
│   ├── about/              ← Full about page + timeline + experience + skills
│   ├── projects/           ← All 9 projects with tags, demos, repos
│   ├── writing/            ← Essays, publications, research notes
│   ├── certificates/       ← Awards + certificates with verification links
│   ├── academy/            ← Hary Academy & Labs guides
│   └── contact/            ← Contact form + email/location/socials
├── components/
│   ├── navigation.tsx      ← Fixed navbar + mobile menu
│   └── ui.tsx              ← Reusable UI components (buttons, cards, badges, tables)
├── docs/
│   └── portfolio-brief.md  ← 19-page detailed brief (positioning, journey, skills, projects, awards, certificates, DevRel, Academy, philosophy, visual identity)
├── public/
│   ├── images/
│   │   ├── portrait-main.png   ← Main headshot
│   │   ├── portrait-secondary.png ← Secondary portrait
│   │   └── cert-thumb.png      ← Certificate thumbnail
│   └── ...other assets
├── package.json            ← Next.js 16 + React 19 + Tailwind 4
├── next.config.ts          ← Same config as Privex Labs stack
└── tsconfig.json
```

---

## 📖 The Portfolio Brief (Full Details)

For a complete breakdown — positioning statement, IT journey since 2016, all 7 roles, 5 practice areas, 9 notable projects with descriptions/tags/demos/repos, 8 awards/recognition entries, 7 certificates with verification links, DevRel & community work, Hary Academy lab guides, fashion/personal brand, core philosophy, and visual identity (logo, color palette, typography) — see:

### `docs/portfolio-brief.md`

This 19-page document covers everything about Harrison Eze: what he does, what he's done, how he's grown, and the philosophy that guides his work. It's the authoritative reference for anyone who wants to understand the full story behind this portfolio.

> **Read `docs/portfolio-brief.md` first.** It explains the "why" before the "what."

---

## 🌐 Live Demo

The portfolio is running at `http://localhost:3000` (development) and can be deployed to Vercel with `npm run build`.

---

## 🔑 Core Philosophy — The Harystyles Way

1. **Build in public.** Ship, read it back, revise until it's right — then teach it so others can build too.
2. **Lower the barrier to entry.** Every guide, tool, or talk is designed so someone with basic technical knowledge can follow along and achieve results.
3. **African sovereignty in tech.** Passionate about African-led infrastructure, digital governance that serves local needs, and the critical minerals governance space.
4. **Recognition over revenue.** Prioritize building things that get recognized and used — the revenue follows when you solve real problems well.
5. **Community before code.** The people you serve matter more than the code you write. If the community doesn't benefit, the work isn't complete.

---

## 🙋 Get in Touch

- **Email:** ceze5265@gmail.com
- **Location:** Lagos, Nigeria
- **X / Twitter:** @harystyleshq
- **LinkedIn:** linkedin.com/in/harrison-eze-dev
- **GitHub:** github.com/harystyleseze
- **Telegram:** t.me/DevHarystyles
- **Instagram:** @harystyleshq

---

## 📜 License

This portfolio code is open source — learn from it, adapt the patterns, but build your own thing. The **content** (positioning, story, certificates, awards) is the personal intellectual property of Harrison Eze.

---

### 💡 How to Use This Repository

1. **Read `docs/portfolio-brief.md`** to understand the positioning, journey, and philosophy
2. **Study the Next.js app structure** in `app/` to see how a simple, content-driven portfolio is built
3. **Adapt the patterns** (navigation, section layout, Tailwind tokens, component reuse) for your own portfolio — **do not copy the content**
4. **Replace everything** — your story, your projects, your certificates, your photos — with your own
5. **Run `npm run build`** and deploy to Vercel (or any Node host)

---

> **"Harystyles" means Harrison's way of doing things: building better products.  
> — Harrison Eze
