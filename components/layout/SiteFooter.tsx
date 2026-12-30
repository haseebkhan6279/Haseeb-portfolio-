"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { CONTACT, PROFILE, SOCIALS } from "@/data/site";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import LocalTime from "@/components/ui/LocalTime";
import { SplitReveal } from "@/components/ui/Reveal";

const SITEMAP = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const PROFILES = [
  ...SOCIALS.filter((s) => s.label !== "Email"),
  ...(CONTACT.upwork ? [{ label: "Upwork", href: CONTACT.upwork }] : []),
  ...(CONTACT.fiverr ? [{ label: "Fiverr", href: CONTACT.fiverr }] : []),
];

export default function SiteFooter() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".foot-name", {
        yPercent: 70,
        ease: "none",
        scrollTrigger: { trigger: ".foot-name-box", start: "top bottom", end: "bottom bottom", scrub: true },
      });
    },
    { scope: root },
  );

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  }

  return (
    <footer ref={root} className="relative overflow-hidden bg-[#2b2bff] text-white">
      <div className="shell pt-[clamp(5rem,10vw,9rem)]">
        <SplitReveal as="h2" className="max-w-[13ch] font-display text-[clamp(2.8rem,8vw,8rem)] font-[680] leading-[0.94] tracking-[-0.042em]">
          Tell me what you want to build
        </SplitReveal>
        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[32rem] text-lg leading-relaxed text-white/90">
            Send the goal, the timeline and the budget. I usually reply within 24 hours with questions or a clear next step.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn bg-white text-[#0d1020] hover:bg-[#e7eaee]">
              Start a project <ArrowUpRight size={17} />
            </Link>
            <button type="button" onClick={copyEmail} aria-live="polite" className="btn border border-white/60 hover:border-white">
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Email copied" : CONTACT.email}
            </button>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-white/35 pt-6 md:flex-row md:justify-between">
          <nav className="flex flex-wrap gap-x-7 gap-y-2" aria-label="Footer">
            {SITEMAP.map((l) => (
              <Link key={l.href} href={l.href} className="link-underline">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-wrap gap-x-7 gap-y-2">
            {PROFILES.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="link-underline">
                {s.label}
              </a>
            ))}
          </div>
          <p className="text-white/90">
            © {new Date().getFullYear()}, Lahore <LocalTime />
          </p>
        </div>
      </div>
      <div aria-hidden className="foot-name-box mt-10 overflow-hidden">
        <p className="foot-name select-none whitespace-nowrap text-center font-display text-[13.2vw] font-[720] leading-[0.8] tracking-[-0.055em]">
          {PROFILE.displayName}
        </p>
      </div>
    </footer>
  );
}
