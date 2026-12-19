import { useRef, useState } from "react";
import {
  type MotionValue,
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, Eye } from "lucide-react";
import { products, active, type Product } from "./store";

type Open = { open: (product: Product) => void };
const slides = [
  {
    id: 4,
    lead: "Pure",
    accent: "Sound",
    copy: "Pour celles et ceux qui entendent la pièce avant la musique.",
    specs: ["Fréq. 5 Hz – 50 kHz", "Transducteurs 50 mm", "Autonomie 40 h"],
  },
  {
    id: 1,
    lead: "En",
    accent: "liberté",
    copy: "Votre musique passe du salon à la terrasse, sans perdre le fil.",
    specs: ["Bluetooth", "2 × 40 mm", "16 h"],
  },
  {
    id: 9,
    lead: "Basses",
    accent: "intenses",
    copy: "Une enceinte compacte qui donne du relief à chaque ligne de basse.",
    specs: ["Bluetooth", "JBL Flip 6", "Rouge"],
  },
].filter((s) => !products[s.id].archived);

// The rightmost letters fall first, then the white word follows.
function Letter({
  progress,
  rank,
  letter,
}: {
  progress: MotionValue<number>;
  rank: number;
  letter: string;
}) {
  const start = rank * 0.047;
  const y = useTransform(progress, [start, start + 0.34], ["0%", "136%"]);
  const rotate = useTransform(progress, [start, start + 0.34], [0, 12]);
  return <motion.span style={{ y, rotate }}>{letter}</motion.span>;
}
const ease = [0.22, 0.68, 0.25, 1] as const;
export function Hero({ open }: Open) {
  const [index, setIndex] = useState(0);
  const start = useRef(0);
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ["start start", "end end"],
  });
  const fade = useTransform(scrollYProgress, [0, 0.42], [1, 0]);
  const introVisibility = useTransform(scrollYProgress, (t) =>
    t > 0.41 ? "hidden" : "visible",
  );
  const blur = useTransform(
    scrollYProgress,
    [0, 0.34],
    ["blur(0px)", "blur(9px)"],
  );
  const lift = useTransform(scrollYProgress, [0, 0.42], [0, -45]);
  const zoom = useTransform(scrollYProgress, [0, 1], [1, 1.22]);
  const shadow = useTransform(scrollYProgress, [0, 0.88], [0, 0.94]);
  const reduce = useReducedMotion();
  if (!slides.length) return null;
  const { id, lead, accent, copy, specs } = slides[index];
  function move(d: number) {
    setIndex((i) => (i + d + slides.length) % slides.length);
  }
  return (
    <section ref={hero} className="heroTrack">
      <div
        id="hero"
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const diff = start.current - e.changedTouches[0].clientX;
          if (Math.abs(diff) > 60) move(Math.sign(diff));
        }}
      >
        <AnimatePresence>
          <motion.div
            id="scene"
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, pointerEvents: "none" }}
            transition={{ duration: reduce ? 0 : 0.55 }}
          >
            <motion.img
              className={id !== 4 ? "photo alt" : "photo"}
              src={id === 4 ? "cameroun-0.webp" : products[id].image}
              alt={products[id].name}
              style={reduce ? {} : { scale: zoom }}
              initial={false}
            />
            <motion.div
              className="shade"
              style={{ opacity: reduce ? 0 : shadow }}
            />
            <div className="copy">
              <motion.div
                style={
                  reduce
                    ? {}
                    : {
                        opacity: fade,
                        filter: blur,
                        y: lift,
                        visibility: introVisibility,
                      }
                }
              >
                <small>Studio · 2026 · {products[id].name}</small>
                <p>{copy}</p>
                <button className="cta" onClick={() => open(products[id])}>
                  Découvrir <ArrowUpRight className="arrow" />
                </button>
              </motion.div>
            </div>
            <motion.h1
              initial={{ y: 35 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease }}
            >
              {reduce ? (
                <>
                  {lead} <em>{accent}</em>
                </>
              ) : (
                <>
                  {Array.from(lead, (letter, i) => (
                    <Letter
                      key={i}
                      letter={letter}
                      rank={accent.length + (lead.length - i - 1) * 0.38}
                      progress={scrollYProgress}
                    />
                  ))}{" "}
                  <em>
                    {Array.from(accent, (letter, i) => (
                      <Letter
                        key={i}
                        letter={letter}
                        rank={accent.length - i - 1}
                        progress={scrollYProgress}
                      />
                    ))}
                  </em>
                </>
              )}
            </motion.h1>
          </motion.div>
        </AnimatePresence>
        <div className="specStrip">
          {specs.map((spec) => (
            <small key={spec}>{spec}</small>
          ))}
        </div>
        <a className="scrollCue" href="#collection">
          Défiler ↓
        </a>
        <div className="controls">
          <button aria-label="Précédent" onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <span aria-live="polite">
            0{index + 1} / 0{slides.length}
          </span>
          <button aria-label="Suivant" onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}

