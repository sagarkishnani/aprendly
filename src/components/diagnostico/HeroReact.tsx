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

type Hero = Record<string, any>;

function HeroTitle({ hero, className }: { hero: Hero; className: string }) {
  return (
    <h1 data-reveal="up" data-delay="80" suppressHydrationWarning className={`mb-[18px] text-[32px] font-bold leading-[1.1] tracking-[-0.03em] [text-wrap:balance] md:text-[44px] ${className}`}>
      <span data-tina-field={tinaField(hero, "titleBefore")}>{hero.titleBefore}</span>{" "}
      <span className="text-brand-yellow" data-tina-field={tinaField(hero, "titleHighlight")}>
        {hero.titleHighlight}
      </span>{" "}
      <span data-tina-field={tinaField(hero, "titleAfter")}>{hero.titleAfter}</span>
    </h1>
  );
}

function HeroText({ hero, className }: { hero: Hero; className: string }) {
  return (
    <p data-reveal="up" data-delay="160" suppressHydrationWarning className={`text-body-md md:text-[17px] ${className}`} data-tina-field={tinaField(hero, "text")}>
      {hero.text}
    </p>
  );
}

function HeroCta({ hero, cal, className = "" }: { hero: Hero; cal: CalTrigger; className?: string }) {
  if (!hero.ctaLabel) return null;
  return (
    <div data-reveal="up" suppressHydrationWarning>
      <ArrowLink href={cal.href} {...cal.attributes} variant="pink" size="lg" className={`text-center ${className}`} data-tina-field={tinaField(hero, "ctaLabel")}>
        {hero.ctaLabel}
      </ArrowLink>
    </div>
  );
}

function BackgroundShapes() {
  return <img src="/images/bg-shapes.svg" alt="" aria-hidden className="pointer-events-none absolute right-0 top-0 hidden h-full w-auto max-w-none opacity-[.35] sm:block" />;
}

function HeroVideoLayout({ hero, cal }: { hero: Hero; cal: CalTrigger }) {
  const [videoOpen, setVideoOpen] = useState(false);
  const backgroundVideoRef = useMutedAutoplay();
  const videoSrc = mediaUrl(hero.video);
  const closeVideo = () => setVideoOpen(false);

  return (
    <>
      <section className="relative overflow-hidden bg-brand-primary pt-10 text-white md:pt-12">
        <BackgroundShapes />
        <div className="container-xl relative flex flex-col items-center text-center">
          <HeroTitle hero={hero} className="max-w-[1100px]" />
          <HeroText hero={hero} className="mb-8 max-w-[640px] md:mb-10" />
        </div>
      </section>

      <section className="relative pb-8">
        <div className="absolute inset-x-0 top-0 h-1/2 bg-brand-primary" aria-hidden />
        <div className="container-lg relative flex max-w-[1000px] flex-col items-center gap-7">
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
          <HeroCta hero={hero} cal={cal} />
        </div>
      </section>

      {videoOpen && <VideoModal src={videoSrc} onClose={closeVideo} />}
    </>
  );
}

function HeroPhotoLayout({ hero, cal }: { hero: Hero; cal: CalTrigger }) {
  const imageSrc = mediaUrl(hero.image);

  return (
    <section className="relative overflow-hidden bg-brand-primary pb-12 pt-10 text-white md:pb-16 md:pt-12 lg:pb-20">
      <BackgroundShapes />
      <div className="container-xl relative grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] lg:gap-16">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <HeroTitle hero={hero} className="max-w-[640px]" />
          <HeroText hero={hero} className="mb-8 max-w-[560px] md:mb-10" />
          <HeroCta hero={hero} cal={cal} />
        </div>
        {imageSrc && (
          <div data-reveal="scale" suppressHydrationWarning className="mx-auto w-full max-w-[400px] lg:max-w-[460px]" data-tina-field={tinaField(hero, "image")}>
            <img
              src={imageSrc}
              alt={hero.imageAlt || ""}
              width={784}
              height={1120}
              loading="eager"
              fetchPriority="high"
              className="block aspect-[4/5] w-full rounded-3xl object-cover object-top shadow-[0_30px_80px_rgba(22,11,51,.35)] md:rounded-[36px]"
            />
          </div>
        )}
      </div>
    </section>
  );
}

export default function HeroReact({ cal, ...props }: Props) {
  const hero = useDiagnosticoSection(props, "hero");
  if (!hero) return <div hidden />;
  if (hero.video) return <HeroVideoLayout hero={hero} cal={cal} />;
  return <HeroPhotoLayout hero={hero} cal={cal} />;
}
