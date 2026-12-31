"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { name: "Work", href: "#work" },
  { name: "Practice", href: "#practice" },
  { name: "Academy & Labs", href: "#academy" },
  { name: "Writing", href: "/writing" },
  { name: "Certificates", href: "/certificates" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-40 border-b border-brand-800/10 bg-white/80 backdrop-blur-md"
      aria-label="Main navigation"
    >
      <div className="container">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex items-center gap-2">
            <span className="rounded-lg bg-accent px-2 py-1 text-xs font-bold text-white tracking-widest uppercase">H</span>
            <span className="font-bold text-xl tracking-tight text-brand-900">Hary</span>
          </Link>

          <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-brand-700">
            {links.map((l) => (
              <Link
                key={l.name}
                href={l.href}
                className="transition-colors hover:text-accent"
              >
                {l.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              className="btn-ghost hidden lg:inline-flex"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? "Close menu" : "Menu"}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`lg:hidden border-t border-brand-800/10 bg-white mt-2 ${open ? "max-height-[400px] opacity-100 mt-6 pb-6" : "max-h-0 opacity-0 overflow-hidden transition-all duration-300"}`}
        >
          <div className="flex flex-col gap-1 py-4">
            {links.map((l) => (
              <Link
                key={l.name}
                href={l.href}
                className="px-4 py-3 block rounded-lg text-brand-700 transition-colors hover:bg-brand-50 hover:text-accent"
                onClick={() => setOpen(false)}
              >
                {l.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-brand-800/10 bg-brand-950 text-brand-100">
      <div className="container py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 mb-12">
          <div className="col-span-2 md:col-span-1">
            <span className="rounded-lg bg-accent px-2 py-1 text-xs font-bold text-white tracking-widest uppercase inline-block mb-3">H</span>
            <span className="font-bold text-xl tracking-tight text-white">Hary</span>
            <p className="mt-3 text-sm text-brand-400 max-w-xs leading-relaxed">
              Software engineer, blockchain developer, and DevRel advocate in Lagos, Nigeria.
              I build useful things and share what I learn.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white tracking-uppercase mb-6">Navigate</h4>
            <ul className="space-y-2 text-sm text-brand-400">
              {links.map((l) => (
                <li key={l.name}>
                  <a href={l.href} className="hover:text-accent transition-colors">
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white tracking-uppercase mb-6">Connect</h4>
            <ul className="space-y-2 text-sm text-brand-400">
              <li>
                <a href="https://x.com/harystyleshq" className="hover:text-accent transition-colors">X / Twitter</a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/harrison-eze-dev/" className="hover:text-accent transition-colors">LinkedIn</a>
              </li>
              <li>
                <a href="https://github.com/harystyleseze" className="hover:text-accent transition-colors">GitHub</a>
              </li>
              <li>
                <a href="https://t.me/DevHarystyles" className="hover:text-accent transition-colors">Telegram</a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white tracking-uppercase mb-6">Instagram</h4>
            <p className="text-xs text-brand-400 mb-3">Highlights: projects, AI tips, labs, events, fashion</p>
            <a href="https://instagram.com/harystyleshq" className="btn-ghost">View profile</a>
          </div>
        </div>

        <div className="border-t border-brand-800/30 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-500">
          <p>Harrison Eze — Hary. Built with Next.js.</p>
          <p>ceze5265@gmail.com · Lagos, NG</p>
        </div>
      </div>
    </footer>
  );
}
