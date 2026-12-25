import { useEffect, useRef, useState } from "react";
import { tinaField } from "tinacms/dist/react";
import { whatsappWithText } from "../../utils/whatsappText";
import { ArrowIcon } from "../ui/ArrowLink";
import Eyebrow from "../ui/Eyebrow";
import { mediaUrl } from "../../utils/mediaUrl";
import { formatSoles, useHomeSection, type HomeCourse, type HomeQueryProps } from "./types";

const CARD_GAP = 20;

function useCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ atStart: true, atEnd: false });

  const updateEdges = () => {
    const track = trackRef.current;
    if (!track) return;
    setEdges({
      atStart: track.scrollLeft <= 1,
      atEnd: track.scrollLeft + track.clientWidth >= track.scrollWidth - 1,
    });
  };

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, []);

  const step = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    track.scrollBy({ left: direction * (card.offsetWidth + CARD_GAP), behavior: "smooth" });
  };

  return { trackRef, edges, updateEdges, step };
}

function NavButton({ label, direction, disabled, onClick }: { label: string; direction: 1 | -1; disabled: boolean; onClick: () => void }) {
  const isNext = direction === 1;
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={`flex h-[52px] w-[52px] items-center justify-center rounded-full transition duration-500 ease-out-expo disabled:cursor-default disabled:opacity-40 ${
        isNext ? "bg-brand-primary text-white enabled:hover:bg-brand-primary-dark" : "border-[1.5px] border-line text-content enabled:hover:border-brand-primary"
      }`}
    >
      <ArrowIcon className={`h-[18px] w-[18px] ${isNext ? "" : "rotate-180"}`} />
    </button>
  );
}

function PriceBlock({ course }: { course: HomeCourse }) {
  if (course.price === null) return <span />;
  const hasDiscount = course.originalPrice !== null && course.originalPrice > course.price;
  return (
    <div>
      {hasDiscount && (
        <p className="text-caption-sm text-content-subtle line-through">
          {formatSoles(course.originalPrice)} {course.priceUnit}
        </p>
      )}
      <p className="text-2xl font-bold leading-[1.1] text-accent">
        {formatSoles(course.price)} <span className="text-caption-sm font-medium text-content-subtle">{course.priceUnit}</span>
      </p>
    </div>
  );
}

function cardLink(course: HomeCourse, section: any, whatsappHref: string) {
  const template: string = section.whatsappMessage || "";
  if (!template || !whatsappHref) return { href: course.href };
  return {
    href: whatsappWithText(whatsappHref, template.replaceAll("{programa}", course.title)),
    target: "_blank",
    rel: "noopener noreferrer",
  };
}

function CourseCard({ course, index, section, whatsappHref }: { course: HomeCourse; index: number; section: any; whatsappHref: string }) {
  const onPromotion = course.price !== null && course.originalPrice !== null && course.originalPrice > course.price;
  return (
    <li
      data-reveal="up"
      suppressHydrationWarning
      data-delay={index * 90}
      className="group relative flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-[28px] border-[1.5px] border-line bg-white sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-60px)/4)]"
    >
      <div className="relative h-[180px] overflow-hidden bg-brand-primary-lightest">
        {course.image && (
          <img
            src={mediaUrl(course.image)}
            alt={course.imageAlt || course.title}
            loading="lazy"
            className="block h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
          />
        )}
        {onPromotion && section.promoLabel && (
          <span className="absolute left-3.5 top-3.5 rounded-full bg-brand-pink px-3 py-1.5 text-[11px] font-bold tracking-[1px] text-white">{section.promoLabel}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 px-[22px] pb-6 pt-[22px]">
        <h3 className="text-[20px] font-bold leading-[1.2] tracking-[-0.4px]">
          <a {...cardLink(course, section, whatsappHref)} className="after:absolute after:inset-0 after:content-['']">
            {course.title}
          </a>
        </h3>
        <p className="text-body-sm leading-[1.55] text-content-muted">{course.excerpt}</p>
        <div className="flex flex-col gap-1.5 rounded-lg bg-surface-tint px-3.5 py-3 text-caption-md">
          {course.requirement && (
            <p>
              <span className="text-content-subtle">{section.requirementLabel}</span> <span className="font-semibold">{course.requirement}</span>
            </p>
          )}
          {course.duration && (
            <p>
              <span className="text-content-subtle">{section.durationLabel}</span> <span className="font-semibold">{course.duration}</span>
            </p>
          )}
          {(section.scheduleLabel || course.format) && (
            <p className="font-semibold text-accent" data-tina-field={section.scheduleLabel ? tinaField(section, "scheduleLabel") : undefined}>
              {section.scheduleLabel || course.format}
            </p>
          )}
        </div>
        <div className="mt-auto flex items-end justify-between gap-2.5 pt-1.5">
          <PriceBlock course={course} />
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-ink text-white transition-colors duration-700 group-hover:bg-brand-primary"
            aria-hidden
          >
            <ArrowIcon className="h-[18px] w-[18px] -rotate-45 transition-transform duration-700 ease-out-expo group-hover:rotate-0" />
          </span>
        </div>
        {section.note && <p className="text-caption-sm leading-[1.5] text-content-subtle">{section.note}</p>}
      </div>
    </li>
  );
}

export default function CoursesReact({ courses, whatsappHref, ...props }: HomeQueryProps & { courses: HomeCourse[]; whatsappHref: string }) {
  const section = useHomeSection(props, "courses");
  const { trackRef, edges, updateEdges, step } = useCarousel();
  if (!section || courses.length === 0) return <div hidden />;

  return (
    <section id="cursos" className="scroll-mt-[84px] pb-16 md:pb-[88px]">
      <div className="container-xl">
        <div className="mb-10 flex flex-col gap-6 lg:mb-11 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div>
            <Eyebrow tilted className="mb-6" data-reveal="up" suppressHydrationWarning data-tina-field={tinaField(section, "eyebrow")}>
              {section.eyebrow}
            </Eyebrow>
            <h2 data-reveal="up" suppressHydrationWarning data-delay="80" className="mb-4 text-[32px] font-bold leading-[1.08] tracking-[-0.036em] md:text-[44px]" data-tina-field={tinaField(section, "title")}>
              {section.title}
            </h2>
            <p data-reveal="up" suppressHydrationWarning data-delay="140" className="max-w-[640px] text-body-md leading-[1.65] text-content-muted" data-tina-field={tinaField(section, "description")}>
              {section.description}
            </p>
          </div>
          <div data-reveal="up" suppressHydrationWarning data-delay="160" className="flex shrink-0 gap-2.5">
            <NavButton label={section.previousLabel || ""} direction={-1} disabled={edges.atStart} onClick={() => step(-1)} />
            <NavButton label={section.nextLabel || ""} direction={1} disabled={edges.atEnd} onClick={() => step(1)} />
          </div>
        </div>
        <ul
          ref={trackRef}
          onScroll={updateEdges}
          className="-m-4 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto scroll-smooth p-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {courses.map((course, index) => (
            <CourseCard key={course.slug} course={course} index={index} section={section} whatsappHref={whatsappHref} />
          ))}
        </ul>
      </div>
    </section>
  );
}
