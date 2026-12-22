import { tinaField } from "tinacms/dist/react";
import ArrowLink, { ArrowIcon } from "../ui/ArrowLink";
import Eyebrow from "../ui/Eyebrow";
import { mediaUrl } from "../../utils/mediaUrl";
import { formatSoles, useHomeSection, type HomeEvent, type HomeQueryProps } from "./types";

function eventHref(event: HomeEvent) {
  return `/eventos/${event.slug}`;
}

function Fact({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div>
      <dt className="text-caption-sm text-content-subtle">{label}</dt>
      <dd className="font-semibold">{value}</dd>
    </div>
  );
}

const LIMA_TIME_ZONE = "America/Lima";

function dateParts(isoDate: string) {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return null;
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("es-PE", { timeZone: LIMA_TIME_ZONE, ...options }).format(date).replace(".", "").toUpperCase();
  return { weekday: part({ weekday: "short" }), day: part({ day: "numeric" }), month: part({ month: "long" }) };
}

function DateBadge({ isoDate }: { isoDate: string }) {
  const parts = dateParts(isoDate);
  if (!parts) return null;
  return (
    <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
      <div data-float="8" suppressHydrationWarning className="rounded-[22px] bg-white px-[18px] py-3 text-center text-content shadow-[0_18px_40px_rgba(22,11,51,.3)]">
        <div className="text-caption-sm font-bold tracking-[1.4px] text-brand-pink-dark">{parts.weekday}</div>
        <div className="text-[44px] font-bold leading-none tracking-[-1.5px]">{parts.day}</div>
        <div className="text-caption-sm font-bold tracking-[1.4px]">{parts.month}</div>
      </div>
    </div>
  );
}

function NextEventCard({ event, section }: { event: HomeEvent; section: any }) {
  const price = event.price ? `${formatSoles(event.price)} ${event.priceNote}`.trim() : "";
  return (
    <article data-reveal="up" suppressHydrationWarning className="relative mb-12 grid overflow-hidden rounded-[28px] bg-white text-content md:rounded-[36px] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div className="relative h-[260px] overflow-hidden sm:h-[340px] lg:h-full lg:min-h-[440px]">
        <div data-zoomin="" suppressHydrationWarning className="absolute inset-0">
          <img src={mediaUrl(event.image)} alt="" loading="lazy" className="block h-full w-full object-cover object-[60%_50%]" />
        </div>
        {(event.coverKicker || event.coverTitle) && (
          <>
            <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(28,10,74,.85)_0%,rgba(28,10,74,.1)_55%,rgba(28,10,74,.35)_100%)]" aria-hidden />
            <div className="absolute inset-x-6 bottom-6 text-white sm:inset-x-7 sm:bottom-[26px]">
              {event.coverKicker && <p className="mb-1.5 text-body-sm font-semibold uppercase tracking-[1.6px] text-brand-yellow">{event.coverKicker}</p>}
              {event.coverTitle && <p className="text-[26px] font-bold leading-[1.05] tracking-[-1px] sm:text-[34px]">{event.coverTitle}</p>}
            </div>
          </>
        )}
        <DateBadge isoDate={event.startDate} />
        <span className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-brand-pink px-3.5 py-2 text-caption-sm font-bold tracking-[1px] text-white" data-tina-field={tinaField(section, "nextBadge")}>
          <span className="h-2 w-2 animate-live-pulse rounded-full bg-white" aria-hidden />
          {section.nextBadge}
        </span>
      </div>
      <div className="flex flex-col p-6 sm:p-10 lg:px-11 lg:pb-10 lg:pt-11">
        <p className="mb-3 text-caption-md font-semibold uppercase tracking-[1.4px] text-accent">
          {[event.kicker, event.mode].filter(Boolean).join(" · ")}
        </p>
        <h3 className="mb-3.5 text-heading-sm lg:text-[36px] lg:leading-[1.1]">{event.title}</h3>
        {event.featuredNote && <span className="mb-4 self-start rounded-full bg-brand-primary-lightest px-3.5 py-2 text-body-sm font-semibold">{event.featuredNote}</span>}
        <p className="mb-6 text-[15px] leading-[1.65] text-content-muted">{event.excerpt}</p>
        <dl className="mb-7 grid grid-cols-2 gap-x-5 gap-y-4 text-body-sm">
          <Fact label={section.datesLabel} value={event.dateLabel} />
          <Fact label={section.timeLabel} value={event.time} />
          <Fact label={section.levelsLabel} value={event.levels} />
          <Fact label={section.priceLabel} value={price} />
        </dl>
        <ArrowLink
          href={eventHref(event)}
          variant="pink"
          size="lg"
          className="mt-auto self-start after:absolute after:inset-0 after:content-['']"
          data-tina-field={tinaField(section, "nextCtaLabel")}
        >
          {section.nextCtaLabel}
        </ArrowLink>
      </div>
    </article>
  );
}

