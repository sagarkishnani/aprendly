import { tinaField } from "tinacms/dist/react";
import Eyebrow from "../ui/Eyebrow";
import { useHomeSection, type HomeQueryProps } from "./types";

interface LevelTone {
  background: string;
  code: string;
  text: string;
}

const LEVEL_TONES: LevelTone[] = [
  { background: "bg-[#4B3F78]", code: "text-[#D9C8FF]", text: "text-[#E4DCF7]" },
  { background: "bg-[#54398C]", code: "text-[#D9C8FF]", text: "text-[#E4DCF7]" },
  { background: "bg-[#5A33A6]", code: "text-[#D9C8FF]", text: "text-[#E4DCF7]" },
  { background: "bg-[#6430C4]", code: "text-[#D9C8FF]", text: "text-[#E4DCF7]" },
  { background: "bg-brand-primary", code: "text-[#D9C8FF]", text: "text-[#E4DCF7]" },
  { background: "bg-brand-pink", code: "text-white", text: "text-white" },
];

const BAR_BASE_HEIGHT = 300;
const BAR_STEP = 52;

function toneFor(index: number, total: number): LevelTone {
  if (index === total - 1) return LEVEL_TONES[LEVEL_TONES.length - 1];
  return LEVEL_TONES[Math.min(index, LEVEL_TONES.length - 2)];
}

function stepNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}

function TimelineStep({ step, index, stepLabel }: { step: any; index: number; stepLabel: string }) {
  const isLeft = index % 2 === 0;
  return (
    <li
      suppressHydrationWarning
      data-tl-step=""
      className="grid grid-cols-[32px_minmax(0,1fr)] items-start gap-x-5 py-8 transition-[opacity,transform] duration-[600ms] ease-out-expo md:min-h-[260px] md:grid-cols-[minmax(0,1fr)_96px_minmax(0,1fr)] md:items-center md:gap-x-0 md:py-0"
    >
      <div className="col-start-1 row-start-1 flex justify-center pt-1 md:col-start-2 md:pt-0">
        <span
          suppressHydrationWarning
          data-tl-dot=""
          className="relative z-10 box-content h-[22px] w-[22px] rounded-full border-[5px] border-brand-night bg-brand-dusk transition-all duration-700 ease-out-expo"
        />
      </div>
      <div className={`col-start-2 row-start-1 ${isLeft ? "md:col-start-1 md:text-right" : "md:col-start-3"}`} data-tina-field={tinaField(step)}>
        <p className="mb-2.5 text-body-sm font-semibold tracking-[2px] text-brand-pink">
          {stepLabel} {stepNumber(index)}
        </p>
        <h3 className="mb-3 text-[26px] font-bold leading-[1.15] tracking-[-0.8px] md:text-[32px]">{step.title}</h3>
        <p className={`max-w-[400px] text-[17px] leading-[1.6] text-brand-primary-light ${isLeft ? "md:ml-auto" : ""}`}>{step.text}</p>
      </div>
    </li>
  );
}

function Timeline({ steps, stepLabel }: { steps: any[]; stepLabel: string }) {
  return (
    <div data-timeline="" className="relative mx-auto mb-16 max-w-[1080px] md:mb-24">
      <div className="absolute bottom-0 left-4 top-0 -ml-px w-0.5 rounded-sm bg-brand-dusk md:left-1/2" aria-hidden />
      <div suppressHydrationWarning data-tl-fill="" className="absolute left-4 top-0 -ml-px h-0 w-0.5 rounded-sm bg-brand-pink md:left-1/2" aria-hidden />
      <ol className="relative">
        {steps.map((step, index) => (
          <TimelineStep key={index} step={step} index={index} stepLabel={stepLabel} />
        ))}
      </ol>
    </div>
  );
}

function LevelBars({ levels }: { levels: any[] }) {
  return (
    <div data-liquid="" className="hidden h-[620px] grid-cols-6 items-end gap-3.5 pb-16 lg:grid">
      {levels.map((level, index) => {
        const tone = toneFor(index, levels.length);
        const height = BAR_BASE_HEIGHT + BAR_STEP * index;
        return (
          <div
            key={index}
            data-bar="" suppressHydrationWarning
            data-h={height}
            className={`relative overflow-hidden rounded-[28px] will-change-[height] ${tone.background}`}
            style={{ height: `${height}px` }}
          >
            <div className={`absolute right-5 top-[22px] text-[52px] font-bold leading-none tracking-[-2px] ${tone.code}`} data-tina-field={tinaField(level, "code")}>{level.code}</div>
            <div data-bar-body="" suppressHydrationWarning className="absolute inset-x-3 bottom-9 px-2.5">
              <div className="mb-1.5 text-[19px] font-bold" data-tina-field={tinaField(level, "name")}>{level.name}</div>
              <div className={`text-caption-md ${tone.text}`} data-tina-field={tinaField(level, "description")}>{level.description}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function LevelList({ levels }: { levels: any[] }) {
  return (
    <ol className="grid gap-3 pb-10 sm:grid-cols-2 lg:hidden">
      {levels.map((level, index) => {
        const tone = toneFor(index, levels.length);
        return (
          <li key={index} data-reveal="up" suppressHydrationWarning data-delay={(index % 2) * 80} className={`relative overflow-hidden rounded-2xl p-5 pr-24 ${tone.background}`}>
            <span className={`absolute right-5 top-4 text-[40px] font-bold leading-none tracking-[-2px] ${tone.code}`} data-tina-field={tinaField(level, "code")}>
              {level.code}
            </span>
            <div className="mb-1 text-subtitle-md font-bold" data-tina-field={tinaField(level, "name")}>{level.name}</div>
            <p className={`text-caption-md ${tone.text}`} data-tina-field={tinaField(level, "description")}>{level.description}</p>
          </li>
        );
      })}
    </ol>
  );
}

export default function LearningRouteReact(props: HomeQueryProps) {
  const route = useHomeSection(props, "route");
  if (!route) return <div hidden />;
  const steps = (route.steps || []).filter(Boolean);
  const levels = (route.levels || []).filter(Boolean);

  return (
    <section id="ruta" className="scroll-mt-[84px]">
      <div className="mx-auto max-w-[1408px] px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[32px] bg-brand-night px-5 pt-16 text-white sm:px-10 md:rounded-[56px] lg:px-16 lg:pt-[88px]">
          <div className="mb-12 flex flex-col items-center text-center lg:mb-[72px]">
            {route.eyebrow && (
              <Eyebrow variant="pink" tilted className="mb-6" data-reveal="up" suppressHydrationWarning data-tina-field={tinaField(route, "eyebrow")}>
                {route.eyebrow}
              </Eyebrow>
            )}
            <h2 data-reveal="up" suppressHydrationWarning data-delay="80" className="max-w-[760px] text-[32px] font-bold leading-[1.08] tracking-[-0.036em] md:text-[44px]" data-tina-field={tinaField(route, "title")}>
              {route.title}
            </h2>
            {route.description && (
              <p data-reveal="up" suppressHydrationWarning data-delay="140" className="mt-5 max-w-[600px] text-[17px] leading-[1.65] text-brand-primary-light" data-tina-field={tinaField(route, "description")}>
                {route.description}
              </p>
            )}
          </div>

          {steps.length > 0 && <Timeline steps={steps} stepLabel={route.stepLabel || ""} />}

          <LevelBars levels={levels} />
          <LevelList levels={levels} />
        </div>
      </div>
    </section>
  );
}
