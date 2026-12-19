import { useRef, useState } from "react";
import {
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
    title: (
      <>
        Pure <em>Sound</em>
      </>
    ),
  },
  {
    id: 1,
    title: (
      <>
        En <em>liberté</em>
      </>
    ),
  },
  {
    id: 9,
    title: (
      <>
        Basses <em>intenses</em>
      </>
    ),
  },
].filter((s) => !products[s.id].archived);
const ease = [0.22, 0.68, 0.25, 1] as const;
export function Hero({ open }: Open) {
  const [index, setIndex] = useState(0);
  const start = useRef(0);
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ["start start", "end start"],
  });
  const fade = useTransform(scrollYProgress, [0, 0.32], [1, 0]);
  const tilt = useTransform(scrollYProgress, [0, 0.55], [0, 19]);
  const drop = useTransform(scrollYProgress, [0, 0.55], ["0%", "60%"]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const reduce = useReducedMotion();
  if (!slides.length) return null;
  const { id, title } = slides[index];
  function move(d: number) {
    setIndex((i) => (i + d + slides.length) % slides.length);
  }
  return (
    <section
      id="hero"
      ref={hero}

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
            style={{ y: reduce ? 0 : y }}
            initial={{ scale: 1.09 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.1, ease }}
          />
          <div className="copy">
            <motion.div
              style={reduce ? {} : { opacity: fade }}
              initial={{ y: 26 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease }}
            >
              <small>Sonexa &nbsp; / &nbsp; {products[id].name}</small>
              <p>Une écoute immersive, jusque dans les moindres détails.</p>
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
            <motion.span style={reduce ? {} : { rotate: tilt, y: drop }}>
              {title}
            </motion.span>
          </motion.h1>
        </motion.div>
      </AnimatePresence>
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
    </section>
  );
}

export function Selection({
  open,
  add,
  browse,
}: Open & { add: (p: Product) => void; browse: () => void }) {
  const reduce = useReducedMotion();
  return (
    <section id="shop">
      <div className="row">
        <div>
          <small>La collection · 2026</small>
          <h2>
            Les <em>incontournables</em>
          </h2>
        </div>
        <button onClick={browse}>
          Tout voir <ArrowUpRight className="arrow" />
        </button>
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
                  <span>{p.price} €</span>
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
  const scale = useTransform(
    progress,
    [0, 0.36, 0.72, 1],
    [0.64, 1.04, 1.2, 0.9],
  );
  const rotate = useTransform(progress, [0, 0.55, 1], [-26, 12, 0]);
  const x = useTransform(progress, [0, 0.48, 1], ["0%", "0%", "-22%"]);
  const bg = useTransform(
    progress,
    [0, 0.39, 0.81, 1],
    ["#090913", "#090913", "#ffffff", "#ffffff"],
  );
  const first = useTransform(progress, [0, 0.2, 0.37, 0.48], [0, 1, 1, 0]);
  const last = useTransform(progress, [0.7, 0.94], [0, 1]);
  const lift = useTransform(progress, [0.68, 1], [50, 0]);
  const p = products[4];
  if (p.archived) return null;
  return (
    <section ref={ref} className="story">
      <motion.div
        className="studio"
        style={{ backgroundColor: reduce ? "white" : bg }}
      >
        <motion.img
          src={p.image}
          alt={p.name}
          style={reduce ? {} : { scale, rotate, x }}
        />
        {!reduce && (
          <motion.div className="details" style={{ opacity: first }}>
            <span>01 / Audio spatial</span>
            <span className="tech">50 mm · 312 g</span>
            <span>02 / Réduction de bruit</span>
          </motion.div>
        )}
        <motion.div
          className="pitch"
          style={reduce ? {} : { opacity: last, y: lift }}
        >
          <small>{p.name}</small>
          <h2>
            <em>Studio</em> référence.
          </h2>
          <p>{p.description}</p>
          <button className="cta" onClick={() => open(p)}>
            Explorer {p.name} · {p.price} €
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
