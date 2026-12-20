import React, { useEffect, useRef, useState } from "react";

const base = import.meta.env.BASE_URL;
const defaultCV = base + "Youssef-El-Mofid-CV-FR-ATS.pdf";

const shortcuts = [
  ["Email", "Envoyer un e-mail", "mailto:ymofid18@gmail.com", 26, 29],
  ["GitHub", "GitHub", "https://github.com/Andromofid", 74, 30],
  ["CV", "Télécharger mon CV", null, 50, 49],
  ["Phone", "Téléphone", "tel:+212777527159", 23, 69],
  [
    "LinkedIn",
    "LinkedIn",
    "https://www.linkedin.com/in/el-mofid-youssef",
    77,
    69,
  ],
];

// Outline the projected front and back of each key, including its visible sides.
function outline(points) {
  const turn = (a, b, c) =>
    (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
  function half(sorted) {
    const edge = [];
    for (const point of sorted) {
      while (edge.length > 1 && turn(edge.at(-2), edge.at(-1), point) <= 0)
        edge.pop();
      edge.push(point);
    }
    edge.pop();
    return edge;
  }
  points.sort((a, b) => a.x - b.x || a.y - b.y);
  return half(points).concat(half(points.reverse()));
}

function FloatingKeys({ pointer, cvUrl }) {
  const links = useRef({});
  const hover = useRef(null);
  const focus = useRef(null);
  const canvas = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = canvas.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let renderer, model, mixer, resize, visibility;
    let visible = true;
    let frame = 0;
    let lastTime = 0;

    function release(root) {
      const resources = new Set();
      root.traverse((node) => {
        if (!node.isMesh) return;
        resources.add(node.geometry);
        for (const material of [node.material].flat()) {
          resources.add(material);
          for (const value of Object.values(material)) {
            if (value?.isTexture) resources.add(value);
          }
        }
      });
      resources.forEach((item) => item.dispose());
    }

    async function load() {
      const [THREE, { GLTFLoader }] = await Promise.all([
        import("three"),
        import("three/addons/loaders/GLTFLoader.js"),
      ]);
      if (disposed) return;

      renderer = new THREE.WebGLRenderer({
        canvas: element,
        alpha: true,
        antialias: true,
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;

      const gltf = await new GLTFLoader().loadAsync(
        base + "Portfolio-Keys.glb",
      );
      if (disposed) return release(gltf.scene);
      model = gltf.scene;
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(
        -4.3,
        4.3,
        4.3,
        -4.3,
        0.1,
        40,
      );
      camera.position.z = 12;
      const key = new THREE.DirectionalLight(0xfff2e5, 2.3);
      key.position.set(-4, 6, 5);
      const rim = new THREE.DirectionalLight(0xff7825, 3);
      rim.position.set(4, 2, -3);
      // The parent handles pointer movement independently of the GLB clip.
      const pivot = new THREE.Group();
      pivot.add(model);
      scene.add(pivot, key, rim, new THREE.AmbientLight(0xffffff, 0.75));

      const clip = THREE.AnimationClip.findByName(gltf.animations, "Float");
      if (clip) {
        mixer = new THREE.AnimationMixer(model);
        mixer.clipAction(clip).play();
      }

      // Native anchors keep keyboard access, downloads and browser context menus.
      const keys = shortcuts.map(([name]) => {
        const node = model.getObjectByName(name);
        const anchor = links.current[name];
        const corners = [];
        // This GLB uses local Y for key depth and X/Z for the rounded face.
        for (const depth of [-0.45, 0.49]) {
          for (let i = 0; i < 16; i++) {
            const angle = ((i + 0.5) * Math.PI) / 8;
            const edge = (v) => Math.sign(v) * 0.62 + v * 0.38;
            corners.push(
              new THREE.Vector3(
                edge(Math.cos(angle)),
                depth,
                edge(Math.sin(angle)),
              ),
            );
          }
        }
        return {
          name,
          node,
          anchor,
          corners,
          scale: node.scale.clone(),
          amount: 0,
        };
      });

      const projection = new THREE.Matrix4();
      const transform = new THREE.Matrix4();
      const points = Array.from({ length: 32 }, () => new THREE.Vector3());

      function placeLinks() {
        projection.multiplyMatrices(
          camera.projectionMatrix,
          camera.matrixWorldInverse,
        );
        for (const { node, anchor, corners } of keys) {
          transform.multiplyMatrices(projection, node.matrixWorld);
          corners.forEach((corner, i) =>
            points[i].copy(corner).applyMatrix4(transform),
          );
          const polygon = outline(points);
          const xs = polygon.map((p) => 50 * (1 + p.x));
          const ys = polygon.map((p) => 50 * (1 - p.y));
          const left = Math.min(...xs),
            top = Math.min(...ys);
          const width = Math.max(...xs) - left,
            height = Math.max(...ys) - top;
          const path = xs.map(
            (x, i) =>
              `${(((x - left) * 100) / width).toFixed(2)}% ${(((ys[i] - top) * 100) / height).toFixed(2)}%`,
          );
          Object.assign(anchor.style, {
            left: left + "%",
            top: top + "%",
            width: width + "%",
            height: height + "%",
            clipPath: "polygon(" + path.join(",") + ")",
          });
        }
      }

      function draw(time) {
        if (disposed) return;
        const dt = lastTime
          ? Math.max(0, Math.min((time - lastTime) / 1000, 0.1))
          : 0;
        mixer?.update(dt);
        const { x, y } = pointer.current;
        const ease = motion.matches ? 1 : 1 - Math.exp(-8 * dt);
        const follow = (value, target) =>
          THREE.MathUtils.lerp(value, motion.matches ? 0 : target, ease);
        pivot.rotation.y = follow(pivot.rotation.y, x * 0.32);
        pivot.rotation.x = follow(pivot.rotation.x, -y * 0.23);
        pivot.position.x = follow(pivot.position.x, x * 0.32);
        pivot.position.y = follow(pivot.position.y, y * 0.23);
        for (const item of keys) {
          const active =
            item.name === hover.current || item.name === focus.current;
          item.amount = THREE.MathUtils.damp(
            item.amount,
            active ? 1 : 0,
            14,
            dt,
          );
          item.node.scale
            .copy(item.scale)
            .multiplyScalar(1 + (motion.matches ? 0 : 0.095 * item.amount));
        }
        lastTime = time;
        renderer.render(scene, camera);
        placeLinks();
        if (visible && !motion.matches) frame = requestAnimationFrame(draw);
      }

      function refresh() {
        cancelAnimationFrame(frame);
        lastTime = 0;
        if (visible && !disposed) draw(performance.now());
      }

      function fit() {
        const size = element.clientWidth;
        if (!size) return;
        renderer.setSize(size, size, false);
        refresh();
      }

      resize = new ResizeObserver(fit);
      resize.observe(element);
      visibility = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        refresh();
      });
      visibility.observe(element);
      motion.addEventListener("change", refresh);
      stopMotionListener = () => motion.removeEventListener("change", refresh);
      fit();
      setReady(true);
    }

    let stopMotionListener;
    load().catch((error) => {
      if (!disposed) {
        console.warn("Using the portfolio preview image.", error);
        setReady(false);
      }
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      stopMotionListener?.();
      visibility?.disconnect();
      resize?.disconnect();
      mixer?.stopAllAction();
      if (model) release(model);
      renderer?.dispose();
    };
  }, [pointer]);

  return (
    <div
      role="group"
      aria-label="Contact et CV"
      className="relative mx-auto aspect-square w-full max-w-[460px] md:max-w-none"
    >
      <div className="absolute inset-[9%] rounded-full bg-[radial-gradient(ellipse,rgba(255,92,0,0.18),transparent_70%)]" />
      {!ready && (
        <img
          src={base + "Portfolio-Keys.png"}
          alt=""
          className="absolute inset-0 h-full w-full mix-blend-screen"
        />
      )}
      <canvas
        ref={canvas}
        aria-hidden="true"
        className="absolute inset-0 block h-full w-full"
      />
      {shortcuts.map(([name, label, href, x, y]) => {
        const external = href?.startsWith("https:");
        return (
          <a
            key={name}
            ref={(link) => {
              links.current[name] = link;
            }}
            aria-label={label}
            href={href ?? cvUrl}
            download={name === "CV" || undefined}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            onPointerEnter={(event) => {
              if (event.pointerType !== "touch") hover.current = name;
            }}
            onPointerLeave={() => {
              hover.current = null;
            }}
            onFocus={(event) => {
              if (event.currentTarget.matches(":focus-visible"))
                focus.current = name;
            }}
            onBlur={() => {
              focus.current = null;
            }}
            className="absolute cursor-pointer rounded-[18%] hover:bg-amber-300/[0.15] focus-visible:bg-amber-300/30 active:bg-white/20 motion-safe:transition-colors"
            style={{
              zIndex: name === "CV" ? 1 : 0,
              left: x - 12 + "%",
              top: y - 12 + "%",
              width: "24%",
              height: "24%",
            }}
          />
        );
      })}
    </div>
  );
}

