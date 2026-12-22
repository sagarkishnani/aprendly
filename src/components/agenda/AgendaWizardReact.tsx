import { useState } from "react";
import { tinaField, useTina } from "tinacms/dist/react";
import { ContactStep, DoneStep, GoalStep, LevelStep, ScheduleStep, type ContactValues } from "./AgendaSteps";
import { useCalInline } from "./useCalInline";

interface Props {
  query: string;
  variables: object;
  data: any;
  calLink: string;
}

const TOTAL_STEPS = 4;
const DONE_STEP = 5;

function isContactValid({ name, email, phone }: ContactValues) {
  return name.trim().length > 1 && /\S+@\S+\.\S+/.test(email) && phone.replace(/\D/g, "").length >= 6;
}

function formatBookingTime(startTime?: string) {
  if (!startTime) return "";
  const date = new Date(startTime);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("es-PE", { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit", timeZone: "America/Lima" }).format(date);
}

function Progress({ page, step }: { page: any; step: number }) {
  const percent = `${step * 25}%`;
  const label = (page.stepLabel || "Paso {n} de {total}").replace("{n}", String(step)).replace("{total}", String(TOTAL_STEPS));
  return (
    <>
      <div className="mb-3 flex justify-between text-body-sm font-semibold text-content-muted">
        <span data-tina-field={tinaField(page, "stepLabel")}>{label}</span>
        <span>{percent}</span>
      </div>
      <div className="mb-7 h-2 overflow-hidden rounded-full bg-brand-primary-light/40" role="progressbar" aria-valuemin={0} aria-valuemax={TOTAL_STEPS} aria-valuenow={step}>
        <div className="h-full rounded-full bg-accent transition-[width] duration-700 ease-out-expo" style={{ width: percent }} />
      </div>
    </>
  );
}

function BackIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="rotate-180" aria-hidden>
      <path d="M4 12H20M13 19L20 12L13 5" />
    </svg>
  );
}

export default function AgendaWizardReact({ query, variables, data, calLink }: Props) {
  const { data: liveData } = useTina({ query, variables, data });
  const page = liveData?.agendaPage;

  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [goal, setGoal] = useState<number | null>(null);
  const [level, setLevel] = useState<number | null>(null);
  const [contact, setContact] = useState<ContactValues>({ name: "", email: "", phone: "" });
  const [bookedAt, setBookedAt] = useState("");

  const goalLabel = goal !== null ? page?.goal?.options?.[goal] || "" : "";
  const levelOption = level !== null ? page?.level?.options?.[level] : null;
  const levelLabel = levelOption ? `${levelOption.code} · ${levelOption.label}` : "";
  const notes = [`Meta: ${goalLabel}`, `Nivel: ${levelLabel}`, `WhatsApp: ${contact.phone.trim()}`].join("\n");

  const calendarRef = useCalInline(
    step === 4 ? calLink : "",
    { name: contact.name.trim(), email: contact.email.trim(), notes },
    (startTime) => {
      setBookedAt(formatBookingTime(startTime));
      setDirection(1);
      setStep(DONE_STEP);
    },
  );

  if (!page) return <div hidden />;

  const canContinue = step === 1 ? goal !== null : step === 2 ? level !== null : step === 3 ? isContactValid(contact) : false;
  const goTo = (target: number, dir: 1 | -1) => {
    setDirection(dir);
    setStep(target);
  };
  const inFlow = step < DONE_STEP;
  const firstName = contact.name.trim().split(/\s+/)[0] || "";
  const fallbackHref = `https://cal.com/${calLink}?${new URLSearchParams({ name: contact.name.trim(), email: contact.email.trim(), notes })}`;

  return (
    <main className="flex flex-1 justify-center px-4 pb-16 pt-10 md:px-8 md:pt-12">
      <div className="w-full max-w-[760px]">
        {inFlow && <Progress page={page} step={step} />}

        <div className="overflow-hidden rounded-[28px] bg-surface p-6 shadow-[0_24px_60px_rgba(116,22,237,.08)] md:rounded-[32px] md:p-11">
          <div key={step} className={direction > 0 ? "animate-step-in" : "animate-step-back"}>
            {step === 1 && <GoalStep section={page.goal} selected={goal} onSelect={setGoal} />}
            {step === 2 && <LevelStep section={page.level} selected={level} onSelect={setLevel} />}
            {step === 3 && <ContactStep section={page.contact} values={contact} onChange={setContact} />}
            {step === 4 && <ScheduleStep section={page.schedule} calendarRef={calendarRef} fallbackHref={fallbackHref} />}
            {step === DONE_STEP && <DoneStep section={page.done} firstName={firstName} when={bookedAt} />}
          </div>

          {inFlow && (
            <div className="mt-9 flex items-center justify-between">
              <button
                type="button"
                onClick={() => goTo(step - 1, -1)}
                className={`flex items-center gap-2 text-[15px] font-semibold text-content-subtle transition-colors duration-500 hover:text-accent ${step > 1 ? "" : "invisible"}`}
                data-tina-field={tinaField(page.buttons, "back")}
              >
                <BackIcon />
                {page.buttons?.back}
              </button>
              {step < TOTAL_STEPS && (
                <button
                  type="button"
                  onClick={() => canContinue && goTo(step + 1, 1)}
                  aria-disabled={!canContinue}
                  className={`h-14 rounded-full px-8 text-body-md font-semibold text-white transition-[background-color,transform] duration-700 ease-out-expo ${canContinue ? "bg-brand-pink hover:scale-[1.03]" : "cursor-not-allowed bg-brand-pink/40"}`}
                  data-tina-field={tinaField(page.buttons, "next")}
                >
                  {page.buttons?.next}
                </button>
              )}
            </div>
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
