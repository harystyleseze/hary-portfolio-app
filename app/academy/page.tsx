import Link from "next/link";
import { SectionTitle, SkillChip } from "@/components/ui";

const academyItems = [
  {
    title: "AI & Home Labs",
    description:
      "Practical guides on how to set up AI labs and home labs — hardware, software, model serving, and fine-tuning environments you can run yourself.",
  },
  {
    title: "Blockchain Fundamentals",
    description:
      "Ethereum validator setup, staking, smart contracts, and Web3 onboarding — taught to 300+ students through NodeBridge Africa.",
  },
  {
    title: "Developer Tooling",
    description:
      "Tutorials, templates, and open-source tools so builders can ship faster: validator installers, starter kits, and API patterns.",
  },
];

const labGuides = [
  "Setting up an Ethereum validator node (NodeBridge Africa guide)",
  "Home AI lab: hardware picks, model serving, and fine-tuning on a budget",
  "Running AkashChat — AI behavioral health platform on Akash",
  "Web3 onboarding: wallets, gasless transactions, and smart accounts",
  "Validator UI installer for Core testnet (Bash, Terminal UI)",
];

export default function Academy() {
  return (
    <div>
      <section className="section">
        <div className="container">
          <SectionTitle title="Hary Academy & Labs" description="Teaching and sharing practical, hands-on material — built to be reproduced, not just read." />
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div className="space-y-6">
              <p className="text-brand-600 leading-relaxed text-lg">
                At Hary Academy I share setup guides, lab walkthroughs, and build logs so anyone can reproduce what I build — AI labs, home labs, validator nodes, and developer tooling.
              </p>
              <div className="space-y-5">
                {academyItems.map((item) => (
                  <div key={item.title} className="card p-5">
                    <h3 className="heading-md mb-2">{item.title}</h3>
                    <p className="text-brand-600 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="card p-8 lg:p-12">
              <h3 className="heading-md mb-4">Lab guides & walkthroughs</h3>
              <ul className="space-y-3 text-brand-600 text-sm leading-relaxed">
                {labGuides.map((g, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-accent font-bold">•</span>
                    {g}
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-brand-800/10">
                <p className="text-brand-500 text-sm mb-4">
                  Want a custom lab setup or workshop for your team?
                </p>
                <a href="/contact" className="text-accent hover:text-accent-hover font-medium">Get in touch</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
