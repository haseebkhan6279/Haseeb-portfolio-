"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { FEATURED_PROJECTS, type Project } from "@/data/projects";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

function Scene({ project: p, index }: { project: Project; index: number }) {
  const shots = [p.image, ...(p.gallery ?? [])];
  const ink = p.tint?.ink;
  return (
    <li className="scene relative h-[200svh] motion-reduce:h-auto [&:not(:first-child)]:-mt-[100svh] motion-reduce:[&:not(:first-child)]:mt-0" style={{ zIndex: index }}>
      <div
        className={`sticky top-0 h-svh min-h-[34rem] overflow-hidden motion-reduce:relative ${ink ? "text-[#0d1020]" : "text-white"}`}
        style={{ background: p.tint?.bg }}
      >
        <div className="scene-inner grid h-full content-center gap-6 px-[max(1.15rem,3.4vw)] pb-6 pt-20 will-change-transform lg:grid-cols-[minmax(19rem,0.62fr)_minmax(0,1.38fr)] lg:items-center lg:gap-[4vw] lg:pr-0 lg:pt-16">
          <div className="min-w-0">
            <h3 className="font-display text-[clamp(2.1rem,4.1vw,4.6rem)] font-[680] leading-[0.95] tracking-[-0.042em] [overflow-wrap:anywhere]">
              {p.name}
            </h3>
            <p className="mt-3 text-[clamp(1.05rem,1.5vw,1.4rem)] font-medium leading-snug lg:mt-5">{p.tagline}</p>
            <p className="mt-4 hidden max-w-[30rem] leading-relaxed opacity-85 sm:block">{p.description}</p>
            <div className="mt-5 flex flex-wrap gap-3 lg:mt-8">
              <Link href={`/work/${p.slug}`} className={`btn ${ink ? "bg-[#0d1020] text-white" : "bg-white text-[#0d1020]"}`}>
                Case study
              </Link>
              {p.url ? (
                <a href={p.url} target="_blank" rel="noreferrer" className="btn border border-current">
                  Live site <ArrowUpRight size={17} />
                </a>
              ) : null}
            </div>
            <p className="mt-6 hidden text-sm opacity-80 lg:block">{p.stack.slice(0, 5).join(", ")}</p>
          </div>

          {/* The window stays still while the site inside it scrolls. */}
          <div className="scene-window relative aspect-[16/18] w-full sm:aspect-[16/10] overflow-hidden rounded-xl shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)] lg:w-[108%]">
            <div className="scene-strip will-change-transform">
              {shots.map((src, i) => (
                <div key={src} className={`relative aspect-[16/10] w-full ${i ? "motion-reduce:hidden" : ""}`}>
                  <Image src={src} alt={i ? "" : `${p.name}: ${p.tagline}`} fill sizes="(min-width: 1024px) 70vw, 100vw" className="object-cover object-top" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

/** The six strongest interfaces, each on its own colour. Every scene slides over the one before it. */
export default function FeaturedScenes() {
  const root = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const scenes = gsap.utils.toArray<HTMLElement>(".scene", root.current);
      scenes.forEach((scene, i) => {
        const strip = scene.querySelector<HTMLElement>(".scene-strip");
        const windowEl = strip?.parentElement;
        if (strip && windowEl) {
          gsap.to(strip, {
            y: () => -(strip.offsetHeight - windowEl.offsetHeight),
            ease: "none",
            scrollTrigger: { trigger: scene, start: i ? "top 35%" : "top top", end: "top+=105% top", scrub: 0.4, invalidateOnRefresh: true },
          });
        }
        gsap.from(scene.querySelector(".scene-window"), {
          xPercent: 14,
          rotate: 2.5,
          ease: "none",
          scrollTrigger: { trigger: scene, start: "top bottom", end: "top top", scrub: true },
        });
        if (i < scenes.length - 1) {
          gsap.to(scene.querySelector(".scene-inner"), {
            scale: 0.92,
            yPercent: -8,
            ease: "none",
            scrollTrigger: { trigger: scenes[i + 1], start: "top bottom", end: "top top", scrub: true },
          });
        }
      });
    },
    { scope: root },
  );

  return (
    <section id="work" aria-label="Best work">
      <h2 className="sr-only">Best work</h2>
      <ol ref={root} className="relative isolate">
        {FEATURED_PROJECTS.map((p, i) => (
          <Scene key={p.slug} project={p} index={i} />
        ))}
      </ol>
    </section>
  );
}
