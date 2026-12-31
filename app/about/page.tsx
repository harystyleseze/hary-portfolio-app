import Link from "next/link";
import { SectionTitle, SkillChip } from "@/components/ui";

const timeline = [
  {
    year: "2015–2021",
    title: "B.Eng, Metallurgical & Materials Engineering",
    org: "University of Nigeria, Nsukka — Enugu, Nigeria",
    detail: "Relevant coursework: Computational Methods, Engineering Analysis, Computer Programming, Material Design.",
  },
  {
    year: "2016",
    title: "Started my IT journey",
    org: "Self-taught · certificate on file",
    detail: "A certificate from 2016 marks the start — web fundamentals, systems, and the builder mindset: make it work, read it back, revise until it's right.",
  },
  {
    year: "2023",
    title: "Ecosystem Educator & Validator Ops",
    org: "NodeBridge Africa — Lagos, Nigeria",
    detail: "Taught Ethereum validator setup to 300+ participants, blending technical concepts with accessible communication. Created documentation and visual explainers.",
  },
  {
    year: "2024",
    title: "Software Engineering Programme",
    org: "ALX Africa (Holberton)",
    detail: "C programming (pointers, memory allocation, data structures, algorithms). Web Technologies: HTML, CSS, JavaScript, SQL, Python (Flask). Server monitoring, webstack debugging, networking.",
  },
  {
    year: "2025",
    title: "DevRel & Technical Ambassador",
    org: "Core DAO · Akash Network",
    detail: "Workshops, hackathons, validator tooling, trustless staking dApps, and community-facing events to grow technical awareness and adoption.",
  },
  {
    year: "2025–Present",
    title: "Software Engineer & Blockchain Developer",
    org: "Privexbots — Remote",
    detail: "PrivexBot: an AI-powered chatbot platform with Web3 authentication, wallet-based onboarding, React frontend, Qdrant vector database, and Secret AI TEE decentralized inference.",
  },
  {
    year: "2026",
    title: "Nelson Mandela Essay Prize — 2nd Place",
    org: "Yale Global Justice Program · Academics Stand Against Poverty",
    detail: "Essay “The Unfinished Decolonization: African Sovereignty in the Digital Governance of Critical Minerals” — invited for publication in a special issue of JASAP.",
  },
];

const experience = [
  {
    role: "Software Engineer & Blockchain Developer",
    org: "Privexbots",
    period: "11/2025 – Present",
    location: "Remote",
    bullets: [
      "Building PrivexBot — an AI-powered chatbot platform with Web3 authentication and wallet-based onboarding.",
      "Frontend with React, integrating Web3 login, wallet connections, and Qdrant vector database.",
      "Scalable Web3 authentication flows improving user onboarding and security.",
      "Decentralized inference using Secret AI and Trusted Execution Environments (TEE) for secure workloads.",
    ],
  },
  {
    role: "Developer Relations & Technical Ambassador",
    org: "Core DAO",
    period: "01/2025 – Present",
    location: "Remote",
    bullets: [
      "Designed, deployed, and audited smart contracts including ERC-20, ERC-721, staking, and payment contracts.",
      "Integrated Web3 tooling such as thirdweb, Privy Wallet, and Circle services.",
      "Implemented gasless transactions and smart wallets, improving UX and reducing onboarding friction.",
      "Built demo dApps and developer tools to accelerate ecosystem adoption.",
    ],
  },
  {
    role: "Decentralized Cloud Advocate, Insider & Ringmaster",
    org: "Akash Network (Overclock Labs)",
    period: "06/2025 – 01/2026",
    location: "Remote",
    bullets: [
      "Contributed to ecosystem tooling including Akash VPN.",
      "Represented Akash Network at developer meetups and online technical events.",
      "Fixed website issues and improved developer-facing documentation.",
    ],
  },
  {
    role: "Decentralized Cloud Advocate, Insider & Ringmaster",
    org: "Akash Network",
    period: "March 2025 – Present",
    location: "Lagos / Remote",
    bullets: [
      "Built AkashChat — an AI-powered behavioral health platform with Next.js 15, MongoDB, and Akash's AI API.",
      "Fixed bugs and contributed to frontend components of the Akash website.",
      "Supported decentralized app deployments on Akash, created educational content, and hosted developer onboarding events in Lagos.",
      "Built a Cosmos SDK dApp enabling delegated staking via the Authz module.",
    ],
  },
  {
    role: "Core DevRel & Tech Ambassador",
    org: "Core DAO",
    period: "January 2025 – Present",
    location: "Remote",
    bullets: [
      "Built a Terminal UI validator installer using Bash, automating setup of Core testnet validators.",
      "Developed a trustless ETH staking dApp with Solidity, Wagmi, RainbowKit, and Next.js.",
      "Created CartForge — a production-grade REST API for e-commerce with Express, MongoDB, JWT Auth, Stripe integration, and file uploads via Multer & Cloudinary.",
      "Delivered full-stack NFT minting + transfer platforms using Thirdweb, IPFS, Next.js, and Tailwind CSS.",
      "Led community-facing events to grow technical awareness and adoption.",
    ],
  },
  {
    role: "Ecosystem Educator & Validator Ops",
    org: "NodeBridge Africa",
    period: "May 2023 – Present",
    location: "Lagos, Nigeria",
    bullets: [
      "Taught Ethereum validator setup to 300+ participants, blending technical concepts with accessible communication.",
      "Created documentation and social media resources to explain Ethereum staking processes.",
      "Produced guides and visual explainers to drive engagement with NodeBridge initiatives.",
    ],
  },
  {
    role: "University Validator Program",
    org: "Obol Pilot Program",
    period: "Oct 2024 – Dec 2024",
    location: "Remote",
    bullets: [
      "Documented validator deployment and troubleshooting processes for peer teams.",
      "Collaborated with Obol engineers on validator operations.",
    ],
  },
];

