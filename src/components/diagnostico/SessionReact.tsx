import { tinaField } from "tinacms/dist/react";
import { useDiagnosticoSection, type DiagnosticoQueryProps } from "./types";

export default function SessionReact(props: DiagnosticoQueryProps) {
  const session = useDiagnosticoSection(props, "session");
  const steps = (session?.steps || []).filter(Boolean);
  if (!session) return <div hidden />;

  return (
    <section className="pb-16 pt-12 md:pb-20 md:pt-16">
      <div className="container-xl max-w-[1200px]">
        <div className="mb-10 text-center">
          <h2 data-reveal="up" suppressHydrationWarning className="mb-3 text-heading-md [text-wrap:balance]" data-tina-field={tinaField(session, "title")}>
            {session.title}
          </h2>
          <p data-reveal="up" data-delay="80" suppressHydrationWarning className="text-body-md text-content-muted" data-tina-field={tinaField(session, "text")}>
            {session.text}
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {steps.map((step: any, index: number) => (
            <article
              key={index}
              data-reveal="up"
              data-delay={index * 100}
              suppressHydrationWarning
              className="rounded-3xl bg-brand-primary-lightest p-7 transition-transform duration-1000 ease-out-expo hover:-translate-y-1.5 md:rounded-[28px] md:p-[30px]"
            >
              <div className="mb-3.5 text-[40px] font-bold leading-none tracking-[-0.025em] text-accent" data-tina-field={tinaField(step, "number")}>
                {step.number}
              </div>
              <h3 className="mb-2 text-subtitle-lg font-bold" data-tina-field={tinaField(step, "title")}>
                {step.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-content-muted" data-tina-field={tinaField(step, "text")}>
                {step.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
