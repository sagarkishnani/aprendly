import { tinaField } from "tinacms/dist/react";
import { useDiagnosticoSection, type DiagnosticoQueryProps } from "./types";

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="ml-2 inline-block h-[0.6em] w-[0.6em] fill-brand-yellow" aria-hidden>
      <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
    </svg>
  );
}

export default function StatsReact(props: DiagnosticoQueryProps) {
  const stats = useDiagnosticoSection(props, "stats");
  const items = (stats?.items || []).filter(Boolean);
  if (!stats || items.length === 0) return <div hidden />;

  return (
    <section className="pb-16 md:pb-20">
      <div className="container-xl">
        <div className="rounded-[32px] bg-brand-primary px-5 py-12 text-center text-white sm:px-10 md:rounded-[48px] md:px-14 md:py-16">
          <h2 data-reveal="up" suppressHydrationWarning className="mx-auto mb-9 max-w-[760px] text-heading-md [text-wrap:balance]" data-tina-field={tinaField(stats, "title")}>
            {stats.title}
          </h2>
          <dl className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
            {items.map((stat: any, index: number) => (
              <div key={index} data-reveal="up" data-delay={index * 90} suppressHydrationWarning className="flex flex-col-reverse justify-center rounded-3xl bg-white/[.12] px-3 py-6 md:px-5 md:py-7">
                <dt className="text-caption-md md:text-body-sm" data-tina-field={tinaField(stat, "label")}>
                  {stat.label}
                </dt>
                <dd className="mb-1.5 flex items-center justify-center text-[32px] font-bold leading-tight tracking-[-0.035em] md:text-[44px]" data-tina-field={tinaField(stat, "value")}>
                  {stat.value}
                  {stat.star && <StarIcon />}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
