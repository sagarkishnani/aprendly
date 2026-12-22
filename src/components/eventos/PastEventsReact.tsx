import { useEffect, useState } from "react";
import { tinaField } from "tinacms/dist/react";
import { PastEventCard } from "./EventCards";
import { CATEGORY_PARAM, usePageData, type EventSummary, type PageQueryProps } from "./eventData";

const ALL = "all";

type Props = PageQueryProps & { events: EventSummary[] };

function categoryFromUrl(): string {
  return new URLSearchParams(window.location.search).get(CATEGORY_PARAM) || ALL;
}

function syncCategoryToUrl(category: string) {
  const url = new URL(window.location.href);
  if (category === ALL) url.searchParams.delete(CATEGORY_PARAM);
  else url.searchParams.set(CATEGORY_PARAM, category);
  window.history.replaceState(null, "", url);
}

function EmptyState({ past }: { past: any }) {
  return (
    <div className="mb-6 rounded-[28px] bg-brand-primary-lightest px-6 py-12 text-center sm:p-14">
      <p className="mb-2 text-[22px] font-semibold" data-tina-field={tinaField(past, "emptyTitle")}>
        {past?.emptyTitle}
      </p>
      {past?.emptyText && (
        <p className="mb-5 text-[15px] text-content-muted" data-tina-field={tinaField(past, "emptyText")}>
          {past.emptyText}
        </p>
      )}
      {past?.emptyCta?.label && (
        <a
          href={past.emptyCta.url || "/contacto"}
          className="inline-flex h-12 items-center rounded-full bg-brand-primary px-[22px] text-[15px] font-semibold text-white transition-colors hover:bg-brand-primary-dark"
          data-tina-field={tinaField(past, "emptyCta")}
        >
          {past.emptyCta.label}
        </a>
      )}
    </div>
  );
}

export default function PastEventsReact({ events, ...queryProps }: Props) {
  const page = usePageData(queryProps, "eventosPage");
  const [category, setCategory] = useState<string>(ALL);

  useEffect(() => {
    setCategory(categoryFromUrl());
  }, []);

  if (!page) return <div hidden />;
  const { past, eventLabels } = page;

  const categories: string[] = (past?.categories || []).filter(Boolean);
  const visible = events.filter((event) => category === ALL || event.category === category);
  const countWord = visible.length === 1 ? past?.countSingular : past?.countPlural;
  const filters = [
    { value: ALL, label: past?.filterAll, field: tinaField(past, "filterAll") },
    ...categories.map((name, index) => ({ value: name, label: name, field: tinaField(past, `categories.${index}`) })),
  ];

  function pick(value: string) {
    setCategory(value);
    syncCategoryToUrl(value);
  }

  return (
    <section className="pb-16 md:pb-[88px]">
      <div className="container-xl">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-6">
          <h2 className="text-[clamp(1.5rem,1vw+1rem,1.75rem)] font-semibold tracking-[-0.02em]">
            <span data-tina-field={tinaField(past, "title")}>{past?.title}</span>{" "}
            <span className="text-body-md font-medium text-content-subtle" aria-live="polite">
              · {visible.length} {countWord}
            </span>
          </h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label={past?.title || undefined}>
            {filters.map((option) => {
              const active = option.value === category;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => pick(option.value)}
                  data-tina-field={option.field}
                  className={`h-[42px] rounded-full border-[1.5px] px-[18px] text-body-sm font-semibold transition-colors duration-300 hover:border-brand-primary ${
                    active ? "border-brand-primary bg-brand-primary text-white" : "border-line bg-surface text-content"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
        {visible.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((event, index) => (
              <PastEventCard key={event.slug} event={event} labels={eventLabels} delay={(index % 3) * 90} />
            ))}
          </div>
        ) : (
          <EmptyState past={past} />
        )}
      </div>
    </section>
  );
}
