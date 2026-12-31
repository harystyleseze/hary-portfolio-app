import Link from "next/link";
import { Button, SectionTitle, SkillChip, ExternalLink, FeatureGrid } from "@/components/ui";

// ----- Data -----

const navLinks = [
  { name: "Work", href: "#work" },
  { name: "Practice", href: "#practice" },
  { name: "Academy & Labs", href: "#academy" },
  { name: "Writing", href: "/writing" },
  { name: "Certificates", href: "/certificates" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const hero = {
  name: "Harrison Eze",
  handle: "Hary",
  tagline:
    "Software engineer, blockchain developer, and DevRel advocate in Lagos, Nigeria.",
  positioning:
    "I build applications, smart contracts, and AI agents — mostly where software touches money, governance, or infrastructure.",
  philosophy:
    "“Harystyles” means Harrison's way of doing things: make it work, read it back, revise it until it's right. That goes for code and for writing.",
  cta: "See my work",
  socials: [
    { label: "X / Twitter", href: "https://x.com/harystyleshq", icon: "X" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/harrison-eze-dev/", icon: "in" },
    { label: "GitHub", href: "https://github.com/harystyleseze", icon: "cat" },
    { label: "Telegram", href: "https://t.me/DevHarystyles", icon: "paper-plane" },
    { label: "Instagram", href: "https://instagram.com/harystyleshq", icon: "camera" },
  ],
};

const timeline = [
  {
    year: "2015–2021",
    title: "B.Eng, Metallurgical & Materials Engineering",
    org: "University of Nigeria, Nsukka",
    detail: "Computational Methods, Engineering Analysis, Computer Programming, Material Design.",
  },
  {
    year: "2016",
    title: "Started my IT journey",
    org: "Self-taught",
    detail: "A certificate from 2016 proves the start — web, systems, and the builder mindset began here.",
  },
  {
    year: "2023",
    title: "Ecosystem Educator & Validator Ops",
    org: "NodeBridge Africa",
    detail: "Taught Ethereum validator setup to 300+ participants; created docs and visual explainers.",
  },
  {
    year: "2024",
    title: "Software Engineering Programme",
    org: "ALX Africa (Holberton)",
    detail: "C, data structures & algorithms, HTML/CSS/JS, SQL, Python (Flask), server monitoring, webstack debugging.",
  },
  {
    year: "2025",
    title: "DevRel & Technical Ambassador",
    org: "Core DAO · Akash Network",
    detail: "Workshops, hackathons, validator tooling, trustless staking dApps, and community events in Lagos.",
  },
  {
    year: "2025–Present",
    title: "Software Engineer & Blockchain Developer",
    org: "Privexbots",
    detail: "PrivexBot — AI chatbot platform with Web3 auth, Qdrant vector DB, and Secret AI TEE inference.",
  },
  {
    year: "2026",
    title: "Nelson Mandela Essay Prize (2nd place)",
    org: "Yale Global Justice Program",
    detail: "Essay “The Unfinished Decolonization” invited for publication in JASAP.",
  },
];

const featuredWork = [
  {
    title: "CareGuard",
    category: "AI Agent · Stellar · USDC",
    description:
      "An AI agent that manages an elderly parent's healthcare spending inside limits a caregiver sets. Compares medication prices, audits medical bills, and pays in USDC on Stellar with a spending-policy engine.",
    tags: ["TypeScript", "Stellar", "x402", "Next.js"],
    link: "https://careguard-seven.vercel.app",
    repo: "https://github.com/harystyleseze/careguard",
  },
  {
    title: "DCFR",
    category: "FileDAO · HackSecret 5 Winner",
    description:
      "A file repository that answers to its community. Members propose uploads, deletions, and shares and vote on them. FileDAO.sol executes passing proposals; Autonomys Auto Drive keeps files permanent. Winner, Track 2, HackSecret 5.",
    tags: ["Solidity", "Next.js", "ethers.js", "Auto Drive"],
    link: "https://dcfr.onrender.com",
    repo: "https://github.com/harystyleseze/DCFR",
  },
  {
    title: "Dispatch",
    category: "AI Agent · LI.FI Vibeathon Winner",
    description:
      "From a headline to a routed trade — an agent that reads market-relevant news and routes trades across chains through LI.FI. Winner, LI.FI Agentic Commerce API Vibeathon.",
    tags: ["AI agents", "LI.FI"],
    link: "https://x.com/Harystylesdev/status/2031146899118399619",
    repo: "#",
  },
  {
    title: "ChainGuard",
    category: "Uniswap v4 Hook · UHI8 Capstone",
    description:
      "A Uniswap v4 hook that notices when a pool is being misused. Security-focused monitoring of swap activity inside the hook lifecycle. Capstone for the Uniswap Hook Incubator (UHI8).",
    tags: ["Solidity", "Foundry", "Uniswap v4"],
    link: "https://opensea.io/item/zora/0xf87F1444b48D75EAe025e64Ab3f4Fc68426B4B37/34",
    repo: "#",
  },
];

const practiceAreas = [
  {
    title: "Web & App Development",
    description:
      "Full-stack websites and applications with Next.js, React, Node.js, Tailwind, and databases (MongoDB, PostgreSQL, Redis).",
    tags: ["Next.js", "React", "Node.js", "Tailwind"],
  },
  {
    title: "Blockchain Development",
    description:
      "Smart contracts (Solidity, Foundry, Hardhat), dApps, DeFi, staking, wallets, and Web3 infrastructure across Ethereum, Stellar, Cosmos, and Uniswap v4.",
    tags: ["Solidity", "Foundry", "Ethers.js", "Stellar"],
  },
  {
    title: "AI Fine-Tuning & Prompt Engineering",
    description:
      "AI model fine-tuning projects, prompt engineering tips & tricks, and AI-powered solutions for businesses — from agents to vector search (Qdrant) and TEE inference.",
    tags: ["Python", "LLMs", "Prompting", "Qdrant"],
  },
  {
    title: "Developer Relations",
    description:
      "Community education, workshops, hackathons, documentation, and developer onboarding. NodeBridge Africa (300+ students), Core DAO, Akash Network.",
    tags: ["DevRel", "Workshops", "Docs", "Community"],
  },
  {
    title: "Research & Essay Writing",
    description:
      "Technical writing, essays, and long-form research. Nelson Mandela Essay Prize (Yale 2026), YNAG Top 25, RegTech & Nanotechnology certificates.",
    tags: ["Essays", "Research", "Technical Writing"],
  },
];

const academy = {
  title: "Hary Academy & Labs",
  description:
    "At Hary Academy I teach and share practical, hands-on material — from setting up AI labs and home labs to blockchain fundamentals and developer tooling. Everything is built to be reproduced, not just read.",
  items: [
    {
      title: "AI & Home Labs",
      description: "Guides on how to set up AI labs and home labs — hardware, software, model serving, and fine-tuning environments you can run yourself.",
    },
    {
      title: "Blockchain Fundamentals",
      description: "Ethereum validator setup, staking, smart contracts, and Web3 onboarding — taught to 300+ students through NodeBridge Africa.",
    },
    {
      title: "Developer Tooling",
      description: "Tutorials, templates, and open-source tools so builders can ship faster: validator installers, starter kits, and API patterns.",
    },
  ],
};

const awardsPreview = [
  {
    title: "Nelson Mandela Essay Prize — 2nd Place",
    org: "Yale Global Justice Program · 2026",
    detail: "“The Unfinished Decolonization: African Sovereignty in the Digital Governance of Critical Minerals” — invited for publication in JASAP.",
  },
  {
    title: "HackSecret 5 — Track 2 Winner",
    org: "Autonomys Auto Drive · 2025",
    detail: "DCFR — a community-governed file repository on FileDAO.",
  },
  {
    title: "LI.FI Agentic Commerce — Vibeathon Winner",
    org: "LI.FI · 2025",
    detail: "Dispatch — an agent that routes cross-chain trades from news headlines.",
  },
  {
    title: "YNAG Essay Competition — Top 25",
    org: "YNAG · Dec 2019",
    detail: "Recognized among the top 25 essay winners.",
  },
];

const certs = [
  "Coursera — FinTech Security & Regulation (RegTech), HKUST (2026)",
  "Coursera — Nanotechnology & Nanosensors, Part 1, Technion (2023)",
  "NVIDIA — Getting Started with AI on Jetson Nano (2025)",
  "Microsoft Learn — Power BI Data Analyst Associate (2023)",
  "ATF AI Challenge — Phase 1 (2026)",
  "ALX Africa — Full Stack Software Engineering (2023–2025)",
];

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero */}
      <section className="relative pt-20 lg:pt-32 pb-24 lg:pb-32">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <span className="badge badge-soft inline-block mb-4">Builder · Harystyles</span>
            <h1 className="heading-xl mb-6">{hero.name}</h1>
            <p className="text-brand-600 text-sm font-medium tracking-wider uppercase mb-2">{hero.handle}</p>
            <p className="text-lg sm:text-xl text-brand-600 leading-relaxed mb-8">{hero.tagline}</p>
            <p className="leading-relaxed text-brand-700 mb-10 max-w-2xl mx-auto">
              {hero.positioning}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-12">
              <Button asChild href="/#work">{hero.cta}</Button>
              <Button className="btn-outline" asChild href="/contact">Get in touch</Button>
            </div>
            <div className="flex flex-wrap justify-center gap-4 text-brand-500">
              {hero.socials.map((s) => (
                <a key={s.label} href={s.href} className="hover:text-accent transition-colors" target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              ))}
            </div>
            <p className="mt-12 text-sm text-brand-500 italic max-w-xl mx-auto">{hero.philosophy}</p>
          </div>
        </div>
      </section>

      {/* Evolution timeline */}
      <section id="about" className="section bg-brand-50">
        <div className="container">
          <SectionTitle title="How I've evolved" description="From a 2016 certificate to engineering, DevRel, and building products today." />
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute inset-0 w-0.5 bg-brand-200 -z-10" />
            {timeline.map((item, i) => {
              const isLast = i === timeline.length - 1;
              return (
                <div key={i} className="relative pl-12 pb-12 lg:pb-16 last:pb-0">
                  <div className="absolute left-0 top-2 w-3 h-3 rounded-full bg-accent border-2 border-white shadow-sm" />
                  <span className="text-xs font-semibold text-accent uppercase tracking-wider mb-1 block">{item.year}</span>
                  <h3 className="heading-md mb-1">{item.title}</h3>
                  <p className="text-brand-500 text-sm mb-2">{item.org}</p>
                  <p className="text-brand-600 text-sm leading-relaxed">{item.detail}</p>
                  {!isLast && <div className="absolute -left-[calc(50%-0.5px)] top-[3.5rem] h-[calc(100%-3.5rem)] w-px bg-brand-200 hidden lg:block" />}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured work */}
      <section id="work" className="section">
        <div className="container">
          <SectionTitle title="Work I've built" description="Selected projects across AI, blockchain, and developer tools — many built in public and open source." />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredWork.map((p) => (
              <div key={p.title} className="card p-6 lg:p-8">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="heading-md">{p.title}</h3>
                  <span className="badge badge-outline">{p.category}</span>
                </div>
                <p className="text-brand-600 leading-relaxed mb-5">{p.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {p.tags.map((t) => (
                    <SkillChip key={t} label={t} />
                  ))}
                </div>
                <div className="flex gap-3">
                  {p.link !== "#" && (
                    <ExternalLink href={p.link}>Live demo</ExternalLink>
                  )}
                  {p.repo !== "#" && (
                    <ExternalLink href={p.repo}>Repository</ExternalLink>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild href="/projects">View all projects</Button>
          </div>
        </div>
      </section>

      {/* Practice areas */}
      <section id="practice" className="section bg-brand-50">
        <div className="container">
          <SectionTitle title="What I do" description="Practice areas I work in — pick one to explore, or scroll to see them all." />
          <FeatureGrid items={practiceAreas} />
          <div className="mt-12 text-center">
            <p className="text-brand-500">Want to work together on any of these?</p>
            <Button className="btn-outline mt-4" asChild href="/contact">Start a conversation</Button>
          </div>
        </div>
      </section>

      {/* Academy & Labs */}
      <section id="academy" className="section">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <SectionTitle title={academy.title} description={academy.description} />
              <div className="space-y-5">
                {academy.items.map((item) => (
                  <div key={item.title} className="card p-5">
                    <h3 className="heading-md mb-2">{item.title}</h3>
                    <p className="text-brand-600 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-brand-800/10 bg-brand-900 p-8 lg:p-12 text-white shadow-lg">
              <span className="badge badge-soft mb-4 inline-block" style={{ background: "rgba(99, 102, 241, 0.2)", color: "#a5b4fc", borderColor: "rgba(99, 102, 241, 0.3)" }}>Hary Academy</span>
              <h3 className="heading-lg mb-4 text-white">Learn by building</h3>
              <p className="text-brand-300 leading-relaxed mb-8 max-w-lg">
                I share setup guides, lab walkthroughs, and build logs so anyone can reproduce what I build — AI labs, home labs, validator nodes, and more.
              </p>
              <Button asChild href="/academy">Explore the academy</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Certificates preview */}
      <section id="awards" className="section bg-brand-50">
        <div className="container">
          <SectionTitle title="Awards & Certificates" description="Recognition across essays, hackathons, and continuous learning — a certificate from 2016 proves where it started." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {awardsPreview.map((a) => (
              <div key={a.title} className="card p-5">
                <h3 className="heading-md mb-2">{a.title}</h3>
                <p className="text-brand-500 text-sm mb-3">{a.org}</p>
                <p className="text-brand-600 text-sm leading-relaxed">{a.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <h4 className="heading-md mb-4">Certificates & courses</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm text-brand-600">
              {certs.map((c) => (
                <div key={c} className="badge badge-outline py-2">{c}</div>
              ))}
            </div>
          </div>
          <div className="mt-12 text-center">
            <Button asChild href="/certificates">View all certificates</Button>
          </div>
        </div>
      </section>

      {/* Instagram / social */}
      <section id="social" className="section">
        <div className="container">
          <SectionTitle title="Follow along" description="I share projects, AI tips & tricks, lab setups, events, and fashion on Instagram and other platforms." />
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              "Projects & builds",
              "AI tips & fine-tuning",
              "Home & AI labs",
              "Events & talks",
              "Fashion",
              "Hary Academy",
            ].map((topic) => (
              <div key={topic} className="card p-5 text-center">
                <span className="badge badge-outline text-brand-600">{topic}</span>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="https://instagram.com/harystyleshq" className="btn-primary">Instagram highlights</a>
            <a href="https://x.com/harystyleshq" className="btn-outline">X / Twitter</a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-brand-900 text-white">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center rounded-2xl border border-brand-800/30 p-10 lg:p-16">
            <h2 className="heading-xl mb-4">Ready to build something interesting?</h2>
            <p className="text-brand-300 leading-relaxed mb-8">
              I'm open to engineering roles, open-source collaboration, and contract work in Web3 infrastructure, AI agents, and developer experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="mailto:ceze5265@gmail.com" className="px-6 py-3 rounded-lg font-semibold border border-white/20 bg-white/5 text-white hover:bg-white/10 transition-colors">Email me</a>
              <Button asChild href="/contact">Start a project</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
