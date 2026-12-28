import { tinaField } from "tinacms/dist/react";

export default function BookingConfirmation({ section, when }: { section: any; when: string }) {
  return (
    <div className="flex flex-col items-center gap-3 py-4 text-center">
      <span className="mb-2 flex h-[88px] w-[88px] animate-pop items-center justify-center rounded-full bg-accent text-white" aria-hidden>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12l5 5L20 7" />
        </svg>
      </span>
      <h1 className="animate-step-in text-[28px] font-bold leading-[1.15] tracking-[-0.03em] [animation-delay:150ms] md:text-[36px]" data-tina-field={tinaField(section, "title")}>
        {section?.title}
      </h1>
      {when && <p className="animate-step-in text-body-md font-semibold text-accent [animation-delay:200ms]">{when}</p>}
      <p className="mb-2 max-w-[480px] animate-step-in text-body-md text-content-muted [animation-delay:250ms]" data-tina-field={tinaField(section, "text")}>
        {section?.text}
      </p>
      <div className="flex animate-step-in flex-wrap justify-center gap-2.5 [animation-delay:350ms]">
        {section?.primaryLabel && (
          <a href={section.primaryUrl || "/"} className="flex h-[52px] items-center rounded-full bg-accent px-6 text-[15px] font-semibold text-white">
            {section.primaryLabel}
          </a>
        )}
        {section?.secondaryLabel && (
          <a href={section.secondaryUrl || "/programas"} className="flex h-[52px] items-center rounded-full border-[1.5px] border-content px-6 text-[15px] font-semibold text-content">
            {section.secondaryLabel}
          </a>
        )}
      </div>
    </div>
  );
}
