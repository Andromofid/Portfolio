import React, { useId, useRef, useState } from "react";

// Place the PNG files in public/images/ (also works under a Vite base path).
const imageRoot = import.meta.env.BASE_URL + "images/";

const projects = [

  {
    id: "Nuvora",
    title: "NuvoraTravel",
    year: 2026,
    image: "NuvoraTravel.png",
    summary: "Nuvora Travel · Réservation d’excursions et d’activités",
    details:"Site de réservation d'excursions au départ de Marrakech et de transferts aéroport. Interface d'administration,notifications par e-mail et optimisation SEO. Laravel 12, Tailwind CSS et Alpine.js.",
    stack: "Laravel 11 · Tailwind CSS · Alpine.js · MySQL",
  },
  {
    id: "jarrabtiha",
    title: "Jarrabtiha.ma",
    year: 2026,
    image: "jarrabtiha.png",
    summary: "Avis sur les produits cosmétiques au Maroc",
    details:
      "Les utilisateurs recherchent un soin, filtrent les avis par note et partagent leur expérience en précisant le délai avant les premiers résultats.",
    stack: "Laravel 11 · Tailwind CSS · Alpine.js · MySQL",
  },
  {
    id: "bus",
    title: "Bus Tracker",
    year: 2025,
    image: "tracking_bus.png",
    summary: "Suivi GPS des bus en temps réel",
    details:
      "À Marrakech, les voyageurs sélectionnent une ligne pour suivre le bus sur une carte et repérer les arrêts à l’aller et au retour.",
    stack: "Laravel · React · Pusher · Temps réel",
  },
  {
    id: "kechquad",
    title: "KechQuad",
    year: 2026,
    image: "kechquad.png",
    summary: "Réservation d’excursions en quad et buggy",
    details:
      "Un parcours de réservation pour choisir une sortie en quad ou en buggy et recevoir les informations par e-mail.",
    stack: "Next.js · Réservation · Email · UI/UX",
  },
  {
    id: "fixiPro",
    title: "FIXI Pro",
    year: 2025,
    image: "fixi-pro.png",
    summary: "Gestion des rendez-vous et des interventions",
    details:
      "Les garages organisent leur planning, confirment les rendez-vous et documentent chaque intervention avec des photos avant et après les travaux.",
    stack: "Laravel · Blade · Tailwind CSS · MySQL",
  },
  {
    id: "fixiAdmin",
    title: "FIXI Admin",
    year: 2025,
    image: "fixiLogo.svg",
    summary: "Administration de l’écosystème FIXI",
    details:
      "L’équipe FIXI vérifie les garages partenaires, gère leurs offres de services et met à jour les catalogues de véhicules et de pièces.",
    stack: "Laravel · Blade · Tailwind CSS · Administration",
  },
  {
    id: "glowUp",
    title: "Glow-UP",
    year: 2024,
    image: "glow.png",
    summary: "Page de vente de soins cosmétiques",
    details:
      "Une page dédiée à la présentation de soins cosmétiques, avec de grands visuels produits et un accès direct à l’offre.",
    stack: "HTML · CSS · Landing Page",
  },
];

function Arrow({ straight = false }) {
  return (
    <svg
      aria-hidden="true"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      className="shrink-0 transition-colors group-hover:text-primary"
    >
      <path d={straight ? "M3 12h18m-7-7 7 7-7 7" : "M5 19 19 5M5 5h14v14"} />
    </svg>
  );
}

