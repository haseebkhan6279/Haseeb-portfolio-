"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Component, Suspense, useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { FEATURED_PROJECTS, PROJECTS } from "@/data/projects";
import { PROFILE } from "@/data/site";
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";

const ProjectRing = dynamic(() => import("@/components/three/ProjectRing"), { ssr: false });

const LIVE = PROJECTS.filter((p) => p.url).length;
const noop = () => () => {};

let webgl: boolean | undefined;
/** Checked once: WebGL is available and the visitor has not asked for less motion. */
function canRender3D() {
  if (webgl === undefined) {
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      webgl = Boolean(gl);
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      webgl = false;
    }
  }
  return webgl && !prefersReducedMotion();
}

/** If the 3D scene fails, the hero shows the flat screens instead. */
class SceneBoundary extends Component<{ children: React.ReactNode; fallback: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function FlatScreens() {
  return (
    <div className="absolute inset-x-0 bottom-0 flex justify-center gap-4 px-4">
      {FEATURED_PROJECTS.slice(0, 3).map((p, i) => (
        <div key={p.slug} className={`relative aspect-[16/10] w-[min(30rem,80vw)] shrink-0 overflow-hidden rounded-t-xl ${i === 1 ? "" : "mt-10"}`}>
          <Image src={p.image} alt="" fill sizes="480px" className="object-cover object-top" />
        </div>
      ))}
    </div>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const copy = useRef<HTMLDivElement>(null);
  const copyEnd = useRef(0.45);
  const [active, setActive] = useState(true);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const three = useSyncExternalStore<boolean | null>(noop, canRender3D, () => null);

  useEffect(() => {
    if (!root.current) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = copy.current;
    const stage = el?.parentElement;
    if (!el || !stage) return;
    // offsetHeight ignores the scroll animation, so this stays correct mid-scroll.
    const measure = () => (copyEnd.current = (el.offsetTop + el.offsetHeight + 28) / stage.offsetHeight);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(stage);
    return () => ro.disconnect();
  }, []);

  useGSAP(
    () => {
      if (!three) return;
      const q = gsap.utils.selector(root);
      ScrollTrigger.create({
        trigger: root.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => (progress.current = self.progress),
      });
      // Only opacity and transform are animated, so scrolling never triggers layout or paint.
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: true },
        })
        .to(q(".hero-copy"), { yPercent: -22, autoAlpha: 0, duration: 0.2 }, 0.04)
        .to(q(".hero-night"), { opacity: 1, duration: 0.3 }, 0.26)
        .fromTo(q(".hero-inside > *"), { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.14, stagger: 0.04 }, 0.66)
        .to({}, { duration: 0.08 }, 0.92);
    },
    { scope: root, dependencies: [three] },
  );

  return (
    <section ref={root} className={three === false ? "relative" : "relative h-[340svh]"} aria-label="Introduction">
      <div className="sticky top-0 h-svh min-h-[34rem] overflow-hidden">
        <div aria-hidden className="hero-night absolute inset-0 bg-[#0d1020] opacity-0" />

        <div aria-hidden className={`absolute inset-0 transition-opacity duration-700 ${ready || three === false ? "opacity-100" : "opacity-0"}`}>
          {three === false ? <FlatScreens /> : null}
          {three ? (
            <SceneBoundary fallback={<FlatScreens />}>
              <Suspense fallback={null}>
                <ProjectRing progress={progress} copyEnd={copyEnd} active={active} onReady={onReady} />
              </Suspense>
            </SceneBoundary>
          ) : null}
        </div>

        <div ref={copy} className="hero-copy shell relative pt-[clamp(5.25rem,13svh,8.5rem)]">
          <h1 className="hero-h1 font-display text-[min(9.4vw,3.6rem)] sm:text-[clamp(2.55rem,min(6.5vw,11.5svh),7.4rem)] font-[680] leading-[0.95] tracking-[-0.042em]">
            <span className="rise">
              <span>Websites, apps and SaaS</span>
            </span>{" "}
            <span className="rise" style={{ ["--d" as string]: "0.09s" }}>
              <span>that run real businesses.</span>
            </span>
          </h1>
          <div className="mt-4 flex flex-col gap-5 sm:mt-6 sm:gap-6 lg:mt-8 lg:flex-row lg:items-center lg:justify-between">
            <span className="rise max-w-[34rem]" style={{ ["--d" as string]: "0.2s" }}>
              <span className="text-[clamp(1.02rem,1.35vw,1.25rem)] leading-snug text-fg-2">
                I’m {PROFILE.displayName}, a full-stack developer. I design, build and launch products for companies in
                the UK, the US and Pakistan.
              </span>
            </span>
            <div className="page-in flex flex-wrap gap-2.5 max-sm:[&>.btn]:flex-1 max-sm:[&>.btn]:px-3 sm:gap-3 [animation-delay:0.45s]">
              <Link href="/contact" className="btn btn-primary">
                Start a project <ArrowUpRight size={17} />
              </Link>
              <Link href="/#work" className="btn btn-ghost">
                See the work <ArrowDown size={17} />
              </Link>
            </div>
          </div>
        </div>

        {three === false ? null : (
          <div className="hero-inside pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white [&>*]:opacity-0">
            <p className="font-display text-[clamp(2rem,min(5.4vw,10svh),6.4rem)] font-[680] leading-[0.95] tracking-[-0.04em] [text-shadow:0_2px_40px_rgb(13_16_32/0.9)]">
              {PROJECTS.length} projects.
              <br />
              {LIVE} you can open today.
            </p>
            <p className="mt-4 text-lg text-white/90 [text-shadow:0_1px_16px_rgb(13_16_32/1)]">The strongest six come first.</p>
          </div>
        )}
      </div>
    </section>
  );
}
