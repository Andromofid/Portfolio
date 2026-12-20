import React from "react";

export default function Footer() {
  return (
    <footer lang="fr" className="bg-background font-sans text-[#aaa]">
      <div className="mx-auto max-w-wide px-5 sm:px-8 lg:px-[4.58%] 2xl:px-[66px]">
        <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 border-t border-[#383839] py-6 text-sm tracking-[-0.03em] sm:text-base md:flex md:min-h-[93px] md:justify-between md:py-0 lg:text-lg">
          <a
            href="#"
            aria-label="Youssef El Mofid — Accueil"
            className="inline-flex min-h-11 items-center justify-self-start pr-1 font-[Arial,sans-serif] text-[34px] font-bold italic leading-none tracking-[-5px] transition-colors hover:text-primary focus-visible:outline-offset-4 focus-visible:outline-primary md:text-[39px]"
          >
            YM
          </a>

          <span className="col-span-2 mt-3 md:mt-0">
            © {new Date().getFullYear()} Youssef El Mofid
          </span>

          <span className="col-span-2">Aït Ourir · Marrakech, Maroc</span>

          <a
            href="#"
            className="group col-start-2 row-start-1 inline-flex min-h-11 items-center gap-2 transition-colors hover:text-primary focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            Retour en haut
            <svg
              aria-hidden="true"
              width="1em"
              height="1em"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              className="motion-safe:transition-transform motion-safe:group-hover:-translate-y-1"
            >
              <path d="M12 21V3M5 10l7-7 7 7" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
