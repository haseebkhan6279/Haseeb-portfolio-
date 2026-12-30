"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { PROJECT_GROUPS, PROJECTS } from "@/data/projects";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { SplitReveal } from "@/components/ui/Reveal";

type Group = (typeof PROJECT_GROUPS)[number];

function Row({ group }: { group: Group }) {
  const rail = useRef<HTMLUListElement>(null);
  const move = (dir: number) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.7, behavior: "smooth" });

  return (
    <div className="cat-row border-t border-line-strong py-10 sm:py-14">
      <div className="shell flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <div>
          <h3 className="font-display text-[clamp(1.7rem,3.4vw,3.1rem)] leading-none">{group.title}</h3>
          <p className="mt-2.5 text-fg-2">
            {group.projects.length} projects. {group.blurb}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href={`/work?category=${encodeURIComponent(group.filter)}`} className="link-underline mr-3 font-medium">
            Filter all work
          </Link>
          <button type="button" onClick={() => move(-1)} aria-label={`Previous in ${group.title}`} className="grid h-11 w-11 place-items-center rounded-[10px] border border-line-strong transition-colors hover:bg-fg hover:text-bg">
            <ArrowLeft size={18} />
          </button>
          <button type="button" onClick={() => move(1)} aria-label={`Next in ${group.title}`} className="grid h-11 w-11 place-items-center rounded-[10px] border border-line-strong transition-colors hover:bg-fg hover:text-bg">
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <ul
        ref={rail}
        className="rail cat-rail mt-7 gap-4 px-[var(--gutter)] [scroll-padding-inline:var(--gutter)] sm:mt-9 sm:gap-5"
      >
        {group.projects.map((p) => (
          <li key={p.slug} className="cat-card relative w-[min(27rem,80vw)] shrink-0 snap-start">
            <Link href={`/work/${p.slug}`} className="group block">
              <div className="overflow-hidden rounded-xl p-3 pb-0 sm:p-5 sm:pb-0" style={{ background: p.tint?.bg }}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-t-lg transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-2 group-focus-visible:-translate-y-2 [transform:translateY(0.5rem)]">
                  <Image src={p.image} alt="" fill sizes="432px" className="object-cover object-top" />
                </div>
              </div>
              <p className="mt-4 font-display text-xl">{p.name}</p>
              <p className="mt-0.5 text-fg-2">{p.tagline}</p>
            </Link>
            <div className="mt-2 flex items-center gap-5">
              {p.url ? (
                <a href={p.url} target="_blank" rel="noreferrer" aria-label={`Visit the ${p.name} website`} className="link-underline inline-flex items-center gap-1 py-1.5 font-medium text-accent">
                  Visit site <ArrowUpRight size={16} />
                </a>
              ) : (
                <span className="py-1.5 text-muted">{p.status === "In development" ? "In progress" : "Private project"}</span>
              )}
              <Link href={`/work/${p.slug}`} aria-label={`${p.name} case study`} className="link-underline py-1.5 font-medium">
                Case study
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Every project once, grouped by what it does. */
export default function ProjectCategories() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>(".cat-row", root.current).forEach((row) => {
        gsap.from(row.querySelectorAll(".cat-card"), {
          x: 160,
          opacity: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.06,
          scrollTrigger: { trigger: row, start: "top 78%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="categories" className="relative overflow-x-clip pt-[clamp(5rem,10vw,9rem)]">
      <div className="shell mb-12 sm:mb-20">
        <SplitReveal as="h2" className="h-section max-w-[16ch]">
          All {PROJECTS.length} projects, by what they do
        </SplitReveal>
      </div>
      {PROJECT_GROUPS.map((g) => (
        <Row key={g.title} group={g} />
      ))}
    </section>
  );
}
