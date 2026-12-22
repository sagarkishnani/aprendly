import { useEffect, useRef, useState } from "react";
import { tinaField } from "tinacms/dist/react";
import { mediaUrl } from "../../utils/mediaUrl";

const CANVAS_WIDTH = 1280;
const CANVAS_HEIGHT = 790;
const INITIAL_COLORS = ["bg-[#00574B]", "bg-brand-primary"];
const MUTED_MIC = "M3 3l18 18M9 9v3a3 3 0 0 0 5 2.2M15 9.3V6a3 3 0 0 0-5.9-.7M19 11a7 7 0 0 1-1.2 3.9M5 11a7 7 0 0 0 10.7 6M12 18v3";
const CONTROL_ICONS = [
  "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3",
  "M3 7h12v10H3zM15 10l6-3v10l-6-3",
  "M3 6h18v12H3zM7 12h3M14 12h3",
  "M8 13V5a1.5 1.5 0 0 1 3 0v6M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V5.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-3l-2-4a1.5 1.5 0 0 1 2.5-1.5L8 13",
  "M3 4h18v13H3zM12 14V8M9 11l3-3 3 3",
];

function useFitScale() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const fit = () => setScale(frame.clientWidth / CANVAS_WIDTH);
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return { frameRef, scale };
}

function StrokeIcon({ path, size = 22 }: { path: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}

function SpeakingBadge() {
  return (
    <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center gap-0.5 rounded-full bg-[#1A73E8]">
      <span className="h-1.5 w-0.5 rounded-sm bg-white" />
      <span className="h-2.5 w-0.5 rounded-sm bg-white" />
      <span className="h-1.5 w-0.5 rounded-sm bg-white" />
    </span>
  );
}

function MutedBadge() {
  return (
    <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#202124]/60 text-white">
      <StrokeIcon path={MUTED_MIC} size={13} />
    </span>
  );
}

function ParticipantTile({ participant, index }: { participant: any; index: number }) {
  const isPresenter = index === 0;
  const initialColor = INITIAL_COLORS[index % INITIAL_COLORS.length];
  return (
    <div className={`relative flex min-h-0 items-center justify-center overflow-hidden rounded-xl bg-[#3C4043] ${isPresenter ? "shadow-[0_0_0_3px_#8AB4F8]" : ""}`}>
      {participant.image ? (
        <img src={mediaUrl(participant.image)} alt="" loading="lazy" className="block h-full w-full object-cover object-[50%_30%]" />
      ) : (
        <span className={`flex h-16 w-16 items-center justify-center rounded-full text-[30px] text-white ${initialColor}`}>{(participant.name || "?").charAt(0)}</span>
      )}
      {isPresenter ? <SpeakingBadge /> : <MutedBadge />}
      <span className="absolute bottom-[7px] left-2.5 text-xs font-medium text-white [text-shadow:0_1px_3px_rgba(0,0,0,.6)]">{participant.name}</span>
    </div>
  );
}

function PresentingBar({ presenter }: { presenter: string }) {
  return (
    <div className="mx-4 mt-3 flex h-[52px] shrink-0 items-center gap-5 rounded-[10px] bg-[#2D2E31] px-5 text-sm">
      <StrokeIcon path="M3 4h18v13H3zM12 14V8M9 11l3-3 3 3" size={18} />
      <span>{presenter}</span>
      <span className="h-5 w-px bg-[#5F6368]" />
      <span className="flex items-center gap-2">
        Audio de la presentación <span className="h-4 w-4 rounded-full bg-[#5F6368]" />
      </span>
      <span className="ml-auto font-medium text-[#8AB4F8]">Dejar de presentar</span>
    </div>
  );
}

function ControlBar({ classLabel }: { classLabel: string }) {
  return (
    <div className="relative flex h-[76px] shrink-0 items-center px-6">
      <span className="text-[15px] font-medium">{classLabel}</span>
      <div className="absolute left-1/2 flex -translate-x-1/2 gap-3">
        {CONTROL_ICONS.map((path) => (
          <span key={path} className="flex h-12 w-12 items-center justify-center rounded-full bg-[#3C4043] text-white">
            <StrokeIcon path={path} />
          </span>
        ))}
        <span className="flex h-12 w-16 items-center justify-center rounded-full bg-[#EA4335]">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff">
            <path d="M12 9c-2.3 0-4.5.4-6.6 1.2-.7.3-1.1 1-1.1 1.7v2.3c0 .6.6 1.1 1.2 1l3-.6c.5-.1.9-.6.9-1.1v-1.6a13 13 0 0 1 5.2 0v1.6c0 .5.4 1 .9 1.1l3 .6c.6.1 1.2-.4 1.2-1v-2.3c0-.7-.4-1.4-1.1-1.7C16.5 9.4 14.3 9 12 9z" />
          </svg>
        </span>
      </div>
      <div className="ml-auto flex items-center gap-[22px]">
        <StrokeIcon path="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5M12 8h.01" />
        <StrokeIcon path="M9 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM3 19c.6-3 3-4.5 6-4.5s5.4 1.5 6 4.5M16 5.5a3 3 0 0 1 0 5M18 14.5c1.6.5 2.6 2 3 4.5" />
        <StrokeIcon path="M4 4h16v12H8l-4 4z" />
      </div>
    </div>
  );
}

export default function HeroScreen({ screen }: { screen: any }) {
  const { frameRef, scale } = useFitScale();
  if (!screen?.slide) return null;
  const participants = (screen.participants || []).filter(Boolean).slice(0, 8);

  return (
    <div
      ref={frameRef}
      aria-hidden
      className="absolute left-[29.1%] top-[15.9%] h-[35.6%] w-[38.1%] overflow-hidden rounded-[3px] bg-[#202124] [transform:perspective(1200px)_rotateY(-3deg)_rotate(1.2deg)]"
      data-tina-field={tinaField(screen)}
    >
      <div
        className="absolute left-0 top-0 flex origin-top-left flex-col bg-[#202124] text-left font-[Roboto,Arial,sans-serif] text-[#E8EAED] transition-opacity duration-300"
        style={{ width: CANVAS_WIDTH, height: CANVAS_HEIGHT, transform: `scale(${scale})`, opacity: scale ? 1 : 0 }}
      >
        <PresentingBar presenter={screen.presenter || ""} />
        <div className="flex min-h-0 flex-1 gap-3.5 px-4 py-3.5">
          <div className="flex min-w-0 flex-1 items-center justify-center">
            <img src={mediaUrl(screen.slide)} alt="" className="block aspect-video w-full rounded-lg object-cover" />
          </div>
          <div className="grid h-full w-[340px] grid-cols-2 grid-rows-[repeat(4,minmax(0,1fr))] gap-2">
            {participants.map((participant: any, index: number) => (
              <ParticipantTile key={index} participant={participant} index={index} />
            ))}
          </div>
        </div>
        <ControlBar classLabel={screen.classLabel || ""} />
      </div>
    </div>
  );
}