export default function Hero({ cvUrl = defaultCV }) {
  const pointer = useRef({ x: 0, y: 0 });

  function resetPointer() {
    pointer.current.x = pointer.current.y = 0;
  }

  useEffect(() => {
    window.addEventListener("blur", resetPointer);
    return () => window.removeEventListener("blur", resetPointer);
  }, []);

  function trackPointer(event) {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointer.current.x = (2 * (event.clientX - bounds.left)) / bounds.width - 1;
    pointer.current.y = 1 - (2 * (event.clientY - bounds.top)) / bounds.height;
  }

  return (
    <section
      onPointerMove={trackPointer}
      onPointerLeave={resetPointer}
      onPointerCancel={resetPointer}
      id="home"
      aria-labelledby="hero-title"
      className="overflow-hidden bg-background font-sans text-content"
    >
      <div className="mx-auto grid max-w-wide items-center px-5 pt-9 sm:px-8 md:min-h-[min(49.1vw,707px)] md:grid-cols-2 md:py-8 lg:px-[4.58%] lg:py-0 2xl:px-[66px]">
        <div className="relative z-10">
          <p className="font-mono text-xs tracking-[0.06em] text-primary sm:text-sm lg:text-[min(1.25vw,18px)]">
            01 / PORTFOLIO
          </p>
          <h1
            id="hero-title"
            className="my-6 text-[clamp(3.5rem,19vw,6.5rem)] font-bold leading-[0.91] tracking-[-0.071em] md:my-[min(2.7vw,39px)] md:text-[min(9.8vw,141px)]"
          >
            Youssef
            <br />
            El Mofid<span className="text-primary">.</span>
          </h1>
          <p className="text-[clamp(1.2rem,5.8vw,2rem)] font-bold leading-tight tracking-[-0.035em] md:text-[min(2.65vw,38px)]">
            Développeur Full-Stack
          </p>
          <p className="mt-2 text-[clamp(0.85rem,3.9vw,1.15rem)] leading-relaxed tracking-[-0.025em] text-content-secondary md:text-[min(1.7vw,24px)]">
            React · Laravel · Infrastructure VPS
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm sm:gap-x-8 sm:text-base md:mt-[min(3vw,44px)] md:text-[clamp(0.9rem,1.46vw,21px)]">
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center gap-2 bg-primary px-4 py-3 font-bold text-black transition-colors hover:bg-primary-400 focus-visible:outline-offset-4 lg:px-[min(2.1vw,30px)] lg:py-[min(1.38vw,20px)]"
            >
              Voir mes projets{" "}
              <svg
                aria-hidden="true"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <path d="M5 5l14 14M6 19h13V6" />
              </svg>
            </a>
            <a
              href={cvUrl}
              download
              className="inline-flex min-h-12 items-center gap-2 transition-colors hover:text-primary focus-visible:outline-offset-4"
            >
              Mon CV <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div className="-mx-4 mt-2 md:-mx-[3%] md:mt-0">
          <FloatingKeys pointer={pointer} cvUrl={cvUrl} />
        </div>
      </div>
    </section>
  );
}
