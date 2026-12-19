import { useState, useRef, useEffect } from "react";
import {
  motion,
  animate,
  useInView,
  useReducedMotion,
  useTransform,
  useScroll,
} from "motion/react";
import { products } from "./store";
const facts = [
  [
    "01",
    "À l’écoute de Douala",
    "Du calme du studio au bruit de la ville, le son se vit partout.",
  ],
  [
    "02",
    "Réparer pour durer",
    "Coussinets, câbles et pièces remplaçables selon les modèles.",
  ],
  [
    "03",
    "Expédier avec soin",
    "Protéger chaque produit et réduire les emballages superflus.",
  ],
  [
    "04",
    "Une sélection resserrée",
    "Peu de références, chacune choisie pour un usage précis.",
  ],
];
export function Principles() {
  return (
    <section className="principles">
      <small>
        La promesse Sonexa <em>04 engagements</em>
      </small>
      <h2>
        Conçu <em>une fois.</em> Pensé pour durer.
      </h2>
      <div>
        {facts.map(([n, t, d], i) => (
          <motion.div
            key={n}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.09, duration: 0.6 }}
          >
            <b>{n}</b>
            <h3>{t}</h3>
            <p>{d}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const show = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!show || reduce) return;
    const control = animate(0, value, {
      duration: 1.45,
      ease: "easeOut",
      onUpdate: (n) => {
        if (ref.current) ref.current.textContent = String(Math.round(n));
      },
    });
    return () => control.stop();
  }, [show, value, reduce]);
  return <span ref={ref}>{reduce ? value : 0}</span>;
}
export { Anatomy, Listening } from "./Technical";
export function Figures() {
  return (
    <section className="figures">
      <h2>
        Entendre la pièce.
        <br />
        Puis la <em>musique.</em>
      </h2>
      <p>Studio Max · Repères techniques</p>
      <div>
        {[
          [50, "mm", "Transducteurs"],
          [40, "h", "Autonomie"],
          [312, "g", "Poids"],
          [50, "kHz", "Fréquence haute"],
        ].map(([v, u, t]) => (
          <div key={t}>
            <b>
              <Counter value={Number(v)} />
              {u}
            </b>
            <p>{t}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Specification({ p }: { p: (typeof products)[number] }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["32%", "-30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
  const reduce = useReducedMotion();
  return (
    <>
      <div className="split">
        <div>
          <small>Sonexa · {p.type}</small>
          <h2>
            Le son <em>en mouvement.</em>
          </h2>
          <p>{p.description}</p>
        </div>
        <img src="cameroun-1.webp" alt="Portrait au casque ivoire" />
      </div>
      <section className="spec" ref={ref}>
        <div>
          <motion.img
            src="vinyles.webp"
            alt="Session d’écoute à Douala"
            style={reduce ? {} : { scale }}
          />
          <motion.div style={reduce ? {} : { y }}>
            <h2>{p.name}</h2>
            {Object.entries({
              Collection: p.type,
              Finition: p.color,
              Prix: p.price + " €",
              ...(p.id === 4
                ? { Transducteurs: "50 mm", Autonomie: "40 h", Poids: "312 g" }
                : {}),
            }).map(([key, v]) => (
              <div className="row" key={key}>
                <small>{key}</small>
                {v}
              </div>
            ))}
            <a href="#purchase">Choisir mon coloris ↑</a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
