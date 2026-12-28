import { useState } from "react";
import { tinaField, useTina } from "tinacms/dist/react";
import BookingConfirmation from "./BookingConfirmation";
import { useCalInline } from "./useCalInline";

interface Props {
  query: string;
  variables: object;
  data: any;
  calLink: string;
}

function formatBookingTime(startTime?: string) {
  if (!startTime) return "";
  const date = new Date(startTime);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("es-PE", { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit", timeZone: "America/Lima" }).format(date);
}

function BookingCalendar({ section, calLink, calendarRef }: { section: any; calLink: string; calendarRef: React.RefObject<HTMLDivElement | null> }) {
  return (
    <>
      <h1 className={`text-[28px] font-bold leading-[1.15] tracking-[-0.03em] md:text-[36px] ${section?.text ? "mb-2" : "mb-6"}`} data-tina-field={tinaField(section, "title")}>
        {section?.title}
      </h1>
      {section?.text && (
        <p className="mb-6 text-body-sm text-content-subtle md:text-[15px]" data-tina-field={tinaField(section, "text")}>
          {section.text}
        </p>
      )}
      <div ref={calendarRef} className="-mx-4 min-h-[520px] overflow-hidden rounded-2xl md:-mx-6" />
      {section?.fallbackLabel && (
        <a href={`https://cal.com/${calLink}`} target="_blank" rel="noopener" className="mt-4 inline-block text-body-sm font-semibold text-accent underline-offset-4 hover:underline" data-tina-field={tinaField(section, "fallbackLabel")}>
          {section.fallbackLabel}
        </a>
      )}
    </>
  );
}

export default function AgendaBookingReact({ query, variables, data, calLink }: Props) {
  const { data: liveData } = useTina({ query, variables, data });
  const page = liveData?.agendaPage;
  const [bookedAt, setBookedAt] = useState<string | null>(null);
  const isBooked = bookedAt !== null;

  const calendarRef = useCalInline(isBooked ? "" : calLink, (startTime) => setBookedAt(formatBookingTime(startTime)));

  if (!page) return <div hidden />;

  return (
    <main className="flex flex-1 justify-center px-4 pb-16 pt-10 md:px-8 md:pt-12">
      <div className="w-full max-w-[760px]">
        <div className="overflow-hidden rounded-[28px] bg-surface p-6 shadow-[0_24px_60px_rgba(116,22,237,.08)] md:rounded-[32px] md:p-11">
          {isBooked ? (
            <div className="animate-step-in">
              <BookingConfirmation section={page.done} when={bookedAt} />
            </div>
          ) : (
            <BookingCalendar section={page.schedule} calLink={calLink} calendarRef={calendarRef} />
          )}
        </div>

        {page.footnote && (
          <p className="mt-5 text-center text-body-sm text-content-muted" data-tina-field={tinaField(page, "footnote")}>
            {page.footnote}
          </p>
        )}
      </div>
    </main>
  );
}
