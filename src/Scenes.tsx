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
export function Anatomy() {
  const [selected, choose] = useState(0);
  const parts = [
    ["Arceau", "Un bandeau souple répartit la pression sur le crâne.", 51, 13],
    ["Coque", "Une finition métallique qui capte la lumière.", 68, 66],
    ["Coussinets", "Une enveloppe rembourrée autour de l’oreille.", 30, 64],
  ] as const;
  if (products[4].archived) return null;
  return (
    <section className="anatomy" id="anatomie">
      <div>
        <small>Studio Max / Anatomie</small>
        <h2>
          Se faire <em>oublier.</em>
        </h2>
        <motion.div
          key={selected}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h3>{parts[selected][0]}</h3>
          <p>{parts[selected][1]}</p>
        </motion.div>
        <a href="?produit=4">Explorer le casque ↗</a>
      </div>
      <div className="pins">
        <img src={products[4].image} alt="Studio Max" />
        {parts.map(([name, , x, y], i) => (
          <button
            key={name}
            aria-label={name}
            aria-pressed={selected === i}
            onClick={() => choose(i)}
            onMouseEnter={() => choose(i)}
            onFocus={() => choose(i)}
            style={{ left: x + "%", top: y + "%" }}
          >
            +
          </button>
        ))}
      </div>
    </section>
  );
}
export function Listening() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [
      "circle(3% at 50% 50%)",
      "circle(75% at 50% 50%)",
      "circle(85% at 50% 50%)",
    ],
  );
  return (
    <>
      <section ref={ref} className="listening">
        <motion.img
          style={reduce ? {} : { clipPath }}
          src="vinyles.webp"
          alt="Auditrice dans une boutique de disques à Douala"
        />
        <div>
          <small>Douala · Session 01</small>
          <h2>
            Appuyez sur lecture.
            <br />
            La pièce <em>disparaît.</em>
          </h2>
        </div>
      </section>
      <div className="ticker">
        <div>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} aria-hidden={i !== 0}>
              ✦ &nbsp; Sonexa Studio &nbsp; ✦ &nbsp; Douala &nbsp; ✦ &nbsp; La
              musique <i>avant tout.</i> &nbsp;{" "}
            </span>
          ))}
        </div>
      </div>
      <section className="orbit">
        <h2>
          Les villes au rythme du <em>Cameroun.</em>
        </h2>
        <div>
          {[
            "Douala",
            "Yaoundé",
            "Bafoussam",
            "Kribi",
            "Garoua",
            "Bamenda",
            "Limbe",
            "Maroua",
          ].map((c, i) => (
            <span
              key={c}
              style={{
                left: 50 + 38 * Math.sin((i * Math.PI) / 4) + "%",
                top: 50 + 38 * Math.cos((i * Math.PI) / 4) + "%",
                animationDelay: -i * 0.6 + "s",
              }}
            >
              {c}
            </span>
          ))}
          <b>◎</b>
        </div>
      </section>
    </>
  );
}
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
