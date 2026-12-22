import { tinaField } from "tinacms/dist/react";
import ArrowLink from "../ui/ArrowLink";
import { mediaUrl } from "../../utils/mediaUrl";
import { useHomeSection, type HomeQueryProps } from "./types";

function TimeBadge({ advisory }: { advisory: any }) {
  if (!advisory.badgeValue) return null;
  return (
    <div className="relative flex h-[136px] w-[136px] shrink-0 items-center justify-center md:h-[168px] md:w-[168px]">
      <div className="absolute inset-0 animate-[spin_14s_linear_infinite] rounded-full border-[3px] border-dashed border-white/70 motion-reduce:animate-none" aria-hidden />
      <div className="flex h-[110px] w-[110px] flex-col items-center justify-center rounded-full bg-white leading-none md:h-[136px] md:w-[136px]">
        <span className="text-[44px] font-bold tracking-[-2px] text-accent md:text-[52px]" data-tina-field={tinaField(advisory, "badgeValue")}>
          {advisory.badgeValue}
        </span>
        <span className="text-body-sm font-semibold text-content" data-tina-field={tinaField(advisory, "badgeUnit")}>
          {advisory.badgeUnit}
        </span>
      </div>
    </div>
  );
}

function Mascot({ advisory }: { advisory: any }) {
  if (!advisory.mascot) return null;
  return (
    <div data-speed="-0.08" suppressHydrationWarning className="-my-10 -mr-6 hidden h-[170px] w-[150px] lg:block">
      <img
        data-float="10"
        suppressHydrationWarning
        src={mediaUrl(advisory.mascot)}
        alt={advisory.mascotAlt || ""}
        loading="lazy"
        className="block h-full w-full object-contain drop-shadow-[0_18px_26px_rgba(22,11,51,0.35)]"
        data-tina-field={tinaField(advisory, "mascot")}
      />
    </div>
  );
}

export default function AdvisoryReact(props: HomeQueryProps) {
  const advisory = useHomeSection(props, "advisory");
  if (!advisory?.title) return <div hidden />;

  return (
    <section className="pb-16 pt-6 md:pb-[88px]">
      <div className="mx-auto max-w-[1408px] px-4 sm:px-6 lg:px-8">
        <div
          data-reveal="scale"
          suppressHydrationWarning
          className="relative flex flex-col items-start gap-8 overflow-hidden rounded-[32px] bg-brand-primary p-8 text-white sm:p-12 md:rounded-[48px] lg:flex-row lg:items-center lg:gap-12 lg:p-16"
        >
          <img src="/images/bg-shapes.svg" alt="" aria-hidden className="pointer-events-none absolute right-0 top-0 hidden h-full w-auto max-w-none opacity-70 sm:block" />
          <div className="relative">
            <TimeBadge advisory={advisory} />
          </div>
          <div className="relative flex min-w-0 flex-1 flex-col gap-3">
            <p className="text-caption-md font-semibold tracking-[1.6px]" data-tina-field={tinaField(advisory, "eyebrow")}>
              {advisory.eyebrow}
            </p>
            <h2 className="text-[30px] font-bold leading-[1.1] tracking-[-1.2px] md:text-[40px]" data-tina-field={tinaField(advisory, "title")}>
              {advisory.title}
            </h2>
            <p className="max-w-[560px] text-[17px] leading-[1.6]" data-tina-field={tinaField(advisory, "description")}>
              {advisory.description}
            </p>
          </div>
          <div className="relative flex shrink-0 items-center gap-2">
            {advisory.cta?.label && (
              <ArrowLink href={advisory.cta.url || "#"} variant="pink" size="lg" data-tina-field={tinaField(advisory, "cta")}>
                {advisory.cta.label}
              </ArrowLink>
            )}
            <Mascot advisory={advisory} />
          </div>
        </div>
      </div>
    </section>
  );
}
