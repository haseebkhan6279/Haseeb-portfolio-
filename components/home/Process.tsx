"use client";

import { useRef } from "react";
import { PROCESS } from "@/data/experience";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import SectionHeading from "@/components/ui/SectionHeading";

/** Four steps on one line that draws itself as you scroll. */
export default function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      const st = { trigger: q(".proc-list")[0], start: "top 80%", end: "top 25%", scrub: 0.5 };
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.from(q(".proc-line"), { scaleX: 0, ease: "none", scrollTrigger: st });
        gsap.from(q(".proc-step"), { y: 50, opacity: 0, stagger: 0.25, ease: "power2.out", scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="process" className="section scroll-mt-10">
      <div className="shell">
        <SectionHeading title="How a project runs">
          You always know what is being built, what it costs and when it ships.
        </SectionHeading>
        <div className="proc-list relative">
          <div aria-hidden className="proc-line absolute inset-x-0 top-0 hidden h-[3px] origin-left bg-accent lg:block" />
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {PROCESS.map((p, i) => (
              <li key={p.step} className="proc-step border-t-[3px] border-accent pt-5 lg:border-transparent lg:pt-8">
                <h3 className="font-display text-2xl">
                  {i + 1}. {p.title}
                </h3>
                <p className="mt-3 leading-relaxed text-fg-2">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