function eventStats(event: HomeEvent, section: any): string[] {
  if (event.stats.length > 0) return event.stats;
  const stats: string[] = [];
  if (event.attendees) stats.push(`${event.attendees} ${section.attendeesLabel || ""}`.trim());
  if (event.nps) stats.push(`+${event.nps} ${section.npsLabel || ""}`.trim());
  return stats;
}

function PastEventCard({ event, index, section }: { event: HomeEvent; index: number; section: any }) {
  return (
    <a
      href={eventHref(event)}
      data-reveal="up" suppressHydrationWarning
      data-delay={(index % 3) * 100}
      className="group relative block h-[320px] overflow-hidden rounded-[28px] bg-brand-night text-white sm:h-[360px]"
    >
      <img
        src={mediaUrl(event.image)}
        alt=""
        loading="lazy"
        className="absolute inset-0 block h-full w-full object-cover transition-transform duration-[800ms] ease-out-expo group-hover:scale-[1.08] group-focus-visible:scale-[1.08]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-night/85 to-transparent to-55%" aria-hidden />
      <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-caption-sm font-semibold uppercase text-content">{event.kicker}</span>
      <div className="absolute inset-x-[22px] bottom-5">
        <p className="mb-1 text-caption-md">{event.dateLabel}</p>
        <h3 className="text-[21px] font-semibold leading-tight">{event.title}</h3>
      </div>
      <div
        className="absolute inset-0 flex translate-y-6 flex-col bg-brand-night p-[26px] opacity-0 transition duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
        aria-hidden
      >
        <p className="mb-2 text-caption-sm font-semibold uppercase tracking-[1px] text-brand-lilac">{[event.kicker, event.dateLabel].filter(Boolean).join(" · ")}</p>
        <p className="mb-3 text-[21px] font-semibold leading-tight">{event.title}</p>
        <p className="mb-auto line-clamp-4 text-body-sm">{event.excerpt}</p>
        <ul className="mb-4 flex flex-wrap gap-2">
          {eventStats(event, section).map((stat) => (
            <li key={stat} className="rounded-full bg-white/[0.12] px-3 py-[7px] text-caption-md font-semibold">
              {stat}
            </li>
          ))}
        </ul>
        <span className="flex items-center gap-2 text-body-sm font-semibold">
          {section.pastLinkLabel}
          <ArrowIcon className="h-[18px] w-[18px] text-brand-pink" />
        </span>
      </div>
    </a>
  );
}

interface EventsProps extends HomeQueryProps {
  nextEvent: HomeEvent | null;
  pastEvents: HomeEvent[];
}

export default function EventsReact({ nextEvent, pastEvents, ...props }: EventsProps) {
  const section = useHomeSection(props, "events");
  if (!section) return <div hidden />;

  return (
    <section id="eventos" className="scroll-mt-[84px] pb-16 md:pb-[88px]">
      <div className="mx-auto max-w-[1408px] px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] bg-brand-primary px-5 py-16 text-white sm:px-10 md:rounded-[56px] lg:px-16 lg:py-[88px]">
          <div className="mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div>
              <Eyebrow variant="pink" tilted className="mb-6" data-reveal="up" suppressHydrationWarning data-tina-field={tinaField(section, "eyebrow")}>
                {section.eyebrow}
              </Eyebrow>
              <h2 data-reveal="up" suppressHydrationWarning data-delay="80" className="max-w-[620px] text-[32px] font-bold leading-[1.08] tracking-[-0.036em] md:text-[44px]" data-tina-field={tinaField(section, "title")}>
                {section.title}
              </h2>
            </div>
            <p data-reveal="up" suppressHydrationWarning data-delay="160" className="max-w-[420px] text-[17px] leading-[1.65]" data-tina-field={tinaField(section, "description")}>
              {section.description}
            </p>
          </div>

          {nextEvent && <NextEventCard event={nextEvent} section={section} />}

          {pastEvents.length > 0 && section.pastTitle && (
            <h3 data-reveal="up" suppressHydrationWarning className="mb-6 text-[24px] font-bold leading-[1.2] tracking-[-0.6px] md:text-[28px]" data-tina-field={tinaField(section, "pastTitle")}>
              {section.pastTitle}
            </h3>
          )}

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pastEvents.map((event, index) => (
              <PastEventCard key={event.slug} event={event} index={index} section={section} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
