import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { products, type Product } from "./store";

type Open = { open: (product: Product) => void };
const slides = [
  {
    id: 4,
    title: (
      <>
        Le son à<br />
        l’état pur.
      </>
    ),
    color: "#c6bbb5",
  },
  {
    id: 1,
    title: (
      <>
        Le son en
        <br />
        liberté.
      </>
    ),
    color: "#dbd9d2",
  },
  {
    id: 3,
    title: (
      <>
        Le charme
        <br />
        analogique.
      </>
    ),
    color: "#d3dbce",
  },
];
const ease = [0.22, 0.68, 0.25, 1] as const;
export function Hero({ open }: Open) {
  const [index, setIndex] = useState(0);
  const start = useRef(0);
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const reduce = useReducedMotion();
  const { id, title, color } = slides[index];
  function move(d: number) {
    setIndex((i) => (i + d + slides.length) % slides.length);
  }
  return (
    <section
      id="hero"
      ref={hero}
      style={{ background: color }}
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
            className={index ? "photo alt" : "photo"}
            src={id + ".webp"}
            alt={products[id].name}
            style={{ y: reduce ? 0 : y }}
            initial={{ scale: 1.09 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.1, ease }}
          />
          <div className="copy">
            <motion.div
              initial={{ y: 26 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease }}
            >
              <small>Sonexa &nbsp; / &nbsp; {products[id].name}</small>
              <h1>{title}</h1>
              <button className="cta" onClick={() => open(products[id])}>
                Découvrir <ArrowUpRight className="arrow" />
              </button>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="controls">
        <button aria-label="Précédent" onClick={() => move(-1)}>
          <ArrowLeft />
        </button>
        <span aria-live="polite">0{index + 1} / 03</span>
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
        <h2>Les incontournables</h2>
        <button onClick={browse}>
          Tout voir <ArrowUpRight className="arrow" />
        </button>
      </div>
      <div id="grid">
        {products.slice(0, 4).map((p) => (
          <motion.div
            className="card"
            key={p.id}
            initial={reduce ? false : { opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65, delay: p.id * 0.075, ease }}
          >
            <button onClick={() => open(p)}>
              <span className="frame">
                <img src={p.id + ".webp"} alt={p.color} />
              </span>
              <span className="row">
                {p.name}
                <span>{p.price} €</span>
              </span>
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
  const scale = useTransform(progress, [0, 0.48, 1], [1.85, 1.28, 1]);
  const rotate = useTransform(progress, [0, 1], [-8, 0]);
  const first = useTransform(progress, [0, 0.17, 0.36, 0.52], [0, 1, 1, 0]);
  const lift = useTransform(progress, [0, 0.52], [50, -30]);
  const second = useTransform(progress, [0.51, 0.79], [0, 1]);
  const rise = useTransform(progress, [0.51, 0.85], [45, 0]);
  return (
    <section ref={ref} className="story" aria-label="Studio Max">
      <div className="stage">
        <motion.img
          src="4.webp"
          alt="Studio Max graphite"
          style={reduce ? {} : { scale, rotate }}
        />
        {!reduce && (
          <motion.div className="intro" style={{ opacity: first, y: lift }}>
            <small>Studio Max</small>
            <h2>
              Le silence,
              <br />à la demande.
            </h2>
            <p>Réduction de bruit active</p>
          </motion.div>
        )}
        <motion.div style={reduce ? {} : { opacity: second, y: rise }}>
          <small>Studio Max</small>
          <h2>
            Au cœur
            <br />
            du son.
          </h2>
          <p>
            Audio spatial et réduction de bruit active.
            <br />
            Jusqu’à 40 heures d’écoute.
          </p>
          <button className="cta" onClick={() => open(products[4])}>
            Explorer Studio Max
          </button>
        </motion.div>
        {!reduce && (
          <motion.span className="progress" style={{ scaleX: progress }} />
        )}
      </div>
    </section>
  );
}
