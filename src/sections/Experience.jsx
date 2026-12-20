import React from "react";

const responsibilities = [
  {
    title: "Produit & expérience utilisateur",
    description:
      "Migration de WordPress vers React et création du parcours de réservation sur FIXI.MA, Fixi+ et Fixi Pro.",
  },
  {
    title: "Back-end & mobile APIs",
    description:
      "Développement des API mobiles, du CRM multi-garages et des rappels de rendez-vous avec Firebase.",
  },
  {
    title: "Infrastructure & analytics",
    description:
      "Administration des VPS de développement et de production. Suivi des réservations avec Google Tag Manager et GA4.",
  },
];

const highlights = [
  { value: "2 VPS", label: "administrés au quotidien" },
  { value: "3 plateformes", label: "reliées autour du parcours FIXI" },
  { value: "2024 – présent", label: "expérience produit en freelance" },
];

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      lang="fr"
      className="bg-background font-sans tracking-[-0.03em] text-content"
    >
      <div className="mx-auto max-w-wide px-5 sm:px-8 lg:px-[4.58%] 2xl:px-[66px]">
        <div className="border-y border-[#383839] py-14 md:py-16 lg:py-[min(6vw,86px)]">
          <div className="grid gap-10 md:grid-cols-[44%_minmax(0,1fr)] md:gap-[min(3.82vw,55px)]">
            <div>
              <p className="font-mono text-xs tracking-[0.06em] text-primary sm:text-sm lg:text-[min(1.25vw,18px)]">
                03 / EXPÉRIENCE
              </p>
              <h2
                id="experience-title"
                className="mb-7 mt-3 font-sans text-[clamp(2.4rem,10.8vw,4rem)] font-bold leading-[1.08] tracking-[-0.055em] md:mb-[min(3.06vw,44px)] md:mt-[14px] md:text-[min(5.1vw,73px)]"
              >
                Chez FIXI.MA<span className="text-primary">.</span>
              </h2>
              <h3 className="font-sans text-[clamp(1.35rem,2.25vw,2rem)] font-bold leading-tight tracking-[-0.044em]">
                Développeur Full-Stack
              </h3>
              <div className="mt-2 text-base leading-[1.55] text-[#aaa9ab] lg:text-[min(1.4vw,20px)]">
                <p>Freelance · 2024 – Présent</p>
                <p className="mt-5 lg:mt-8">
                  Participation directe au produit, aux API, à l’infrastructure
                  et à l’amélioration continue de l’expérience client sur le web
                  et sur mobile.
                </p>
              </div>
            </div>

            <ol>
              {responsibilities.map(({ title, description }, index) => (
                <li
                  key={title}
                  className="border-b border-[#333] py-5 first:pt-0 lg:py-6"
                >
                  <h3 className="flex items-baseline gap-3 font-sans text-[clamp(1.125rem,1.75vw,1.5625rem)] font-bold leading-tight tracking-[-0.045em] lg:gap-5">
                    <span
                      aria-hidden="true"
                      className="shrink-0 tabular-nums text-primary"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {title}
                  </h3>
                  <p className="mt-2 text-base leading-[1.55] text-[#aaa9ab] lg:text-[clamp(1rem,1.32vw,1.1875rem)]">
                    {description}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <dl className="mt-10 grid gap-6 border-t border-[#383839] pt-8 sm:flex sm:items-start sm:justify-between lg:mt-[min(4.6vw,66px)] lg:pt-[min(2.92vw,42px)]">
            {highlights.map(({ value, label }) => (
              <div
                key={value}
                className="flex flex-col-reverse gap-1.5 lg:gap-2"
              >
                <dt className="text-base leading-[1.55] text-[#aaa9ab] sm:text-sm md:text-base xl:text-lg">
                  {label}
                </dt>
                <dd className="text-3xl font-bold leading-tight tracking-[-0.035em] sm:text-[min(3vw,43px)]">
                  {value}
                  <span className="text-primary">.</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
