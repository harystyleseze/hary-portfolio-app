import Link from "next/link";
import { SectionTitle, SkillChip, ExternalLink } from "@/components/ui";

const projects = [
  {
    title: "CareGuard",
    category: "AI Agent · Stellar · USDC",
    description:
      "An AI agent that manages an elderly parent's healthcare spending inside limits a caregiver sets. Compares medication prices, audits medical bills for errors, and pays in USDC on Stellar with a spending-policy engine enforcing daily and monthly limits, category budgets, and approval thresholds. Built in the open, with CI, tests, ADRs, and a generated OpenAPI spec.",
    tags: ["TypeScript", "Stellar", "x402", "Next.js"],
    link: "https://careguard-seven.vercel.app",
    repo: "https://github.com/harystyleseze/careguard",
  },
  {
    title: "DCFR",
    category: "FileDAO · HackSecret 5 Winner (Track 2)",
    description:
      "A file repository that answers to its community. Members propose uploads, deletions, and shares and vote on them. FileDAO.sol executes proposals that pass, and Auto Drive keeps the files permanent — no single administrator decides what stays. Winner, Track 2, HackSecret 5 (Autonomys Auto Drive).",
    tags: ["Solidity", "Next.js", "ethers.js", "Auto Drive"],
    link: "https://dcfr.onrender.com",
    repo: "https://github.com/harystyleseze/DCFR",
  },
  {
    title: "Dispatch",
    category: "AI Agent · LI.FI Vibeathon Winner",
    description:
      "From a headline to a routed trade — an agent that reads market-relevant news and routes trades across chains through LI.FI. Winner, LI.FI Agentic Commerce API Vibeathon. Experimental hackathon project, not a trading product.",
    tags: ["AI agents", "LI.FI"],
    link: "https://x.com/Harystylesdev/status/2031146899118399619",
    repo: "#",
  },
  {
    title: "ChainGuard",
    category: "Uniswap v4 Hook · UHI8 Capstone",
    description:
      "A Uniswap v4 hook that notices when a pool is being misused. A security-focused concept for monitoring swap activity and flagging anomalous behaviour inside the hook lifecycle. Capstone for the Uniswap Hook Incubator (UHI8).",
    tags: ["Solidity", "Foundry", "Uniswap v4"],
    link: "https://opensea.io/item/zora/0xf87F1444b48D75EAe025e64Ab3f4Fc68426B4B37/34",
    repo: "#",
  },
  {
    title: "AkashChat",
    category: "AI · Cosmos · Next.js 15",
    description:
      "AI-powered behavioral health platform using Next.js 15, MongoDB, and Akash's AI API. Features LLM switching, analytics dashboard, secure auth, and responsive UI.",
    tags: ["Next.js", "MongoDB", "Akash", "AI"],
    link: "#",
    repo: "https://github.com/harystyleseze/AkashChatAgent",
  },
  {
    title: "PinAccess",
    category: "Creator monetization · x402",
    description:
      "Decentralized creator monetization platform enabling paid content access using the x402 payment protocol.",
    tags: ["x402", "Web3", "Next.js"],
    link: "#",
    repo: "#",
  },
  {
    title: "Arcive",
    category: "IPFS marketplace · USDC",
    description:
      "Decentralized IPFS-based marketplace where creators sell content for USDC and users stake AST tokens for rewards, fully governed by smart contracts.",
    tags: ["IPFS", "USDC", "Smart contracts"],
    link: "#",
    repo: "#",
  },
  {
    title: "KwikQwik Pay",
    category: "Payment app · Arc Testnet",
    description:
      "Payment application on Arc Testnet with integrated wallet and settlement flows.",
    tags: ["Payments", "Arc", "Web3"],
    link: "#",
    repo: "#",
  },
  {
    title: "CartForge",
    category: "REST API · E-commerce",
    description:
      "Production-grade REST API for e-commerce with Express, MongoDB, JWT Auth, Stripe integration, and file uploads via Multer & Cloudinary.",
    tags: ["Express", "MongoDB", "Stripe", "JWT"],
    link: "#",
    repo: "#",
  },
  {
    title: "storycraft-ai",
    category: "Story → narrated video",
    description:
      "Story idea to narrated video pipeline. On the bench alongside core-testnet-validator-node-installer.",
    tags: ["AI", "Video", "Next.js"],
    link: "#",
    repo: "https://github.com/harystyleseze/storycraft-ai",
  },
];

export default function Projects() {
  return (
    <div>
      <section className="section">
        <div className="container">
          <SectionTitle title="Projects" description="Selected work across AI, blockchain, and developer tools — many built in public and open source." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p) => (
              <div key={p.title} className="card flex flex-col h-full p-6 lg:p-8">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="heading-md">{p.title}</h3>
                  <span className="badge badge-outline">{p.category}</span>
                </div>
                <p className="text-brand-600 leading-relaxed mb-5 flex-1">{p.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {p.tags.map((t) => (
                    <SkillChip key={t} label={t} />
                  ))}
                </div>
                <div className="flex gap-3 mt-auto pt-4">
                  {p.link !== "#" && <a href={p.link} target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-hover underline underline-offset-2 text-sm font-medium">Live demo</a>}
                  {p.repo !== "#" && <a href={p.repo} target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-hover underline underline-offset-2 text-sm font-medium">Repository</a>}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-brand-500">
            More builds and experiments live on <ExternalLink href="https://github.com/harystyleseze">GitHub</ExternalLink>.
          </p>
        </div>
      </section>
    </div>
  );
}
