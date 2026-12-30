"use client";

import { ArrowUpRight, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { PROJECTS } from "@/data/projects";
import { PROFILE } from "@/data/site";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import Counter from "@/components/ui/Counter";
import { ScrubText } from "@/components/ui/Reveal";

const STATS = [
  { value: PROJECTS.length, label: "projects in this portfolio" },
  { value: PROJECTS.filter((p) => p.url).length, label: "live sites you can open" },
  { value: 3, label: "countries with clients" },
];

export default function AboutTeaser({ photo }: { photo: string | null }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(".about-photo", { yPercent: -7 }, {
        yPercent: 7,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" className="theme-ink scroll-mt-0">
      <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
        {photo ? (
          <div className="relative min-h-[70svh] overflow-hidden lg:min-h-[52rem]">
            <div className="about-photo absolute inset-[-8%_0]">
              <Image src={photo} alt={`${PROFILE.displayName}, ${PROFILE.role}`} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[64%_center]" />
            </div>
          </div>
        ) : null}
        <div className="flex flex-col justify-center px-[max(1.15rem,5vw)] py-20">
          <h2 className="sr-only">About {PROFILE.displayName}</h2>
          <ScrubText
            className="font-display text-[clamp(1.7rem,3.3vw,3.2rem)] leading-[1.08]"
            text="I think like a product owner. I care whether the site loads fast, brings in customers and is easy for your team to run."
          />
          <p className="mt-8 max-w-[38rem] text-lg leading-relaxed text-fg-2">
            I work full-time at Hypelet and on contract with Tekvers, across the whole stack: Next.js and React in the
            browser, NestJS on the server and React Native on phones.
          </p>
          <dl className="mt-12 grid gap-8 sm:grid-cols-3">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="mt-2 text-fg-2">{s.label}</dt>
                <dd className="font-display text-[clamp(3rem,5vw,4.6rem)] leading-none">
                  <Counter value={s.value} />
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/about" className="btn btn-primary">
              More about me <ArrowUpRight size={17} />
            </Link>
            <a href={PROFILE.cv} target="_blank" rel="noreferrer" className="btn btn-ghost">
              Download CV <Download size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
