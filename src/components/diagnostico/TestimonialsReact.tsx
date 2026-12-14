import { tinaField } from "tinacms/dist/react";
import { mediaUrl } from "../../utils/mediaUrl";
import { useDiagnosticoSection, type DiagnosticoQueryProps, type DiagnosticoTestimonial } from "./types";

const EDGE_FADE = "linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)";

function TestimonialCard({ testimonial, duplicate }: { testimonial: DiagnosticoTestimonial; duplicate: boolean }) {
  return (
    <figure
      aria-hidden={duplicate || undefined}
      className="flex w-[300px] shrink-0 flex-col gap-[18px] rounded-3xl bg-brand-primary-lightest p-7 sm:w-[400px] sm:rounded-[28px] sm:p-[30px]"
    >
      <span className="text-subtitle-md tracking-[2px] text-brand-pink" aria-label="5 de 5 estrellas">
        ★★★★★
      </span>
      <blockquote className="flex-1 text-[15px] leading-[1.65]">{testimonial.quote}</blockquote>
      <figcaption className="flex items-center gap-3">
        {testimonial.image && (
          <img src={mediaUrl(testimonial.image)} alt="" loading="lazy" className="h-12 w-12 rounded-full object-cover object-[50%_25%]" />
        )}
        <div>
          <div className="text-[15px] font-semibold">{testimonial.name}</div>
          <div className="text-caption-md text-content-subtle">{testimonial.role}</div>
        </div>
      </figcaption>
    </figure>
  );
}

export default function TestimonialsReact({ testimonials, ...props }: DiagnosticoQueryProps & { testimonials: DiagnosticoTestimonial[] }) {
  const section = useDiagnosticoSection(props, "testimonials");
  if (!section || testimonials.length === 0) return <div hidden />;

  return (
    <section className="overflow-hidden pb-16 md:pb-[72px]">
      <div className="container-xl mb-9 text-center">
        <h2 data-reveal="up" suppressHydrationWarning className="text-heading-md [text-wrap:balance]" data-tina-field={tinaField(section, "title")}>
          {section.title}
        </h2>
      </div>
      <div style={{ maskImage: EDGE_FADE, WebkitMaskImage: EDGE_FADE }}>
        <div data-marquee="0.6" data-pause="" suppressHydrationWarning className="flex w-max items-stretch gap-5">
          {[false, true].map((duplicate) =>
            testimonials.map((testimonial) => (
              <TestimonialCard key={`${duplicate}-${testimonial.name}`} testimonial={testimonial} duplicate={duplicate} />
            )),
          )}
        </div>
      </div>
    </section>
  );
}
