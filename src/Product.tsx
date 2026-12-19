import { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { finishes, type Product } from "./store";
import { Check, Heart } from "lucide-react";

type Props = {
  p: Product;
  full?: boolean;
  liked: boolean;
  like: () => void;
  purchase: (q: number, variant: number, direct: boolean) => void;
};
const views = ["Original", "Carbone", "Bleu acier", "Gros plan", "Détail"];
export function ProductPanel({ p, full, liked, like, purchase }: Props) {
  const colors = finishes(p);
  const params = new URLSearchParams(location.search);
  const [variant, select] = useState(
    full && ["1", "2"].includes(params.get("v") || "")
      ? Number(params.get("v"))
      : 0,
  );
  const [view, setView] = useState(variant);
  const [qty, setQty] = useState(1);
  const start = useRef(0);
  function choose(i: number) {
    setView(i);
    if (i < 3) select(i);
  }
  const reduced = useReducedMotion();
  function image(i: number) {
    return (
      <img
        src={p.image}
        alt={p.name + " · " + (colors[i]?.color ?? views[i])}
        style={{
          filter: colors[i]?.filter ?? colors[variant].filter,
          transform:
            i === 3
              ? "scale(1.8) translateY(10%)"
              : i === 4
                ? "scale(2.3) translate(-12%,-15%)"
                : "none",
        }}
      />
    );
  }
  return (
    <div className={"productPanel " + (full ? "full" : "quick")}>
      <section className="gallery">
        <div
          className="display"
          onTouchStart={(e) => (start.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const d = start.current - e.changedTouches[0].clientX;
            if (Math.abs(d) > 50) choose((view + (d > 0 ? 1 : 4)) % 5);
          }}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={view}
              initial={{ opacity: 0, scale: 0.93 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: reduced ? 0 : 0.38 }}
            >
              {image(view)}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="thumbs">
          {views.map((v, i) => (
            <button
              key={v}
              aria-label={colors[i]?.color ?? v}
              aria-pressed={i === view}
              onClick={() => choose(i)}
            >
              {image(i)}
              {i === view && <Check />}
            </button>
          ))}
        </div>
        {full &&
          [3, 4].map((i) => (
            <div className="macro" key={i}>
              {image(i)}
            </div>
          ))}
      </section>
      <section id={full ? "purchase" : undefined} className="purchase">
        <small>Sonexa / {p.type}</small>
        <h2>{p.name}</h2>
        <strong>{p.price} €</strong>
        <p>Taxes comprises</p>
        <p>{p.description}</p>
        <div className="swatches">
          <small>Coloris · {colors[variant].color}</small>
          {colors.map(({ color, hex }, i) => (
            <button
              key={i}
              title={color}
              aria-label={"Coloris " + color}
              aria-pressed={i === variant}
              style={{ background: hex }}
              onClick={() => choose(i)}
            />
          ))}
        </div>
        {p.soldOut ? (
          <p role="status">En rupture de stock</p>
        ) : (
          <>
            <div className="buy">
              <div>
                <button
                  aria-label="Retirer une unité"
                  disabled={qty === 1}
                  onClick={() => setQty(qty - 1)}
                >
                  −
                </button>
                <output>{qty}</output>
                <button
                  aria-label="Ajouter une unité"
                  onClick={() => setQty(qty + 1)}
                >
                  +
                </button>
              </div>
              <button
                className="cta"
                onClick={() => purchase(qty, variant, false)}
              >
                Ajouter au panier · {qty * p.price} €
              </button>
            </div>
            <button
              className="instant"
              onClick={() => purchase(qty, variant, true)}
            >
              Acheter maintenant
            </button>
          </>
        )}
        <div className="more">
          <button
            onClick={like}
            aria-label={liked ? "Retirer des favoris" : "Ajouter aux favoris"}
          >
            <Heart fill={liked ? "currentColor" : "none"} />{" "}
            {liked ? "En favoris" : "Favoris"}
          </button>
          {!full && (
            <a href={"?produit=" + p.id + "&v=" + variant}>Fiche complète ↗</a>
          )}
        </div>
        {full && (
          <>
            <details>
              <summary>Livraison et retours</summary>
              <p>
                Livraison standard à 5 €, offerte dès 100 €. Retours sous 30
                jours en France métropolitaine.
              </p>
            </details>
            <details>
              <summary>Caractéristiques</summary>
              <p>
                {p.type} · {colors[variant].color} · {p.description}
              </p>
            </details>
          </>
        )}
      </section>
    </div>
  );
}

export function Cover({ p }: { p: Product }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const reduce = useReducedMotion();
  return (
    <section className="cover" ref={ref}>
      <motion.img style={{ y: reduce ? 0 : y }} src={p.image} alt="" />
      <h2>{p.name}</h2>
    </section>
  );
}
