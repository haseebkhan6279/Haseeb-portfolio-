import { SplitReveal } from "@/components/ui/Reveal";

/** Page intro for inner routes: copy on the left, a page-specific visual on the right. */
export default function PageHeader({
  title,
  accent,
  lede,
  children,
  aside,
}: {
  title: string;
  /** Rest of the title, after `title`. */
  accent?: string;
  lede?: React.ReactNode;
  children?: React.ReactNode;
  /** Visual shown beside the copy on large screens (below it on small ones). */
  aside?: React.ReactNode;
}) {
  return (
    <header className="overflow-hidden">
      <div
        className={`shell pb-14 pt-32 sm:pb-24 sm:pt-44 ${
          aside ? "grid items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16" : ""
        }`}
      >
        <div className="min-w-0">
          <SplitReveal as="h1" className="h-display max-w-[14ch]" immediate>
            {title}
            {accent ? ` ${accent}` : null}
          </SplitReveal>
          {lede ? <p className="lede mt-7 max-w-2xl">{lede}</p> : null}
          {children}
        </div>
        {aside ? <div className="min-w-0">{aside}</div> : null}
      </div>
    </header>
  );
}
