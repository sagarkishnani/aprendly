import { useEffect, useState } from "react";
import { tinaField } from "tinacms/dist/react";
import ArrowLink from "../ui/ArrowLink";
import { mediaUrl } from "../../utils/mediaUrl";
import { useHomeSection, type HomeQueryProps } from "./types";

function toEmbedUrl(url: string): string | null {
  const youtube = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube[1]}?autoplay=1&rel=0`;
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`;
  return null;
}

function VideoPlayer({ url, title }: { url: string; title: string }) {
  const embed = toEmbedUrl(url);
  if (embed) return <iframe src={embed} title={title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen className="h-full w-full" />;
  return <video src={mediaUrl(url)} autoPlay controls playsInline className="block h-full w-full object-cover" />;
}

function VideoModal({ url, title, onClose }: { url: string; title: string; onClose: () => void }) {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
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
      <div onClick={(event) => event.stopPropagation()} className="aspect-video w-full max-w-[1120px] animate-zoom-in overflow-hidden rounded-2xl bg-black md:w-[88vw] md:rounded-[28px]">
        <VideoPlayer url={url} title={title} />
      </div>
    </div>
  );
}

function PlayButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Reproducir video"
      className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_0_0_14px_rgba(255,255,255,.16)] transition-[transform,box-shadow] duration-700 ease-out-expo hover:scale-[1.08] hover:shadow-[0_0_0_22px_rgba(255,255,255,.12)] md:h-[104px] md:w-[104px]"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-brand-primary md:h-[34px] md:w-[34px]" aria-hidden>
        <path d="M8 5v14l11-7z" />
      </svg>
    </button>
  );
}

function VideoCover({ block, onPlay }: { block: any; onPlay: () => void }) {
  const hasVideo = Boolean(block.video);
  return (
    <div data-reveal="scale" suppressHydrationWarning className="relative aspect-[16/11] overflow-hidden rounded-[32px] bg-brand-night md:rounded-[40px]">
      <div data-zoomin="" suppressHydrationWarning className="absolute inset-0">
        {block.image && (
          <img
            src={mediaUrl(block.image)}
            alt={block.imageAlt || ""}
            loading="lazy"
            className="block h-full w-full object-cover object-[50%_35%]"
            data-tina-field={tinaField(block, "image")}
          />
        )}
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(116,22,237,.55)_0%,rgba(28,10,74,.35)_60%,rgba(28,10,74,.65)_100%)]" aria-hidden />
      {block.imageBadge && (
        <span className="absolute left-4 top-4 rounded-full bg-white px-3.5 py-2 text-caption-md font-semibold text-content md:left-6 md:top-6" data-tina-field={tinaField(block, "imageBadge")}>
          {block.imageBadge}
        </span>
      )}
      {hasVideo && <PlayButton onClick={onPlay} />}
      {hasVideo && block.videoBadge && (
        <span className="absolute bottom-4 left-4 rounded-full bg-brand-ink/55 px-4 py-[9px] text-body-sm font-medium text-white backdrop-blur-md md:bottom-6 md:left-6" data-tina-field={tinaField(block, "videoBadge")}>
          {block.videoBadge}
        </span>
      )}
    </div>
  );
}

function VideoPoint({ point, index }: { point: any; index: number }) {
  return (
    <li data-reveal="up" suppressHydrationWarning data-delay={180 + index * 60} className="flex items-start gap-3.5 text-body-md leading-[1.55]" data-tina-field={tinaField(point)}>
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-primary text-body-sm font-bold text-white">{index + 1}</span>
      <span>
        <strong className="font-bold">{point.title}</strong> <span className="text-content-muted">{point.text}</span>
      </span>
    </li>
  );
}

export default function VideoIntroReact(props: HomeQueryProps) {
  const block = useHomeSection(props, "video");
  const [playing, setPlaying] = useState(false);
  if (!block) return <div hidden />;
  const points = (block.points || []).filter(Boolean);

  return (
    <section id="video" className="py-16 md:py-[88px]">
      <div className="container-xl grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-[72px]">
        <VideoCover block={block} onPlay={() => setPlaying(true)} />
        <div className="flex flex-col items-start gap-[22px]">
          <h2 data-reveal="up" suppressHydrationWarning data-delay="80" className="text-[32px] font-bold leading-[1.08] tracking-[-0.036em] md:text-[44px]" data-tina-field={tinaField(block, "title")}>
            {block.title}
          </h2>
          <p data-reveal="up" suppressHydrationWarning data-delay="140" className="text-[17px] leading-[1.65] text-content-muted" data-tina-field={tinaField(block, "description")}>
            {block.description}
          </p>
          {points.length > 0 && (
            <ol className="flex flex-col gap-3.5">
              {points.map((point: any, index: number) => (
                <VideoPoint key={index} point={point} index={index} />
              ))}
            </ol>
          )}
          {block.cta?.label && (
            <div data-reveal="up" suppressHydrationWarning data-delay="320" className="mt-1.5">
              <ArrowLink href={block.cta.url || "#"} size="lg" data-tina-field={tinaField(block, "cta")}>
                {block.cta.label}
              </ArrowLink>
            </div>
          )}
        </div>
      </div>
      {playing && block.video && <VideoModal url={block.video} title={block.title || "Video"} onClose={() => setPlaying(false)} />}
    </section>
  );
}
