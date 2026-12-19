import { useRef, useState, Fragment } from "react";
import { ArrowRightLeft, ChevronDown, Eye, ShoppingBag } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { active, type Product } from "./store";

const groups = [
  "Écouteurs",
  "Casques",
  "Nomades",
  "Enceintes",
  "Collection Sonexa",
  ...new Set(
    active
      .map((p) => p.type)
      .filter(
        (t) => !["Écouteurs", "Casques", "Enceintes", "Radios"].includes(t),
      ),
  ),
];
function matches(p: Product, g: string) {
  if (g === "Collection Sonexa") return true;
  if (g === "Nomades") return p.type === "Écouteurs" || [1, 9].includes(p.id);
  return p.type === g;
}
export function Collection({
  open,
  add,
}: {
  open: (p: Product) => void;
  add: (p: Product) => void;
}) {
  const [group, select] = useState("Collection Sonexa");
  const [stock, filter] = useState<boolean[]>([]);
  const [sort, order] = useState("A – Z");
  const [compare, pick] = useState<Product[]>([]);
  const [journal, read] = useState(false);
  const menu = useRef<HTMLDetailsElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const items = active.filter((p) => matches(p, group));
  const shown = items
    .filter((p) => !stock.length || stock.includes(!p.soldOut))
    .sort((a, b) => {
      const alpha = a.name.localeCompare(b.name, "fr");
      return sort === "A – Z"
        ? alpha
        : sort === "Z – A"
          ? -alpha
          : sort === "Prix croissant"
            ? a.price - b.price
            : b.price - a.price;
    });
  return (
    <section
      className="collectionPage"
      onClick={(e) => {
        if (menu.current && !menu.current.contains(e.target as Node))
          menu.current.open = false;
      }}
    >
      <div ref={hero} className="catalogHero">
        <motion.img
          style={reduce ? {} : { y }}
          src="catalogue-0.webp"
          alt="Écouteurs orange dans leur étui"
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <a href="./">Accueil</a>　›　Produits<h1>Tous les produits</h1>
        </motion.div>
      </div>
      <div className="categoryRail">
        {groups.map((g) => {
          const members = active.filter((p) => matches(p, g));
          if (!members.length) return null;
          return (
            <button
              key={g}
              aria-pressed={group === g}
              onClick={() => {
                select(g);
                filter([]);
              }}
            >
              <img
                src={(members.find((p) => p.id >= 4) ?? members[0]).image}
                alt=""
              />
              <span>
                {g}
                <br />
                <small>
                  {members.length} produit{members.length > 1 ? "s" : ""}
                </small>
              </span>
            </button>
          );
        })}
      </div>
      <div className="catalogTools">
        <details
          ref={menu}
          onKeyDown={(e) => {
            if (e.key === "Escape") e.currentTarget.open = false;
          }}
        >
          <summary>
            Disponibilité {stock.length > 0 && "(" + stock.length + ")"}{" "}
            <ChevronDown />
          </summary>
          <div>
            <button onClick={() => filter([])}>
              Réinitialiser · {stock.length}
            </button>
            {[true, false].map((v) => {
              const count = items.filter((p) => !p.soldOut === v).length;
              return (
                <label key={String(v)}>
                  <input
                    type="checkbox"
                    disabled={!count}
                    checked={stock.includes(v)}
                    onChange={() =>
                      filter(
                        stock.includes(v)
                          ? stock.filter((x) => x !== v)
                          : [...stock, v],
                      )
                    }
                  />
                  {v ? "En stock" : "En rupture"}
                  <span>({count})</span>
                </label>
              );
            })}
          </div>
        </details>
        <label>
          Trier par{" "}
          <select
            aria-label="Trier par"
            value={sort}
            onChange={(e) => order(e.target.value)}
          >
            {["A – Z", "Z – A", "Prix croissant", "Prix décroissant"].map(
              (t) => (
                <option key={t}>{t}</option>
              ),
            )}
          </select>
        </label>
      </div>
      <div className="catalogGrid">
        <AnimatePresence initial={false}>
          {shown.map((p, i) => (
            <Fragment key={p.id}>
              <motion.article
                className="itemTile"
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.32 }}
              >
                <a href={"?produit=" + p.id}>
                  <div>
                    <img src={p.image} alt="" />
                  </div>
                  <small>{p.type}</small>
                  <h3>{p.name}</h3>
                  {p.price} € {p.soldOut && " · En rupture"}
                </a>
                <div className="tileTools">
                  <button
                    aria-label={"Aperçu " + p.name}
                    onClick={() => open(p)}
                  >
                    <Eye />
                  </button>
                  <button
                    disabled={p.soldOut}
                    aria-label={"Ajouter " + p.name}
                    onClick={() => add(p)}
                  >
                    <ShoppingBag />
                  </button>
                  <button
                    aria-label={"Comparer " + p.name}
                    aria-pressed={compare.includes(p)}
                    disabled={!compare.includes(p) && compare.length === 3}
                    onClick={() =>
                      pick(
                        compare.includes(p)
                          ? compare.filter((x) => x !== p)
                          : [...compare, p],
                      )
                    }
                  >
                    <ArrowRightLeft />
                  </button>
                </div>
              </motion.article>
              {i === Math.min(1, shown.length - 1) && (
                <motion.button
                  layout
                  className="journal"
                  onClick={() => read(true)}
                >
                  <img src="catalogue-1.webp" alt="" />
                  <span>
                    <small>Le journal</small>La pièce est le dernier instrument
                    à <em>accorder.</em> ↗
                  </span>
                </motion.button>
              )}
            </Fragment>
          ))}
        </AnimatePresence>
      </div>
      {compare.length > 0 && (
        <div className="tray">
          <div className="row">
            <b>Comparer · {compare.length}/3</b>
            <button onClick={() => pick([])}>Effacer ×</button>
          </div>
          <div>
            {compare.map((p) => (
              <div key={p.id}>
                <button onClick={() => open(p)}>{p.name} ↗</button>
                <p>
                  {p.type} · {p.color} · {p.price} €
                </p>
                {p.description}
              </div>
            ))}
          </div>
        </div>
      )}
      {journal && <Journal close={() => read(false)} />}
    </section>
  );
}
function Journal({ close }: { close: () => void }) {
  return (
    <dialog
      className="articleSheet"
      ref={(el) => {
        if (el && !el.open) el.showModal();
      }}
      onCancel={close}
    >
      <button className="close" aria-label="Fermer" onClick={close}>
        ×
      </button>
      <small>Le journal · Sonexa</small>
      <h2>Accorder sa pièce</h2>
      <img src="catalogue-1.webp" alt="Enceinte dans un salon" />
      <p>
        Commencez avec un morceau que vous connaissez par cœur. Placez votre
        enceinte à hauteur d’oreille et écartez-la légèrement du mur.
      </p>
      <p>
        Si les basses couvrent la voix, éloignez-la encore de quelques
        centimètres. Un tapis ou un rideau peut atténuer les réflexions sur les
        surfaces dures.
      </p>
      <p>
        Revenez à votre place habituelle et relancez le même passage. Ne changez
        qu’un élément à la fois.
      </p>
    </dialog>
  );
}
