import { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { products } from "./store";

const parts = [
  {
    name: "Arceau",
    x: 50,
    y: 9,
    title: "Arceau rembourré",
    text: "La bande souple répartit le poids sur le sommet du crâne.",
  },
  {
    name: "Transducteur",
    x: 72,
    y: 59,
    title: "Transducteur de 50 mm",
    text: "La membrane restitue les graves et les nuances des voix.",
  },
  {
    name: "ANC",
    x: 81,
    y: 71,
    title: "Réduction active du bruit",
    text: "Les micros captent les sons ambiants pour atténuer les bruits continus.",
  },
  {
    name: "Coussinet",
    x: 32,
    y: 75,
    title: "Mousse à mémoire de forme",
    text: "Le coussinet épouse le contour de l’oreille et limite les fuites sonores.",
  },
];
export function Anatomy() {
  const [hover, setHover] = useState<number | null>(null);
  const [locked, setLocked] = useState<number | null>(null);
  const selected = hover ?? locked;
  const [brief, read] = useState(false);
  if (products[4].archived) return null;
  return (
    <section
      className="blueprint"
      id="anatomie"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setLocked(null);
          setHover(null);
        }
      }}
    >
      <div>
        <small>04 / Anatomie · Studio Max</small>
        <h2>
          Se faire <em>oublier.</em>
        </h2>
        <p>
          Quatre éléments pour une écoute sans distraction. Du métal pour la
          structure, une membrane de 50 mm pour le son et de la mousse au
          contact de la peau.
        </p>
        <button aria-expanded={brief} onClick={() => read(!brief)}>
          Lire les notes techniques {brief ? "−" : "↗"}
        </button>
        <AnimatePresence>
          {brief && (
            <motion.dl
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
            >
              {parts.map((p) => (
                <div key={p.name}>
                  <dt>{p.title}</dt>
                  <dd>{p.text}</dd>
                </div>
              ))}
            </motion.dl>
          )}
        </AnimatePresence>
      </div>
      <div className="diagram">
        <div className="pins">
          <img src="studio-0.webp" alt="Studio Max vu de face" />
          {parts.map(({ name, x, y, title, text }, i) => (
            <div
              className={"point point" + i}
              key={name}
              style={{ left: x + "%", top: y + "%" }}
              onMouseLeave={() => setHover(null)}
            >
              <button
                aria-label={name}
                aria-expanded={selected === i}
                aria-describedby={selected === i ? "tip" + i : undefined}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setHover(i);
                }}
                onFocus={(e) => {
                  if (e.target.matches(":focus-visible")) setHover(i);
                }}
                onBlur={() => {
                  setHover(null);
                  setLocked(null);
                }}
                onClick={() => {
                  setHover(null);
                  setLocked(locked === i ? null : i);
                }}
              >
                <span>{name}</span>
              </button>
              <AnimatePresence>
                {selected === i && (
                  <motion.div
                    role="tooltip"
                    id={"tip" + i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <strong>{title}</strong>
                    {text}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Listening() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: t } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const angle = useTransform(
    t,
    [0, 0.23, 0.42, 0.62, 1],
    [0, -42, -90, -180, -180],
  );
  const size = useTransform(t, [0, 0.42, 0.62, 1], [0.31, 0.31, 1.01, 1.01]);
  const dim = useTransform(t, [0.65, 0.88], [0, 0.75]);
  const opacity = useTransform(t, [0.69, 0.88], [0, 1]);
  const y = useTransform(t, [0.67, 0.95], ["65%", "0%"]);
  return (
    <>
      <section className="field">
        <img src="studio-1.webp" alt="Ingénieur du son camerounais au casque" />
        <div>
          <small>Notes de studio · Douala</small>
          <h2>
            La pièce nous apprend ce que le matériel ne dit pas. Dans 12 m²,
            chaque reflet du son compte.
          </h2>
          <a href="#session">Dans la salle d’écoute ↓</a>
        </div>
      </section>
      <section ref={ref} className="flipTrack" id="session">
        <div className="flipStage">
          <motion.div
            className="turn"
            style={reduce ? { rotateY: 180 } : { rotateY: angle, scale: size }}
          >
            <img src="vinyles.webp" alt="Séance d’écoute à Douala" />
            <img src="cameroun-1.webp" alt="Auditrice au casque ivoire" />
          </motion.div>
          <motion.div
            className="veil"
            style={{ opacity: reduce ? 0.72 : dim }}
          />
          <motion.div
            className="statement"
            style={reduce ? {} : { opacity, y }}
          >
            <small>Studio Max · Salle d’écoute</small>
            <h2>
              Appuyez sur lecture.
              <br />
              La pièce <em>disparaît.</em>
            </h2>
            <p>
              Le souffle du ventilateur, le bruit de la rue, la résonance des
              murs s’estompent. Il reste votre morceau, tel qu’il a été mixé.
            </p>
          </motion.div>
        </div>
      </section>
      <div className="ticker">
        <div>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} aria-hidden={i !== 0}>
              ✦　De 5 Hz à 50 kHz　✦　Sonexa Studio　✦　La musique,{" "}
              <i>telle qu’elle a été mixée.</i>　
            </span>
          ))}
        </div>
      </div>
      <section className="network">
        <small>En rotation</small>
        <h2>
          Les villes au rythme du <em>Cameroun.</em>
        </h2>
        <p>Du studio de quartier à la scène, une même passion pour le son.</p>
        <div className="rings">
          <b>◎</b>
          {[
            ["Douala", "Bafoussam", "Garoua", "Kribi", "Yaoundé", "Bamenda"],
            ["Limbe", "Maroua", "Bertoua", "Edéa"],
          ].map((cities, k) => (
            <div className="ring" key={k}>
              {cities.map((city, i) => (
                <div
                  key={city}
                  style={{ rotate: (i * 360) / cities.length + "deg" }}
                >
                  <span style={{ rotate: (-i * 360) / cities.length + "deg" }}>
                    <i>{city}</i>
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
