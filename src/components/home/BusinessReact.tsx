import { tinaField } from "tinacms/dist/react";
import ArrowLink from "../ui/ArrowLink";
import Eyebrow from "../ui/Eyebrow";
import FeatureCard from "./FeatureCard";
import { useHomeSection, type HomeQueryProps } from "./types";

function Benefit({ label, text }: { label: string; text: string }) {
  if (!text) return null;
  return (
    <span className="text-body-sm leading-[1.55] text-content-muted transition-colors duration-700 group-hover:text-white group-focus-visible:text-white">
      <span className="font-semibold text-content transition-colors duration-700 group-hover:text-white group-focus-visible:text-white">{label}</span> {text}
    </span>
  );
}

function ResultsBand({ business }: { business: any }) {
  const stats = (business.stats || []).filter((stat: any) => stat?.value);
  return (
    <div data-reveal="up" suppressHydrationWarning className="flex flex-col gap-8 rounded-[32px] bg-brand-night px-7 py-9 text-white sm:px-11 sm:py-10 lg:flex-row lg:items-center lg:justify-between">
      {stats.length > 0 && (
        <dl className="grid gap-6 sm:grid-cols-3 sm:gap-14 lg:flex">
          {stats.map((stat: any, index: number) => (
            <div key={index} data-tina-field={tinaField(stat)}>
              <dt className={`text-[40px] font-bold tracking-[-1px] ${stat.highlight ? "text-brand-pink" : ""}`}>{stat.value}</dt>
              <dd className="whitespace-pre-line text-caption-md leading-[1.5] text-brand-primary-light">{stat.label}</dd>
            </div>
          ))}
        </dl>
      )}
      {business.cta?.label && (
        <div className="flex flex-col items-start gap-2.5">
          <ArrowLink href={business.cta.url || "#"} variant="pink" size="lg" data-tina-field={tinaField(business, "cta")}>
            {business.cta.label}
          </ArrowLink>
          {business.ctaNote && (
            <p className="pl-7 text-caption-md text-brand-primary-light" data-tina-field={tinaField(business, "ctaNote")}>
              {business.ctaNote}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default function BusinessReact(props: HomeQueryProps) {
  const business = useHomeSection(props, "business");
  if (!business) return <div hidden />;
  const items = (business.items || []).filter(Boolean);

  return (
    <section id="empresas" className="scroll-mt-[84px] pb-16 md:pb-[88px]">
      <div className="container-xl">
        <div className="mb-10 grid items-end gap-6 md:mb-12 lg:grid-cols-2 lg:gap-16">
          <div>
            {business.eyebrow && (
              <Eyebrow variant="pink" tilted className="mb-6" data-reveal="up" suppressHydrationWarning data-tina-field={tinaField(business, "eyebrow")}>
                {business.eyebrow}
              </Eyebrow>
            )}
            <h2 data-reveal="up" suppressHydrationWarning data-delay="80" className="text-[32px] font-bold leading-[1.08] tracking-[-0.036em] md:text-[44px]" data-tina-field={tinaField(business, "title")}>
              {business.title}
            </h2>
          </div>
          <p data-reveal="up" suppressHydrationWarning data-delay="160" className="text-[17px] leading-[1.65] text-content-muted" data-tina-field={tinaField(business, "description")}>
            {business.description}
          </p>
        </div>
        {items.length > 0 && (
          <div className="mb-5 grid gap-5 md:grid-cols-3">
            {items.map((item: any, index: number) => (
              <FeatureCard key={index} item={item} index={index} className="md:min-h-[400px]">
                <Benefit label={business.benefitLabel || ""} text={item.benefit} />
              </FeatureCard>
            ))}
          </div>
        )}
        <ResultsBand business={business} />
      </div>
    </section>
  );
}
