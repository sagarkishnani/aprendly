import { tinaField } from "tinacms/dist/react";
import ArrowLink from "./ArrowLink";
import RotatingWords from "./RotatingWords";
import { mediaUrl } from "../../utils/mediaUrl";

function CheckBadge() {
  return (
    <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-white text-accent" aria-hidden>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12l5 5L20 7" />
      </svg>
    </span>
  );
}

export default function FinalCtaBanner({ cta }: { cta: any }) {
  const words: string[] = (cta.rotatingWords || []).filter(Boolean);
  const highlights: string[] = (cta.highlights || []).filter(Boolean);

  return (
    <section className="pb-20 md:pb-[88px]">
      <div className="container-xl">
        <div
          className="relative grid items-center gap-10 overflow-hidden rounded-[32px] bg-brand-primary px-6 py-14 text-white sm:px-12 md:rounded-[48px] md:py-24 lg:min-h-[560px] lg:grid-cols-[minmax(0,1fr)_400px] lg:px-20"
          suppressHydrationWarning data-reveal="scale"
        >
          <img src="/images/bg-shapes.svg" alt="" className="pointer-events-none absolute right-0 top-0 h-full w-auto max-w-none opacity-60 lg:opacity-100" />
          <div className="relative flex flex-col items-start">
            <h2 className="mb-[22px] max-w-[660px] text-[clamp(2rem,3vw+0.9rem,3.25rem)] font-bold leading-[1.1] tracking-[-0.035em]">
              <span data-tina-field={tinaField(cta, "title")}>{cta.title}</span>{" "}
              {words.length > 0 && (
                <span data-tina-field={tinaField(cta, "rotatingWords")}>
                  <RotatingWords words={words} className="text-brand-yellow" />
                </span>
              )}
            </h2>
            <p className="mb-9 max-w-[540px] text-body-lg" data-tina-field={tinaField(cta, "text")}>
              {cta.text}
            </p>
            {cta.primary?.label && (
              <ArrowLink href={cta.primary.url || "/diagnostico-gratis"} variant="pink" size="lg" data-tina-field={tinaField(cta, "primary")}>
                {cta.primary.label}
              </ArrowLink>
            )}
            {highlights.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-body-sm" data-tina-field={tinaField(cta, "highlights")}>
                {highlights.map((highlight, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <CheckBadge />
                    {highlight}
                  </li>
                ))}
              </ul>
            )}
          </div>
          {cta.image && (
            <div className="relative hidden h-[420px] items-center justify-center lg:flex">
              <div className="absolute h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,.28)_0%,rgba(255,255,255,0)_68%)]" aria-hidden />
              <div className="relative w-[380px]" suppressHydrationWarning data-speed="-0.12">
                <img
                  src={mediaUrl(cta.image)}
                  alt={cta.imageAlt || ""}
                  className="block w-full drop-shadow-[0_40px_50px_rgba(22,11,51,0.35)]"
                  suppressHydrationWarning data-float="14"
                  data-tina-field={tinaField(cta, "image")}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
