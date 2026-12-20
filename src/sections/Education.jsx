import React from "react";

const education = [
  {
    period: "2022 – 2024",
    title: "ISTA NTIC SYBA",
    description: "Développement Web Full-Stack",
  },
  {
    period: "2021 – 2022",
    title: "FSSM – Marrakech",
    description: "SMPC",
  },
  {
    period: "2021",
    title: "Baccalauréat Sciences Physiques",
    description: "Mention Assez Bien",
  },
];

const languages = [
  ["Anglais", "B1 "],
  ["Français", "A2"],
  ["Arabe", "Natif"],
  ["Tamazight", "Natif"],
];

const qualities = [
  "Autonomie et collaboration en équipe réduite",
  "Résolution de problèmes techniques sous contrainte",
  "Gestion du temps et priorisation",
];

const accent =
  "font-mono text-sm tracking-[0.055em] text-primary lg:text-[clamp(0.9375rem,1.25vw,1.125rem)]";
const heading =
  "font-sans text-[clamp(1.5rem,2.25vw,2rem)] font-bold leading-tight tracking-[-0.044em]";
const body =
  "text-base leading-[1.55] tracking-[-0.03em] text-[#aaa9ab] lg:text-[clamp(1rem,1.25vw,1.125rem)]";

export default function Education() {
  return (
    <section
      id="education"
      aria-label="Parcours"
      lang="fr"
      className="bg-background font-sans text-content"
    >
      <div className="mx-auto max-w-wide px-5 sm:px-8 lg:px-[4.58%] 2xl:px-[66px]">
        <div className="grid gap-12 py-14 md:grid-cols-[1.1fr_1fr] md:gap-[min(6.95vw,100px)] md:py-16 lg:py-[min(6vw,86px)]">
          <div>
            <p className="font-mono text-xs tracking-[0.06em] text-primary sm:text-sm lg:text-[min(1.25vw,18px)]">
              05 / PARCOURS
            </p>
            <h2 className="mb-5 mt-3 font-sans text-[clamp(2.5rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.065em] md:mb-[min(3.06vw,44px)] md:mt-[14px]">
              Formation<span className="text-primary">.</span>
            </h2>
            <ol>
              {education.map(({ period, title, description }) => (
                <li
                  key={period}
                  className="border-b border-[#333] py-5 lg:py-6"
                >
                  <p className={accent}>{period}</p>
                  <h3 className="mb-2 mt-2.5 font-sans text-[clamp(1.25rem,1.75vw,1.5625rem)] font-bold leading-tight tracking-[-0.045em]">
                    {title}
                  </h3>
                  <p className={body}>{description}</p>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className={heading}>
              Langues<span className="text-primary">.</span>
            </h2>
            <dl className="mt-5 lg:mt-6">
              {languages.map(([language, level]) => (
                <div
                  key={language}
                  className="flex items-center justify-between gap-5 border-t border-[#383839] py-3.5 lg:py-[17px]"
                >
                  <dt className="text-base tracking-[-0.03em] sm:text-lg lg:text-[clamp(1.125rem,1.4vw,1.25rem)]">
                    {language}
                  </dt>
                  <dd className={accent}>{level}</dd>
                </div>
              ))}
            </dl>

            <h2 className={`mt-10 lg:mt-12 ${heading}`}>
              Qualités humaines<span className="text-primary">.</span>
            </h2>
            <ul className="mt-5 space-y-3 lg:mt-8 lg:space-y-2.5">
              {qualities.map((quality) => (
                <li key={quality} className={`flex items-start gap-3 ${body}`}>
                  <svg
                    aria-hidden="true"
                    className="mt-[0.25em] h-[1em] w-[1em] shrink-0 text-primary"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  >
                    <path d="M5 19 19 5M5 5h14v14" />
                  </svg>
                  {quality}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
