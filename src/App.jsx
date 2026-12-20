import React, { useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Splash from "./components/Splash.jsx";
import Hero from "./components/Hero.jsx";
import Projects from "./sections/Projects.jsx";
import Experience from "./sections/Experience.jsx";
import Skills from "./sections/Skills.jsx";
import Education from "./sections/Education.jsx";
import Contact from "./sections/Contact.jsx";
import Footer from "./components/Footer.jsx";

const reducedMotion = "(prefers-reduced-motion: reduce)";

// Reveal content in reading order without changing section markup or layout.
const revealTargets = [
  "#home > div > div",
  "#projects > div > :is(a, p, h2)",
  "#projects article",
  "#experience > div > div > div > div:first-child",
  "#experience ol > li",
  "#experience dl > div",
  "#skills > div > div > :is(p, h2)",
  "#skills article",
  "#education > div > div > div > :is(p, h2)",
  "#education ol > li",
  "#education dl > div",
  "#education ul > li",
  "#contact > div > *",
  "footer > div",
].join(", ");

function useScrollMotion(root, showIntro) {
  useEffect(() => {
    const page = root.current;
    const media = window.matchMedia(reducedMotion);
    const html = document.documentElement;
    const previous = html.style.scrollBehavior;
    const active = new Map();
    const seen = new WeakSet();
    let observer;

    function stop() {
      observer?.disconnect();
      active.forEach((animation) => animation.cancel());
      active.clear();
    }

    function reveal(entries, source) {
      if (media.matches || source !== observer) return;
      const mobile = window.innerWidth < 768;
      let index = 0;

      for (const entry of entries) {
        const el = entry.target;
        if (!entry.isIntersecting || seen.has(el)) continue;
        source.unobserve(el);
        seen.add(el);
        if (
          entry.boundingClientRect.top < 0 ||
          el.contains(document.activeElement)
        )
          continue;

        const distance = el.closest("footer") ? 0 : mobile ? 14 : 24;
        const animation = el.animate(
          [
            { opacity: 0, transform: `translateY(${distance}px)` },
            { opacity: 1, transform: "translateY(0)" },
          ],
          {
            duration: mobile ? 430 : 560,
            delay: Math.min(index++, 3) * (mobile ? 35 : 60),
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "backwards",
          },
        );
        active.set(el, animation);
        animation.onfinish = () => active.delete(el);
      }
    }

    function configure() {
      stop();
      html.style.scrollBehavior = media.matches ? "auto" : "smooth";
      if (
        showIntro ||
        media.matches ||
        !window.IntersectionObserver ||
        !Element.prototype.animate
      )
        return;

      observer = new IntersectionObserver(reveal);
      page.querySelectorAll(revealTargets).forEach((el) => {
        // Preserve the intro fade and any position restored by the browser.
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) seen.add(el);
        if (!seen.has(el)) observer.observe(el);
      });
    }

    function showFocused(event) {
      active.forEach((animation, el) => {
        if (el.contains(event.target)) animation.finish();
      });
    }

    configure();
    media.addEventListener("change", configure);
    page.addEventListener("focusin", showFocused);
    return () => {
      stop();
      observer = null;
      html.style.scrollBehavior = previous;
      media.removeEventListener("change", configure);
      page.removeEventListener("focusin", showFocused);
    };
  }, [root, showIntro]);
}

export default function App() {
  const root = useRef(null);
  const [showIntro, setShowIntro] = useState(
    () =>
      typeof window !== "undefined" &&
      !window.location.hash &&
      !window.matchMedia(reducedMotion).matches,
  );

  useEffect(() => {
    const media = window.matchMedia(reducedMotion);
    function navigate(event) {
      const id = window.location.hash.slice(1);
      if (!id) return;
      setShowIntro(false);
      if (!event)
        document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    }
    function handleMotion() {
      if (media.matches) setShowIntro(false);
    }
    navigate();
    media.addEventListener("change", handleMotion);
    window.addEventListener("hashchange", navigate);
    return () => {
      media.removeEventListener("change", handleMotion);
      window.removeEventListener("hashchange", navigate);
    };
  }, []);

  useScrollMotion(root, showIntro);

  return (
    <div
      ref={root}
      lang="fr"
      className="min-h-screen bg-background font-sans text-content antialiased"
    >
      {showIntro && <Splash onDone={() => setShowIntro(false)} />}
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
