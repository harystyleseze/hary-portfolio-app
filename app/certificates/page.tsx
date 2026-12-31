import Link from "next/link";
import { SectionTitle, SkillChip } from "@/components/ui";

const awards = [
  {
    title: "Nelson Mandela Essay Prize — 2nd Place",
    org: "Yale Global Justice Program · Academics Stand Against Poverty",
    year: "2026",
    detail: "“The Unfinished Decolonization: African Sovereignty in the Digital Governance of Critical Minerals” — invited for publication in JASAP.",
    type: "Award",
  },
  {
    title: "HackSecret 5 — Track 2 Winner",
    org: "Autonomys Auto Drive",
    year: "2025",
    detail: "DCFR — a community-governed file repository on FileDAO.",
    type: "Hackathon",
  },
  {
    title: "LI.FI Agentic Commerce — Vibeathon Winner",
    org: "LI.FI",
    year: "2025",
    detail: "Dispatch — an agent that routes cross-chain trades from news headlines.",
    type: "Hackathon",
  },
  {
    title: "YNAG Essay Competition — Top 25",
    org: "YNAG",
    year: "2019",
    detail: "Recognized among the top 25 essay winners.",
    type: "Award",
  },
];

const certificates = [
  {
    title: "FinTech Security & Regulation (RegTech)",
    issuer: "The Hong Kong University of Science and Technology via Coursera",
    year: "2026",
    verify: "https://coursera.org/verify/AUKX4RDKOI9M",
  },
  {
    title: "Nanotechnology and Nanosensors, Part 1",
    issuer: "Technion – Israel Institute of Technology via Coursera",
    year: "2023",
    verify: "https://coursera.org/verify/P5L7CB9T8J9E",
  },
  {
    title: "Getting Started with AI on Jetson Nano",
    issuer: "NVIDIA",
    year: "2025",
    verify: "https://learn.nvidia.com/certificates?id=AF8O7uFCSPCdhxG4BMuj-w",
  },
  {
    title: "Power BI Data Analyst Associate — Cloud Skills Challenge",
    issuer: "Microsoft Learn Student Ambassadors",
    year: "2023",
    verify: "#",
  },
  {
    title: "ATF AI Challenge — Phase 1",
    issuer: "African Technology Forum / AI School",
    year: "2026",
    verify: "https://learn.atfchallenge.org/certificate-verification",
  },
  {
    title: "Full Stack Software Engineering",
    issuer: "ALX Africa",
    year: "2023–2025",
    verify: "#",
  },
  {
    title: "SSCE (NECO)",
    issuer: "Government Secondary School, Jikwoyi, Abuja",
    year: "2015",
    detail: "English C5 · Mathematics C6 · Civic Education B2 · Biology B3 · Chemistry B3 · Physics B3",
  },
];

export default function Certificates() {
  return (
    <div>
      <section className="section">
        <div className="container">
          <SectionTitle title="Awards & certificates" description="Recognition across essays, hackathons, and continuous learning — a certificate from 2016 proves where it started." />
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="heading-md mb-4">Awards</h3>
              {awards.map((a) => (
                <div key={a.title} className="card p-5">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="heading-md">{a.title}</h3>
                      <span className="badge badge-outline">{a.type}</span>
                    </div>
                    <span className="text-accent font-semibold">{a.year}</span>
                  </div>
                  <p className="text-brand-500 text-sm mb-2">{a.org}</p>
                  <p className="text-brand-600 text-sm leading-relaxed">{a.detail}</p>
                </div>
              ))}
            </div>
            <div className="space-y-6">
              <h3 className="heading-md mb-4">Certificates & courses</h3>
              {certificates.map((c) => (
                <div key={c.title} className="card p-5">
                  <h3 className="heading-md">{c.title}</h3>
                  <p className="text-brand-500 text-sm mb-1">{c.issuer}</p>
                  <p className="text-brand-600 text-sm mb-3">{c.year}</p>
                  {c.detail && <p className="text-brand-600 text-xs mb-3">{c.detail}</p>}
                  {c.verify !== "#" ? (
                    <a href={c.verify} target="_blank" rel="noopener noreferrer" className="text-accent text-sm font-medium hover:text-accent-hover">Verify credential</a>
                  ) : (
                    <span className="text-xs text-brand-400">Credential on file</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
