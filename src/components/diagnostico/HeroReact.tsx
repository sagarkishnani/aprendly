import { useEffect, useRef, useState } from "react";
import { tinaField } from "tinacms/dist/react";
import ArrowLink from "../ui/ArrowLink";
import { mediaUrl } from "../../utils/mediaUrl";
import { useDiagnosticoSection, type CalTrigger, type DiagnosticoQueryProps } from "./types";

type Props = DiagnosticoQueryProps & { cal: CalTrigger };

function PlayIcon() {
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" className="fill-brand-primary" aria-hidden>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function useMutedAutoplay() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // React no serializa `muted` como atributo, y sin él los navegadores bloquean el autoplay.
    video.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.play().catch(() => {});
  }, []);

  return videoRef;
}

function VideoModal({ src, onClose }: { src: string; onClose: () => void }) {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Video de presentación"
      data-lenis-prevent=""
      onClick={onClose}
      className="fixed inset-0 z-[200] flex animate-fade-in items-center justify-center bg-brand-ink/90 p-4 backdrop-blur-md"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar video"
        className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl text-brand-ink md:right-8 md:top-7 md:h-[52px] md:w-[52px]"
      >
        ✕
      </button>
      <div
        onClick={(event) => event.stopPropagation()}
        className="aspect-video w-full max-w-[1120px] animate-zoom-in overflow-hidden rounded-2xl bg-black md:w-[88vw] md:rounded-[28px]"
      >
        <video src={src} autoPlay controls playsInline className="block h-full w-full object-cover" />
      </div>
    </div>
  );
}

export default function HeroReact({ cal, ...props }: Props) {
  const hero = useDiagnosticoSection(props, "hero");
  const [videoOpen, setVideoOpen] = useState(false);
  const backgroundVideoRef = useMutedAutoplay();
  if (!hero) return <div hidden />;

  const videoSrc = mediaUrl(hero.video);
  const closeVideo = () => setVideoOpen(false);

  return (
    <>
      <section className="relative overflow-hidden bg-brand-primary pt-10 text-white md:pt-12">
        <img src="/images/bg-shapes.svg" alt="" aria-hidden className="pointer-events-none absolute right-0 top-0 hidden h-full w-auto max-w-none opacity-[.35] sm:block" />
        <div className="container-xl relative flex flex-col items-center text-center">
          <h1 data-reveal="up" data-delay="80" suppressHydrationWarning className="mb-[18px] max-w-[1100px] text-[32px] font-bold leading-[1.1] tracking-[-0.03em] [text-wrap:balance] md:text-[44px]">
            <span data-tina-field={tinaField(hero, "titleBefore")}>{hero.titleBefore}</span>{" "}
            <span className="text-brand-yellow" data-tina-field={tinaField(hero, "titleHighlight")}>
              {hero.titleHighlight}
            </span>{" "}
            <span data-tina-field={tinaField(hero, "titleAfter")}>{hero.titleAfter}</span>
          </h1>
          <p data-reveal="up" data-delay="160" suppressHydrationWarning className="mb-8 max-w-[640px] text-body-md md:mb-10 md:text-[17px]" data-tina-field={tinaField(hero, "text")}>
            {hero.text}
          </p>
        </div>
      </section>

      <section className="relative pb-8">
        <div className="absolute inset-x-0 top-0 h-1/2 bg-brand-primary" aria-hidden />
        <div className="container-lg relative flex max-w-[1000px] flex-col items-center gap-7">
          {videoSrc && (
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              aria-label="Reproducir video con sonido"
              data-reveal="scale"
              suppressHydrationWarning
              className="group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-3xl bg-brand-night shadow-[0_30px_80px_rgba(22,11,51,.25)] md:rounded-[36px]"
              data-tina-field={tinaField(hero, "video")}
            >
              <div data-zoomin="" suppressHydrationWarning className="absolute inset-0">
                <video
                  ref={backgroundVideoRef}
                  src={videoSrc}
                  poster={mediaUrl(hero.poster)}
                  loop
                  playsInline
                  preload="metadata"
                  className="block h-full w-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(116,22,237,.8)_0%,rgba(28,10,74,.85)_100%)]" aria-hidden />
              <span className="absolute left-1/2 top-1/2 flex h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 animate-play-ping items-center justify-center rounded-full bg-white transition-transform duration-700 ease-out-expo group-hover:scale-110 md:h-[104px] md:w-[104px]">
                <PlayIcon />
              </span>
              {hero.videoBadge && (
                <span className="absolute bottom-4 left-4 rounded-full bg-brand-ink/55 px-4 py-2 text-caption-md font-medium text-white md:bottom-6 md:left-6 md:text-body-sm" data-tina-field={tinaField(hero, "videoBadge")}>
                  {hero.videoBadge}
                </span>
              )}
            </button>
          )}
          {hero.ctaLabel && (
            <div data-reveal="up" suppressHydrationWarning>
              <ArrowLink href={cal.href} {...cal.attributes} variant="pink" size="lg" className="text-center" data-tina-field={tinaField(hero, "ctaLabel")}>
                {hero.ctaLabel}
              </ArrowLink>
            </div>
          )}
        </div>
      </section>

      {videoOpen && <VideoModal src={videoSrc} onClose={closeVideo} />}
    </>
  );
}
