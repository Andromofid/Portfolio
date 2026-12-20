import React, { useEffect, useRef, useState } from "react";

const empty = [];

export default function Typewriter({
  lines = empty,
  speed = 60,
  pause = 700,
  onComplete,
  onProgress,
}) {
  const [position, setPosition] = useState({ line: 0, count: 0 });
  const { line, count } = position;
  const callbacks = useRef({});
  const finished = useRef(false);
  const length = lines[line]?.length ?? 0;
  const total = lines.reduce((sum, text) => sum + text.length, 0);
  const typed = lines
    .slice(0, line)
    .reduce((sum, text) => sum + text.length, count);

  useEffect(() => {
    callbacks.current = { onComplete, onProgress };
  }, [onComplete, onProgress]);

  useEffect(() => {
    callbacks.current.onProgress?.(total ? typed / total : 1);
  }, [typed, total]);

  useEffect(() => {
    const nextLine = count >= length;
    if (nextLine && line >= lines.length - 1) {
      if (!finished.current) {
        finished.current = true;
        callbacks.current.onComplete?.();
      }
      return;
    }

    const timer = window.setTimeout(
      () => {
        setPosition(
          nextLine ? { line: line + 1, count: 0 } : { line, count: count + 1 },
        );
      },
      nextLine ? pause : speed,
    );
    return () => window.clearTimeout(timer);
  }, [line, count, length, lines.length, speed, pause]);

  return (
    <div className="text-center">
      <span className="sr-only">{lines.join(" — ")}</span>
      <div aria-hidden="true">
        {lines.map((text, index) => {
          const visible =
            index < line ? text.length : index === line ? count : 0;
          return (
            <div
              key={index}
              className={
                index === 0
                  ? "font-sans text-[clamp(1.75rem,8.6vw,7.5rem)] font-bold leading-[1.08] tracking-[-0.07em] text-content"
                  : "mt-4 font-mono text-[clamp(0.75rem,3.45vw,1.375rem)] leading-relaxed tracking-[0.025em] text-[#bbb] sm:mt-6"
              }
            >
              {text.slice(0, visible)}
              {index === line && visible < text.length && (
                <span className="relative">
                  <span className="absolute left-[0.04em] top-[0.1em] h-[0.95em] w-[0.055em] min-w-[2px] bg-primary motion-safe:animate-pulse" />
                </span>
              )}
              {/* Reserve the remaining text so the line stays still while typing. */}
              <span className="invisible">{text.slice(visible)}</span>
              {index === 0 && (
                <span
                  className={
                    visible === text.length ? "text-primary" : "invisible"
                  }
                >
                  .
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