const skills = {
  Languages: ["TypeScript", "JavaScript", "Solidity", "Go", "Python", "Bash"],
  "Frameworks & Tools": ["Next.js", "React", "Node.js", "Express", "Tailwind CSS", "Zustand"],
  "Blockchain / Web3": ["Hardhat", "Foundry", "Ethers.js", "Cosmos SDK", "zk-SNARKs", "IPFS", "Stellar", "x402", "Uniswap v4"],
  Databases: ["MongoDB", "PostgreSQL", "Redis", "Mongoose", "Qdrant"],
  DevOps: ["Docker", "GitHub Actions", "Prometheus", "Grafana", "Linux"],
  Testing: ["Jest", "Mocha", "Cypress"],
  Authentication: ["JWT", "OAuth2", "NextAuth", "Privy", "thirdweb"],
};

export default function About() {
  return (
    <div>
      <section className="section">
        <div className="container">
          <SectionTitle title="About me" description="Harrison Eze — Hary. Builder, engineer, and teacher in Lagos, Nigeria." />
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <p className="text-brand-600 leading-relaxed mb-6 text-lg">
                I'm a software engineer and blockchain developer based in Lagos, Nigeria. I build applications, smart contracts, and AI agents — mostly where software touches money, governance, or infrastructure. I contribute to the open-source projects around them and share what I learn.
              </p>
              <p className="text-brand-600 leading-relaxed mb-6 text-lg">
                Online I'm <strong>Harystyles</strong> — Harrison's way of doing things: make it work, read it back, revise it until it's right. That goes for code and for writing.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {[
                  "Lagos, NG",
                  "+234 813 849 6536",
                  "ceze5265@gmail.com",
                ].map((item) => (
                  <span key={item} className="badge badge-outline">{item}</span>
                ))}
              </div>
              <div className="flex gap-4">
                <a href="https://x.com/harystyleshq" className="text-brand-600 hover:text-accent transition-colors">X / Twitter</a>
                <a href="https://www.linkedin.com/in/harrison-eze-dev/" className="text-brand-600 hover:text-accent transition-colors">LinkedIn</a>
                <a href="https://github.com/harystyleseze" className="text-brand-600 hover:text-accent transition-colors">GitHub</a>
                <a href="https://t.me/DevHarystyles" className="text-brand-600 hover:text-accent transition-colors">Telegram</a>
                <a href="https://instagram.com/harystyleshq" className="text-brand-600 hover:text-accent transition-colors">Instagram</a>
              </div>
            </div>
            <aside className="space-y-6">
              <div className="card p-5">
                <h3 className="heading-md mb-3">Core belief</h3>
                <p className="text-brand-600 leading-relaxed">
                  Build useful things in public. Ship, read it back, revise until it's right — then teach it so others can build too.
                </p>
              </div>
              <div className="card p-5">
                <h3 className="heading-md mb-3">What I'm focused on</h3>
                <ul className="space-y-2 text-brand-600 text-sm leading-relaxed">
                  <li>AI agents and fine-tuning projects</li>
                  <li>Blockchain infrastructure and smart contracts</li>
                  <li>Developer relations and community education</li>
                  <li>Research, essays, and technical writing</li>
                  <li>Setting up AI labs and home labs</li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section bg-brand-50">
        <div className="container">
          <SectionTitle title="My evolution" description="How I've grown, contributed, and impacted since starting in 2016." />
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute inset-0 w-0.5 bg-brand-200 -z-10" />
            {timeline.map((item, i) => {
              const isLast = i === timeline.length - 1;
              return (
                <div key={i} className="relative pl-12 pb-14 last:pb-0">
                  <div className="absolute left-0 top-3 w-3 h-3 rounded-full bg-accent border-2 border-white shadow-sm" />
                  <span className="text-xs font-semibold text-accent uppercase tracking-wider mb-1 block">{item.year}</span>
                  <h3 className="heading-md mb-1">{item.title}</h3>
                  <p className="text-brand-500 text-sm mb-2">{item.org}</p>
                  <p className="text-brand-600 text-sm leading-relaxed">{item.detail}</p>
                  {!isLast && <div className="absolute -left-[calc(50%-0.5px)] top-[4rem] h-[calc(100%-4rem)] w-px bg-brand-200 hidden lg:block" />}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="section">
        <div className="container">
          <SectionTitle title="Experience" description="Roles, teams, and the impact I've contributed across organizations." />
          <div className="space-y-10">
            {experience.map((job) => (
              <div key={job.org} className="card p-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="heading-md">{job.role}</h3>
                    <p className="text-brand-500 text-sm">{job.org}</p>
                  </div>
                  <div className="text-right hidden md:block">
                    <p className="text-brand-600 font-medium">{job.period}</p>
                    <p className="text-xs text-brand-400">{job.location}</p>
                  </div>
                </div>
                <ul className="space-y-3 text-brand-600 text-sm leading-relaxed">
                  {job.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-accent font-bold">•</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="section bg-brand-50">
        <div className="container">
          <SectionTitle title="Technical skills" description="The build stack I ship with every day." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="card p-5">
                <h4 className="heading-md mb-3">{category}</h4>
                <div className="flex flex-wrap gap-2">
                  {items.map((s) => (
                    <SkillChip key={s} label={s} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
