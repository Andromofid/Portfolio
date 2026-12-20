import React, {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

const links = [
  ["Projets", "#projects"],
  ["Expérience", "#experience"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [active, setActive] = useState(null);
  const [open, setOpen] = useState(false);
  const [sound, setSound] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);
  const audio = useRef(null);
  const menuId = useId();

  useLayoutEffect(() => {
    const bar = header.current;
    const root = document.documentElement;
    const previousPadding = root.style.scrollPaddingTop;
    const sections = links
      .map(([, href]) => document.getElementById(href.slice(1)))
      .filter(Boolean);
    let frame = 0;
    let height = 0;

    function update() {
      frame = 0;
      const viewport = window.innerHeight;
      const marker = height + Math.min(120, (viewport - height) * 0.25);
      const bottom = window.scrollY + viewport >= root.scrollHeight - 2;
      let current = null;

      // A short contact section may never reach the top of the viewport.
      for (const section of sections) {
        const top = section.getBoundingClientRect().top;
        if (top <= marker || (bottom && top < viewport)) {
          current = "#" + section.id;
        }
      }
      setActive(window.scrollY <= 1 ? null : current);
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    function measure() {
      height = bar.offsetHeight;
      root.style.scrollPaddingTop = height + "px";
      scheduleUpdate();
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(bar);
    observer.observe(document.body);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("pageshow", scheduleUpdate);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", measure);
      window.removeEventListener("pageshow", scheduleUpdate);
      root.style.scrollPaddingTop = previousPadding;
    };
  }, []);

  useEffect(
    () => () => {
      audio.current?.close();
    },
    [],
  );

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    const close = () => setOpen(false);
    const outside = (event) => {
      if (!header.current?.contains(event.target)) close();
    };
    const escape = (event) => {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    };
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  function clickSound() {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return false;
    const ctx = (audio.current ??= new Context());
    if (ctx.state === "suspended") ctx.resume().catch(() => setSound(false));
    const tone = ctx.createOscillator();
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    tone.frequency.setValueAtTime(720, now);
    tone.frequency.exponentialRampToValueAtTime(320, now + 0.06);
    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
    tone.connect(gain).connect(ctx.destination);
    tone.start(now);
    tone.stop(now + 0.08);
    return true;
  }

  function navigate() {
    setOpen(false);
    if (sound) clickSound();
  }

  return (
    <header
      ref={header}
      className="sticky top-0 z-50 bg-background font-sans text-content"
    >
      <div className="mx-auto flex h-[72px] max-w-wide items-center justify-between px-5 sm:px-8 md:h-[93px] lg:px-[4.58%] 2xl:px-[66px]">
        <a
          href="#"
          onClick={navigate}
          aria-label="Youssef El Mofid — Accueil"
          className="pr-1 font-[Arial,sans-serif] text-[34px] font-bold italic leading-none tracking-[-5px] transition-colors hover:text-primary md:text-[39px]"
        >
          YM
        </a>

        <div className="ml-auto flex items-center gap-3 md:order-last md:ml-0">
          <button
            type="button"
            aria-label="Son de navigation"
            aria-pressed={sound}
            onClick={() => setSound(!sound && clickSound())}
            className="flex min-h-11 items-center gap-2 text-sm tracking-[-0.03em] transition-colors hover:text-primary md:gap-3 md:text-lg"
          >
            <span
              aria-hidden="true"
              className={`flex items-center gap-[3px] ${sound ? "text-primary" : ""}`}
            >
              {[7, 15, 10, 18, 8].map((height, i) => (
                <span
                  key={i}
                  className={`w-[2px] rounded-full bg-current ${sound ? "motion-safe:animate-pulse" : ""}`}
                  style={{ height, animationDelay: `${i * 120}ms` }}
                />
              ))}
            </span>
            {sound ? "Son activé" : "Son désactivé"}
          </button>

          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen(!open)}
            className="flex h-11 w-11 items-center justify-center md:hidden"
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d={open ? "M5 5L19 19M5 19L19 5" : "M2 8H22M7 16H22"} />
            </svg>
          </button>
        </div>

        <nav
          id={menuId}
          aria-label="Navigation principale"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] flex-col overflow-y-auto border-b border-outline bg-background px-5 pb-4 shadow-soft sm:px-8 md:static md:flex md:max-h-none md:flex-row md:gap-8 md:overflow-visible md:border-0 md:p-0 md:shadow-none lg:gap-[54px]`}
        >
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={navigate}
              aria-current={active === href ? "location" : undefined}
              className={`flex items-center justify-between border-t border-outline py-4 text-xl tracking-[-0.03em] transition-colors hover:text-primary focus-visible:text-primary md:border-0 md:py-2 md:text-lg ${active === href ? "text-primary" : ""}`}
            >
              {label}
              <span aria-hidden="true" className="text-primary md:hidden">
                ↘
              </span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
