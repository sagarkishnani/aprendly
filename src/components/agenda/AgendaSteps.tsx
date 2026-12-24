import type { ReactNode } from "react";
import { tinaField } from "tinacms/dist/react";

const optionBase = "rounded-[18px] border-[1.5px] text-left transition-all duration-700 ease-out-expo hover:border-accent";

function optionState(selected: boolean) {
  return selected ? "border-accent bg-brand-primary-lightest" : "border-line bg-surface";
}

function StepTitle({ section, children, withText = false }: { section: any; children: ReactNode; withText?: boolean }) {
  return (
    <h1 className={`text-[28px] font-bold leading-[1.15] tracking-[-0.03em] md:text-[36px] ${withText ? "mb-2" : "mb-6"}`} data-tina-field={tinaField(section, "title")}>
      {children}
    </h1>
  );
}

function StepText({ section }: { section: any }) {
  if (!section?.text) return null;
  return (
    <p className="mb-6 text-body-sm text-content-subtle md:text-[15px]" data-tina-field={tinaField(section, "text")}>
      {section.text}
    </p>
  );
}

function RadioDot({ selected }: { selected: boolean }) {
  return (
    <span
      className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border-2 bg-surface transition-colors duration-500 ${selected ? "border-accent" : "border-line-strong"}`}
      aria-hidden
    >
      <span className={`h-2.5 w-2.5 rounded-full bg-accent transition-transform duration-500 ease-out-expo ${selected ? "scale-100" : "scale-0"}`} />
    </span>
  );
}

export function GoalStep({ section, selected, onSelect }: { section: any; selected: number | null; onSelect: (index: number) => void }) {
  const options: string[] = (section?.options || []).filter(Boolean);
  return (
    <>
      <StepTitle section={section}>{section?.title}</StepTitle>
      <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" data-tina-field={tinaField(section, "options")}>
        {options.map((option, index) => {
          const isSelected = selected === index;
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelect(index)}
              className={`${optionBase} ${optionState(isSelected)} flex items-center gap-3.5 px-[22px] py-5 text-body-md font-medium text-content`}
            >
              <RadioDot selected={isSelected} />
              {option}
            </button>
          );
        })}
      </div>
    </>
  );
}

export function LevelStep({ section, selected, onSelect }: { section: any; selected: number | null; onSelect: (index: number) => void }) {
  const options: any[] = (section?.options || []).filter(Boolean);
  return (
    <>
      <StepTitle section={section} withText>{section?.title}</StepTitle>
      <StepText section={section} />
      <div className="flex flex-col gap-3" role="radiogroup" data-tina-field={tinaField(section, "options")}>
        {options.map((option, index) => {
          const isSelected = selected === index;
          return (
            <button
              key={option.code || index}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelect(index)}
              className={`${optionBase} ${optionState(isSelected)} flex items-center gap-4 px-[22px] py-[18px] text-content`}
            >
              <span className={`flex h-10 w-[52px] shrink-0 items-center justify-center rounded-xl text-body-sm font-bold transition-all duration-500 ${isSelected ? "bg-accent text-white" : "bg-brand-primary-lightest text-accent"}`}>
                {option.code}
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-body-md font-semibold">{option.label}</span>
                <span className="text-caption-md text-content-subtle">{option.description}</span>
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

export interface ContactValues {
  name: string;
  email: string;
  phone: string;
}

const inputClass = "rounded-2xl border-[1.5px] border-transparent bg-surface-raised px-5 py-[17px] text-[15px] text-content outline-none transition-all duration-500 placeholder:text-content-subtle focus:border-accent focus:bg-surface";

export function ContactStep({ section, values, onChange }: { section: any; values: ContactValues; onChange: (values: ContactValues) => void }) {
  const update = (field: keyof ContactValues) => (event: React.ChangeEvent<HTMLInputElement>) => onChange({ ...values, [field]: event.target.value });
  return (
    <>
      <StepTitle section={section} withText>{section?.title}</StepTitle>
      <StepText section={section} />
      <div className="flex flex-col gap-3">
        <input className={inputClass} value={values.name} onChange={update("name")} placeholder={section?.namePlaceholder || ""} aria-label={section?.namePlaceholder || "Nombre"} autoComplete="name" />
        <input className={inputClass} type="email" value={values.email} onChange={update("email")} placeholder={section?.emailPlaceholder || ""} aria-label={section?.emailPlaceholder || "Correo"} autoComplete="email" />
        <input className={inputClass} type="tel" value={values.phone} onChange={update("phone")} placeholder={section?.phonePlaceholder || ""} aria-label={section?.phonePlaceholder || "WhatsApp"} autoComplete="tel" />
      </div>
    </>
  );
}

export function ScheduleStep({ section, calendarRef, fallbackHref }: { section: any; calendarRef: React.RefObject<HTMLDivElement | null>; fallbackHref: string }) {
  return (
    <>
      <StepTitle section={section} withText>{section?.title}</StepTitle>
      <StepText section={section} />
      <div ref={calendarRef} className="-mx-4 min-h-[520px] overflow-hidden rounded-2xl md:-mx-6" />
      {section?.fallbackLabel && (
        <a href={fallbackHref} target="_blank" rel="noopener" className="mt-4 inline-block text-body-sm font-semibold text-accent underline-offset-4 hover:underline" data-tina-field={tinaField(section, "fallbackLabel")}>
          {section.fallbackLabel}
        </a>
      )}
    </>
  );
}

export function DoneStep({ section, firstName, when }: { section: any; firstName: string; when: string }) {
  const title = (section?.title || "").replace("{nombre}", firstName).replace(/,\s*!/, "!");
  return (
    <div className="flex flex-col items-center gap-3 py-4 text-center">
      <span className="mb-2 flex h-[88px] w-[88px] animate-pop items-center justify-center rounded-full bg-accent text-white" aria-hidden>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12l5 5L20 7" />
        </svg>
      </span>
      <h1 className="animate-step-in text-[28px] font-bold leading-[1.15] tracking-[-0.03em] [animation-delay:150ms] md:text-[36px]" data-tina-field={tinaField(section, "title")}>
        {title}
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