export function Selection({ open, add }: Open & { add: (p: Product) => void }) {
  const reduce = useReducedMotion();
  return (
    <section id="shop">
      <div className="row">
        <div>
          <small>La collection · 2026</small>
          <h2>
            Une autre écoute.
            <br />À vous de juger.
          </h2>
        </div>
        <a href="?catalogue">
          Tous les produits <ArrowUpRight className="arrow" />
        </a>
      </div>
      <div id="grid">
        {active
          .slice()
          .sort((a, b) => Number(b.id >= 5) - Number(a.id >= 5))
          .map((p, i) => (
            <motion.div
              className="card"
              key={p.id}
              initial={reduce ? false : { opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.65, delay: (i % 4) * 0.075, ease }}
            >
              <a href={"?produit=" + p.id}>
                <span className="frame">
                  <img src={p.image} alt={p.color} />
                </span>
                <span className="row">
                  {p.name}
                  <span>{p.soldOut ? "En rupture" : p.price + " €"}</span>
                </span>
              </a>
              <button
                className="peek"
                onClick={() => open(p)}
                aria-label={"Aperçu " + p.name}
              >
                <Eye />
              </button>
              <button
                className="add"
                disabled={p.soldOut}
                aria-label={"Ajouter " + p.name}
                onClick={() => add(p)}
              >
                <Plus />
              </button>
            </motion.div>
          ))}
      </div>
    </section>
  );
}

export function Story({ open }: Open) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: progress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const scale = useTransform(progress, [0, 0.43, 0.82, 1], [0.59, 0.88, 1, 1]);
  const rotate = useTransform(progress, [0, 0.55, 1], [-6, 11, 21]);
  const y = useTransform(
    progress,
    [0, 0.43, 0.72, 1],
    ["8%", "0%", "-9%", "-18%"],
  );
  const heading = useTransform(
    progress,
    [0.12, 0.34, 0.58, 0.73],
    [0, 1, 1, 0],
  );
  const rise = useTransform(progress, [0.11, 0.36, 0.7], ["32%", "0%", "-65%"]);
  const battery = useTransform(
    progress,
    [0.38, 0.67, 0.86, 1],
    [0, 1, 1, 0.12],
  );
  const glide = useTransform(progress, [0.38, 0.8], ["-45%", "0%"]);
  const actions = useTransform(progress, [0.72, 0.94], [0, 1]);
  const linksVisibility = useTransform(progress, (t) =>
    t < 0.73 ? "hidden" : "visible",
  );
  const glow = useTransform(progress, [0, 0.45, 1], [0.1, 0.92, 0.4]);
  const p = products[4];
  if (p.archived) return null;
  return (
    <section ref={ref} className="story">
      <div className="studio">
        <motion.div className="halo" style={reduce ? {} : { opacity: glow }} />
        <motion.div
          className="headline"
          style={reduce ? {} : { opacity: heading, y: rise }}
        >
          <small>Modèle phare · {p.name}</small>
          <h2>
            Conçu pour <em>disparaître.</em>
          </h2>
        </motion.div>
        <motion.img
          src={p.image}
          alt={p.name}
          style={reduce ? {} : { scale, rotate, y }}
        />
        <motion.div
          className="hours"
          style={reduce ? {} : { opacity: battery, x: glide }}
        >
          40<span>h</span>
          <small>Autonomie</small>
        </motion.div>
        <div className="techGrid">
          {[
            ["Fréquence", "5 Hz – 50 kHz"],
            ["Transducteurs", "50 mm"],
            ["Poids", "312 g"],
            ["Prix", p.price + " €"],
          ].map(([label, value], i) => (
            <Measure
              key={label}
              label={label}
              value={value}
              index={i}
              progress={progress}
            />
          ))}
        </div>
        <motion.div
          className="studioLinks"
          style={
            reduce ? {} : { opacity: actions, visibility: linksVisibility }
          }
        >
          <button className="cta" onClick={() => open(p)}>
            Découvrir {p.name} ↗
          </button>
          <a href="#anatomie">Notes techniques ↗</a>
        </motion.div>
        <small className="chapter">01 / 04 · Studio</small>
      </div>
    </section>
  );
}
function Measure({
  label,
  value,
  index,
  progress,
}: {
  label: string;
  value: string;
  index: number;
  progress: MotionValue<number>;
}) {
  const start = 0.43 + 0.065 * index;
  const opacity = useTransform(progress, [start, start + 0.16], [0, 1]);
  const y = useTransform(progress, [start, start + 0.16], [18, 0]);
  const reduce = useReducedMotion();
  return (
    <motion.div style={reduce ? {} : { opacity, y }}>
      <small>{label}</small>
      {value}
    </motion.div>
  );
}
