import { tinaField } from "tinacms/dist/react";
import ArrowLink from "../ui/ArrowLink";
import { useDiagnosticoSection, type CalTrigger, type DiagnosticoQueryProps } from "./types";

function Mascots() {
  return (
    <>
      <img
        src="/images/astry-mascot.svg"
        alt=""
        aria-hidden
        width={2313}
        height={3100}
        loading="lazy"
        data-float="10"
        className="pointer-events-none absolute bottom-6 left-4 hidden w-[110px] md:block lg:left-8 xl:w-[170px]"
      />
      <img
        src="/images/rocket-aprendly.webp"
        alt=""
        aria-hidden
        width={800}
        height={800}
        loading="lazy"
        data-float="14"
        className="pointer-events-none absolute right-4 top-8 hidden w-[120px] md:block lg:right-8 xl:w-[190px]"
      />
    </>
  );
}

export default function FinalCtaReact({ cal, ...props }: DiagnosticoQueryProps & { cal: CalTrigger }) {
  const finalCta = useDiagnosticoSection(props, "finalCta");
  if (!finalCta) return <div hidden />;

  return (
    <section className="relative overflow-hidden bg-brand-primary pb-32 pt-16 text-center text-white md:pt-20 lg:pb-20">
      <Mascots />
      <div className="container-lg relative flex max-w-[860px] flex-col items-center md:px-32 xl:px-8">
        <h2 data-reveal="up" suppressHydrationWarning className="mb-3.5 text-[32px] font-bold leading-[1.1] tracking-[-0.03em] [text-wrap:balance] md:text-[44px]" data-tina-field={tinaField(finalCta, "title")}>
          {finalCta.title}
        </h2>
        <p data-reveal="up" data-delay="80" suppressHydrationWarning className="mb-8 text-body-md md:text-[17px]" data-tina-field={tinaField(finalCta, "text")}>
          {finalCta.text}
        </p>
        {finalCta.ctaLabel && (
          <div data-reveal="up" data-delay="160" suppressHydrationWarning>
            <ArrowLink href={cal.href} {...cal.attributes} variant="pink" size="lg" data-tina-field={tinaField(finalCta, "ctaLabel")}>
              {finalCta.ctaLabel}
            </ArrowLink>
          </div>
        )}
      </div>
    </section>
  );
}
