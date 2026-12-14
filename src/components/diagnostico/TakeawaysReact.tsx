import { tinaField } from "tinacms/dist/react";
import ArrowLink from "../ui/ArrowLink";
import { mediaUrl } from "../../utils/mediaUrl";
import { useDiagnosticoSection, type CalTrigger, type DiagnosticoQueryProps } from "./types";

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

export default function TakeawaysReact({ cal, ...props }: DiagnosticoQueryProps & { cal: CalTrigger }) {
  const takeaways = useDiagnosticoSection(props, "takeaways");
  const items: string[] = (takeaways?.items || []).filter(Boolean);
  if (!takeaways) return <div hidden />;

  return (
    <section className="pb-16 md:pb-20">
      <div className="container-xl">
        <div className="grid items-center gap-8 rounded-[32px] bg-brand-night p-5 text-white sm:p-8 md:grid-cols-2 md:gap-14 md:rounded-[48px] md:p-14">
          {takeaways.image && (
            <div data-reveal="scale" suppressHydrationWarning className="aspect-square overflow-hidden rounded-3xl md:rounded-[32px]">
              <div data-zoomin="" suppressHydrationWarning className="h-full w-full">
                <img
                  src={mediaUrl(takeaways.image)}
                  alt={takeaways.imageAlt || ""}
                  loading="lazy"
                  className="block h-full w-full object-cover"
                  data-tina-field={tinaField(takeaways, "image")}
                />
              </div>
            </div>
          )}
          <div className="flex flex-col items-start gap-[22px] px-1 pb-3 sm:px-0 sm:pb-0">
            <h2 data-reveal="up" suppressHydrationWarning className="text-heading-md" data-tina-field={tinaField(takeaways, "title")}>
              {takeaways.title}
            </h2>
            <ul className="flex flex-col gap-3.5">
              {items.map((item, index) => (
                <li
                  key={index}
                  data-reveal="up"
                  data-delay={100 + index * 70}
                  suppressHydrationWarning
                  className="flex items-center gap-3.5 text-body-md"
                  data-tina-field={tinaField(takeaways, "items", index)}
                >
                  <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-brand-pink text-white">
                    <CheckIcon />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            {takeaways.ctaLabel && (
              <div data-reveal="up" data-delay="300" suppressHydrationWarning className="mt-1.5">
                <ArrowLink href={cal.href} {...cal.attributes} variant="white" size="lg" data-tina-field={tinaField(takeaways, "ctaLabel")}>
                  {takeaways.ctaLabel}
                </ArrowLink>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
