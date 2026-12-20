import React from "react";

const groups = [
  {
    icon: "{ }",
    title: "Back-end",
    tools: ["PHP", "Laravel", "Node.js", "Express", "Python", "API REST"],
  },
  {
    icon: "</>",
    title: "Front-end",
    tools: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Blade",
      "Alpine.js",
      "HTML/CSS",
    ],
  },
  {
    icon: "[ ]",
    title: "Données & outils",
    tools: [
      "MySQL",
      "MongoDB",
      "Git",
      "GitHub",
      "SonarQube",
      "Tests unitaires",
    ],
  },
  {
    icon: ">_",
    title: "Infra & intégrations",
    tools: ["VPS", "Nginx", "Docker", "Firebase", "Google Tag Manager", "GA4"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      lang="fr"
      className="bg-background font-sans text-content"
    >
      <div className="mx-auto max-w-wide px-5 sm:px-8 lg:px-[4.58%] 2xl:px-[66px]">
        <div className="border-b border-[#383839] py-14 md:py-16 lg:py-[min(6vw,86px)]">
          <p className="font-mono text-xs tracking-[0.06em] text-primary sm:text-sm lg:text-[min(1.25vw,18px)]">
            04 / COMPÉTENCES
          </p>
          <h2
            id="skills-title"
            className="mb-7 mt-3 font-sans text-[clamp(2rem,10vw,4rem)] font-bold leading-[1.08] tracking-[-0.055em] md:mb-[min(3.06vw,44px)] md:mt-[14px] md:text-[min(5.1vw,73px)]"
          >
            Ma boîte à outils<span className="text-primary">.</span>
          </h2>

          <div className="grid gap-4 md:grid-cols-2 md:gap-5 lg:gap-[25px]">
            {groups.map(({ icon, title, tools }) => (
              <article
                key={title}
                className="min-w-0 rounded-xl border border-[#28282b] bg-[linear-gradient(115deg,#181819,#0e0e10)] p-5 sm:p-6 lg:p-8"
              >
                <h3 className="flex items-baseline gap-3 font-sans text-[clamp(1.125rem,4.9vw,1.375rem)] font-bold leading-tight tracking-[-0.045em] lg:gap-4 lg:text-[min(2.1vw,27px)]">
                  <span
                    aria-hidden="true"
                    className="shrink-0 whitespace-pre font-mono text-[0.93em] font-normal tracking-normal text-primary"
                  >
                    {icon}
                  </span>
                  {title}
                </h3>

                {/* Clip the leading separator on every wrapped line. */}
                <div className="mt-3 overflow-hidden sm:mt-4 lg:mt-[22px]">
                  <ul className="-ml-[1.4em] flex flex-wrap text-base leading-[1.9] tracking-[-0.03em] text-[#aaa9ab] lg:text-[clamp(1rem,1.4vw,1.25rem)]">
                    {tools.map((tool) => (
                      <li key={tool} className="inline-flex whitespace-nowrap">
                        <span
                          aria-hidden="true"
                          className="w-[1.4em] text-center"
                        >
                          ·
                        </span>
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
