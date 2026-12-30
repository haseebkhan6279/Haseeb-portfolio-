import { SERVICES } from "@/data/experience";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Services() {
  return (
    <section id="services" className="section scroll-mt-10">
      <div className="shell">
        <SectionHeading title="What I can build for you">
          One person responsible for design, engineering and launch, so nothing gets lost between agencies.
        </SectionHeading>
      </div>
      <ul className="border-b border-line-strong">
        {SERVICES.map((s) => (
          <li key={s.title} className="svc-row border-t border-line-strong">
            <div className="shell relative grid gap-3 py-7 sm:py-9 lg:grid-cols-[1.1fr_1fr_0.7fr] lg:items-center lg:gap-10">
              <h3 className="font-display text-[clamp(1.6rem,3vw,2.7rem)] leading-[1.02]">{s.title}</h3>
              <p className="max-w-[34rem] leading-relaxed text-fg-2 transition-colors duration-300">{s.blurb}</p>
              <ul className="text-[0.95rem] leading-relaxed text-fg-2">
                {s.points.map((pt) => (
                  <li key={pt} className="transition-colors duration-300">
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