function Screenshot({ file, featured = false }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[9px] bg-[#111113] ${
        featured
          ? "aspect-video md:aspect-auto md:h-full md:min-h-[260px] lg:min-h-[min(23.27vw,335px)]"
          : "aspect-video"
      }`}
    >
      <img
        src={imageRoot + file}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
    </div>
  );
}

function Stack({ project }) {
  return (
    <p className="mt-3 font-mono text-xs leading-relaxed text-[#aaa] sm:text-sm lg:mt-[18px] xl:text-base">
      <span className="mr-4 text-primary">{project.year}</span>
      {project.stack}
    </p>
  );
}

const label =
  "font-mono text-xs tracking-[0.06em] text-primary sm:text-sm lg:text-[min(1.25vw,18px)]";
const title =
  "font-sans text-[clamp(1.45rem,2.25vw,2rem)] font-bold leading-tight tracking-[-0.044em]";
const body =
  "text-base leading-[1.55] tracking-[-0.03em] text-[#aaa9ab] lg:text-[min(1.4vw,20px)]";
const outline =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

// Optional links are keyed by project id. Cards without a URL open a local detail view.
export default function Projects({ links = {} }) {
  const dialog = useRef(null);
  const heading = useId();
  const [selected, setSelected] = useState(null);

  return (
    <section
      id="projects"
      aria-label="Projets"
      lang="fr"
      className="bg-background font-sans text-content"
    >
      <div className="mx-auto max-w-wide px-5 pb-16 sm:px-8 lg:px-[4.58%] lg:pb-24 2xl:px-[66px]">
        <a
          href={links.fixi || "https://fixi.ma/"}
          target="_blank"
          rel="noopener noreferrer"
          className={"group block " + outline}
        >
          <div className="grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1 border-t border-[#383839] py-5 md:flex md:gap-7 lg:gap-9 lg:py-[25px]">
            <span className={label}>01</span>
            <h2 className={title}>FIXI.MA</h2>
            <p className={"col-span-2 col-start-2 row-start-2 flex-1 " + body}>
              Réservation automobile
            </p>
            <span className="col-start-3 row-start-1 text-3xl">
              <Arrow straight />
            </span>
          </div>
          <div className="grid overflow-hidden rounded-[9px] bg-[#111113] md:grid-cols-[1.44fr_1fr] md:items-center md:gap-[3.45%] md:pr-[3.06%]">
            <Screenshot file="fixi.png" featured />
            <div className="p-5 sm:p-7 md:px-0 md:py-5">
              <p className={label}>PROJET PHARE / 2025</p>
              <h3 className={"mb-2 mt-3 lg:mt-[18px] " + title}>
                Du garage à l’écran.
              </h3>
              <p className={body}>
                Plateforme de réservation de services automobiles qui relie
                clients, garages et applications métiers autour d’un même
                parcours.
              </p>
              <p className="mt-4 font-mono text-xs text-[#aaa] sm:text-sm xl:text-base">
                React　/　Laravel　/　SEO
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-base lg:text-xl">
                Voir le projet{" "}
                <span className="text-primary">
                  <Arrow />
                </span>
              </span>
            </div>
          </div>
        </a>

        <p className={"mt-14 md:mt-20 lg:mt-[90px] " + label}>02 / PROJETS</p>
        <h2 className="mb-8 mt-3 font-sans text-[clamp(2.25rem,5.1vw,4.56rem)] font-bold leading-[1.08] tracking-[-0.055em] md:mb-[52px]">
          Autres réalisations<span className="text-primary">.</span>
        </h2>
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:gap-y-[52px]">
          {projects.map((project) => {
            const url = links[project.id];
            const action = url
              ? { href: url, target: "_blank", rel: "noopener noreferrer" }
              : {
                  type: "button",
                  "aria-haspopup": "dialog",
                  onClick: () => {
                    setSelected(project);
                    dialog.current.showModal();
                  },
                };
            const Trigger = url ? "a" : "button";
            return (
              <article key={project.id} className="group relative min-w-0">
                <Screenshot file={project.image} />
                <h3 className={"mb-1 mt-4 lg:mt-[21px] " + title}>
                  <Trigger
                    {...action}
                    className={
                      "flex w-full items-center justify-between gap-3 text-left after:absolute after:inset-0 " +
                      outline
                    }
                  >
                    {project.title}
                    <Arrow />
                  </Trigger>
                </h3>
                <p className={body}>{project.summary}</p>
                <Stack project={project} />
              </article>
            );
          })}
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby={heading}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current.close();
        }}
        onClose={() => setSelected(null)}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[92vw] max-w-3xl overflow-y-auto rounded-xl border border-white/15 bg-[#111113] p-0 text-content backdrop:bg-black/80"
      >
        <div className="relative">
          <button
            type="button"
            aria-label="Fermer"
            onClick={() => dialog.current.close()}
            className={
              "absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-black/80 text-2xl hover:text-primary " +
              outline
            }
          >
            ×
          </button>
          {selected && (
            <>
              <img
                src={imageRoot + selected.image}
                alt={`Aperçu de ${selected.title}`}
                className="aspect-video w-full bg-black object-contain"
              />
              <div className="p-6">
                <h3 id={heading} className={title}>
                  {selected.title}
                </h3>
                <p className={"mt-3 " + body}>{selected.details}</p>
                <Stack project={selected} />
              </div>
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}
