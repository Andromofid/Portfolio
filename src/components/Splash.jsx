import React, { useEffect, useRef, useState } from "react";
import Typewriter from "./Typewriter.jsx";

const lines = ["Youssef El Mofid", "Développeur Web Full-Stack"];

export default function Splash({ onDone }) {
  const dialog = useRef(null);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState("typing");

  useEffect(() => {
    const node = dialog.current;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    node.showModal();
    return () => {
      node.close();
      root.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    if (phase === "typing") return;
    const timer = window.setTimeout(
      () => {
        if (phase === "hold") setPhase("exit");
        else onDone?.();
      },
      phase === "hold" ? 540 : 400,
    );
    return () => window.clearTimeout(timer);
  }, [phase, onDone]);

  function skip() {
    setPhase("exit");
  }

  return (
    <dialog
      ref={dialog}
      lang="fr"
      aria-label="Introduction du portfolio"
      onCancel={(event) => {
        event.preventDefault();
        skip();
      }}
      className={`fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-auto border-0 bg-background p-0 font-sans text-content transition-opacity duration-[400ms] backdrop:bg-transparent motion-reduce:transition-none ${phase === "exit" ? "opacity-0" : "opacity-100"}`}
    >
      <div
        className="mx-auto grid min-h-full max-w-wide grid-rows-[auto_1fr_auto] px-5 sm:px-8 lg:px-[4.58%] 2xl:px-[66px]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 85% 120%, #622007, transparent 46%)",
        }}
      >
        <div className="flex h-[72px] items-center justify-between md:h-[93px]">
          <span
            aria-hidden="true"
            className="font-[Arial,sans-serif] text-[34px] font-bold italic leading-none tracking-[-5px] md:text-[39px]"
          >
            YM
          </span>
          <button
            type="button"
            onClick={skip}
            className="flex min-h-11 items-center gap-2 text-sm text-[#ccc] transition-colors hover:text-primary focus-visible:outline-primary sm:text-base"
          >
            Passer l’intro
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M3 12h18m-7-7 7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="grid place-items-center py-8">
          <Typewriter
            lines={lines}
            speed={40}
            pause={240}
            onProgress={setProgress}
            onComplete={() =>
              setPhase((current) => (current === "typing" ? "hold" : current))
            }
          />
        </div>

        <div aria-hidden="true" className="pb-8 md:pb-12">
          <div className="mb-4 flex justify-between font-mono text-xs tracking-[0.06em] text-primary md:text-base">
            <span>00 / PORTFOLIO</span>
            <span>{Math.round(progress * 100)}%</span>
          </div>
          <div className="h-[2px] bg-white/15">
            <div
              className="h-full origin-left bg-primary transition-transform duration-100 ease-linear"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
        </div>
      </div>
    </dialog>
  );
}
