import Link from "next/link";
import { SectionTitle, SkillChip } from "@/components/ui";

const essays = [
  {
    title: "The Unfinished Decolonization: African Sovereignty in the Digital Governance of Critical Minerals",
    description:
      "Recognized with Second Prize at the Nelson Mandela Essay Prize Competition 2026 (Yale Global Justice Program). Invited for publication in a special issue of the Journal Academics Stand Against Poverty (JASAP). Presented at the Global Justice Program Annual Conference, Yale University, 6–8 November 2026.",
    type: "Essay · Research",
    venue: "Yale Global Justice Program / JASAP",
    year: "2026",
    award: "2nd Prize — Nelson Mandela Essay Prize",
  },
  {
    title: "YNAG Essay Competition entry",
    description:
      "Recognized among the Top 25 winners of the YNAG Essay Competition (December 2019), sponsored by Gbadebo Rhodes-Vivour.",
    type: "Essay",
    venue: "YNAG",
    year: "2019",
    award: "Top 25 winner",
  },
  {
    title: "Digital economy: Platforms to sell ebooks",
    description:
      "Research notes on digital-trade platforms and monetization channels for digital authors and creators.",
    type: "Research",
    venue: "Self-published",
    year: "2026",
  },
  {
    title: "AfCFTA Protocol on Digital Trade",
    description:
      "Study notes on the African Continental Free Trade Area Protocol on Digital Trade and its implications for African digital businesses.",
    type: "Research",
    venue: "AfCFTA / TradeRoots Africa",
    year: "2026",
  },
];

const publications = [
  {
    title: "JASAP special issue (invited)",
    venue: "Journal Academics Stand Against Poverty",
    year: "2026",
    note: "Invited for publication following the Nelson Mandela Essay Prize.",
  },
];

export default function Writing() {
  return (
    <div>
      <section className="section">
        <div className="container">
          <SectionTitle title="Writing & publications" description="Technical writing, essays, and long-form research — how I work out what things mean." />
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              {essays.map((e) => (
                <div key={e.title} className="card p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <SkillChip label={e.type} />
                    {e.award && <span className="badge badge-soft text-xs">{e.award}</span>}
                  </div>
                  <h3 className="heading-md mb-2">{e.title}</h3>
                  <p className="text-brand-600 leading-relaxed mb-4">{e.description}</p>
                  <div className="flex items-center gap-3 text-xs text-brand-500">
                    <span>{e.venue}</span>
                    <span>{e.year}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-6">
              <div className="card p-6">
                <h3 className="heading-md mb-3">Publications</h3>
                <p className="text-brand-600 text-sm leading-relaxed mb-4">
                  I'm gathering the first pieces now. They'll be listed here once published, not before.
                </p>
                {publications.map((p) => (
                  <div key={p.title} className="text-sm text-brand-600 leading-relaxed">
                    <div className="mb-2">{p.title}</div>
                    <div className="text-brand-500">{p.venue} · {p.year}</div>
                    <div className="text-xs text-brand-500 mt-1">{p.note}</div>
                  </div>
                ))}
              </div>
              <div className="card p-6 bg-brand-900 text-white rounded-2xl">
                <h3 className="heading-md mb-3 text-white">Want to collaborate?</h3>
                <p className="text-brand-300 leading-relaxed mb-6">
                  I write about AI, blockchain, developer relations, and building interesting products. Open to co-authoring essays and research.
                </p>
                <a href="mailto:ceze5265@gmail.com" className="text-accent hover:text-accent-hover underline underline-offset-2">ceze5265@gmail.com</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
