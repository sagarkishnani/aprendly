import { tinaField } from "tinacms/dist/react";
import ArrowLink from "../ui/ArrowLink";
import { useDiagnosticoSection, type CalTrigger, type DiagnosticoQueryProps } from "./types";

export default function FinalCtaReact({ cal, ...props }: DiagnosticoQueryProps & { cal: CalTrigger }) {
  const finalCta = useDiagnosticoSection(props, "finalCta");
  if (!finalCta) return <div hidden />;

  return (
    <section className="bg-brand-primary pb-32 pt-16 text-center text-white md:pt-20 lg:pb-20">
      <div className="container-lg flex max-w-[860px] flex-col items-center">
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
