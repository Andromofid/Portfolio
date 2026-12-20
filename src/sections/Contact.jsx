import React from "react";

const defaultCV = import.meta.env.BASE_URL + "Youssef-El-Mofid-CV-FR-ATS.pdf";
const email = "ymofid18@gmail.com";
const profiles = [
  { label: "GitHub", href: "https://github.com/Andromofid" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/el-mofid-youssef" },
];

const linkStyle =
  "group inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

function Arrow({ down = false }) {
  return (
    <svg
      aria-hidden="true"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      className={
        down
          ? "motion-safe:transition-transform motion-safe:group-hover:translate-y-1"
          : "motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
      }
    >
      <path d={down ? "M12 3v18m-7-7 7 7 7-7" : "M5 19 19 5M5 5h14v14"} />
    </svg>
  );
}

export default function Contact({ cvUrl = defaultCV }) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      lang="fr"
      className="border-t border-[#383839] bg-background font-sans text-content"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 85% 120%, #822400, transparent 48%)",
      }}
    >
      <div className="mx-auto max-w-wide px-5 py-14 sm:px-8 md:py-16 lg:px-[4.58%] lg:py-[min(5.91vw,85px)] 2xl:px-[66px]">
        <p className="font-mono text-xs tracking-[0.06em] text-primary sm:text-sm lg:text-[min(1.25vw,18px)]">
          06 / CONTACT
        </p>

        <h2
          id="contact-title"
          className="mb-6 mt-3 font-sans text-[clamp(2.75rem,13vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.072em] sm:text-[min(8vw,97px)] sm:leading-[1.08] md:mb-[min(3.06vw,44px)] md:mt-[14px]"
        >
          Travaillons ensemble<span className="text-primary">.</span>
        </h2>

        <p className="text-base leading-[1.55] tracking-[-0.03em] text-[#aaa9ab] sm:text-lg xl:text-xl">
          Disponible pour une mission freelance ou un poste junior full-stack
        </p>

        <div className="mt-8 flex flex-col gap-4 text-lg tracking-[-0.025em] sm:gap-6 md:mt-11 lg:flex-row lg:items-center lg:justify-between lg:text-[min(1.74vw,25px)]">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-7 xl:gap-[35px]">
            <a
              href={`mailto:${email}`}
              className="group inline-flex min-h-12 w-full items-center justify-center gap-2 bg-primary px-3 py-4 text-base font-bold tracking-normal text-black transition-colors hover:bg-primary-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:w-auto sm:px-6 sm:text-lg lg:px-[min(2.1vw,30px)] lg:py-5 lg:text-[clamp(1rem,1.46vw,21px)]"
            >
              {email} <Arrow />
            </a>
            <a href="tel:+212777527159" className={linkStyle}>
              +212 7 77 52 71 59
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 sm:justify-start sm:gap-x-6">
            {profiles.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={linkStyle}
              >
                {label} <Arrow />
              </a>
            ))}
            <a
              href={cvUrl}
              download
              aria-label="Télécharger mon CV"
              className={linkStyle}
            >
              CV <Arrow down />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
