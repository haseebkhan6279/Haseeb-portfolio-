"use client";

import { ArrowUpRight, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT, NAV_LINKS, PROFILE } from "@/data/site";
import { openCommandPalette } from "@/components/ui/CommandPalette";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 4) return;
      setHidden(y > last && y > 160);
      setSolid(y > 40);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const isCurrent = (href: string) => !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[80] transition-transform duration-500 ease-[var(--ease-out-expo)] focus-within:translate-y-0 ${
        hidden && !open ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div
        aria-hidden
        className={`absolute inset-0 border-b border-line bg-bg transition-opacity duration-300 ${solid && !open ? "opacity-100" : "opacity-0"}`}
      />
      <div data-clear={!solid && !open} className="site-bar shell relative z-20 flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" onClick={() => setOpen(false)} className="font-display text-xl" aria-label={`${PROFILE.displayName}, home`}>
          {PROFILE.displayName}
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isCurrent(l.href) ? "page" : undefined}
              className="link-underline py-1 font-medium aria-[current=page]:bg-[length:100%_1px]"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Search projects and pages"
            className="hidden h-11 w-11 place-items-center rounded-[10px] transition-colors hover:bg-surface lg:grid"
          >
            <Search size={19} />
          </button>
          <Link href="/contact" className="btn btn-primary hidden !h-11 sm:inline-flex">
            Start a project
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="btn btn-ghost !h-11 lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        inert={!open}
        data-lenis-prevent
        className={`absolute inset-x-0 top-0 z-10 flex h-dvh flex-col justify-between overflow-y-auto bg-bg px-[1.15rem] pb-8 pt-24 transition-[transform,visibility] duration-500 ease-[var(--ease-out-expo)] lg:hidden ${
          open ? "visible translate-y-0" : "invisible -translate-y-full"
        }`}
      >
        <nav aria-label="Mobile">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-line py-3.5 font-display text-4xl">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="mt-10 grid gap-3">
          <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-primary">
            Start a project <ArrowUpRight size={17} />
          </Link>
          <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="btn btn-ghost">
            WhatsApp {CONTACT.phone}
          </a>
        </div>
      </div>
    </header>
  );
}
