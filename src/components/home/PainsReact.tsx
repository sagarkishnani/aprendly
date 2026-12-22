import { tinaField } from "tinacms/dist/react";
import { useHomeSection, type HomeQueryProps } from "./types";

function painNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}

export default function PainsReact(props: HomeQueryProps) {
  const pains = useHomeSection(props, "pains");
  const items: string[] = (pains?.items || []).filter(Boolean);
  if (!pains || items.length === 0) return <div hidden />;

  return (
    <section className="pb-16 pt-2 md:pb-[88px] md:pt-6">
      <div className="container-xl">
        <h2 data-reveal="up" suppressHydrationWarning data-delay="80" className="mb-10 max-w-[720px] text-[32px] font-bold leading-[1.08] tracking-[-0.036em] md:mb-12 md:text-[44px]">
          <span data-tina-field={tinaField(pains, "titleLead")}>{pains.titleLead}</span>{" "}
          <span className="text-accent" data-tina-field={tinaField(pains, "titleHighlight")}>{pains.titleHighlight}</span>
        </h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((pain, index) => (
            <li
              key={index}
              data-reveal="up"
              suppressHydrationWarning
              data-delay={index * 100}
              className="flex min-h-[220px] flex-col justify-between gap-8 rounded-[32px] bg-brand-primary-lightest px-7 py-8 transition-transform duration-[1100ms] ease-[cubic-bezier(.19,1,.22,1)] hover:-translate-y-3 lg:min-h-[280px]"
            >
              <span className="text-[52px] font-bold leading-none tracking-[-2px] text-accent">{painNumber(index)}</span>
              <p className="text-[19px] font-medium leading-normal" data-tina-field={tinaField(pains, "items", index)}>{pain}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
