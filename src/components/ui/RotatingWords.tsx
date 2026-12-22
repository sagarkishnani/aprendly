import { useEffect, useState } from "react";

const WORD_INTERVAL_MS = 2500;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function RotatingWords({ words, className = "" }: { words: string[]; className?: string }) {
  const [{ index, animated }, setPosition] = useState({ index: 0, animated: true });

  useEffect(() => {
    if (words.length < 2 || prefersReducedMotion()) return;
    const timer = window.setInterval(() => {
      setPosition((current) => (current.index >= words.length ? { index: 0, animated: false } : { index: current.index + 1, animated: true }));
    }, WORD_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [words.length]);

  function restartWhenLoopEnds() {
    if (index >= words.length) setPosition({ index: 0, animated: false });
  }

  if (!words.length) return null;
  const loop = [...words, words[0]];

  return (
    <span className={`inline-block h-[1.1em] overflow-hidden align-bottom ${className}`}>
      <span className="sr-only">{words.join(", ")}</span>
      <span
        aria-hidden
        className={`flex flex-col ${animated ? "transition-transform duration-500 ease-in-out-sharp" : ""}`}
        style={{ transform: `translateY(-${index * 1.1}em)` }}
        onTransitionEnd={restartWhenLoopEnds}
      >
        {loop.map((word, position) => (
          <span key={position} className="block h-[1.1em] leading-[1.1em]">
            {word}
          </span>
        ))}
      </span>
    </span>
  );
}
