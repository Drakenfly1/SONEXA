import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { active, products, type Product } from "./store";
type Props = { open: (p: Product) => void };
const models = [
  {
    p: products[4],
    title: "Studio",
    suffix: "référence.",
    kind: "Casque · ANC",
    specs: ["5 Hz – 50 kHz", "50 mm", "40 h", "312 g"],
  },
  {
    p: products[2],
    title: "Sans fil,",
    suffix: "au quotidien.",
    kind: "Intra-auriculaires",
    specs: ["20 Hz – 22 kHz", "10 mm", "24 h avec étui", "5 g par écouteur"],
  },
  {
    p: products[1],
    title: "Basses",
    suffix: "nomades.",
    kind: "Enceinte Bluetooth",
    specs: ["65 Hz – 20 kHz", "2 × 40 mm", "16 h", "620 g"],
  },
].filter((m) => !m.p.archived);
const lines = [
  {
    id: 4,
    type: "Casques",
    label: "Studio",
    title: "Studio",
    suffix: "référence.",
    description:
      "Des casques pour les longues sessions. Un son précis, des coussinets enveloppants et chaque détail du mix à portée d’oreille.",
    use: "Mixage · Mastering · Écoute prolongée",
  },
  {
    id: 5,
    type: "Écouteurs",
    label: "Quotidien",
    title: "Sans fil,",
    suffix: "au quotidien.",
    description:
      "Une bulle de calme dans les transports, de la liberté à l’entraînement. Toute la musique du studio dans un format de poche.",
    use: "Trajets · Sport · Bureau",
  },
  {
    id: 9,
    type: "Enceintes",
    label: "Maison",
    title: "Hi-fi",
    suffix: "à la maison.",
    description:
      "Du salon à la terrasse, des enceintes compactes qui laissent respirer les voix et donnent du corps aux basses.",
    use: "Salon · Cuisine · Terrasse",
  },
];
export function Features({
  open,
  browse,
}: Props & { browse: (type: string) => void }) {
  return (
    <section className="features" id="collection">
      {lines.map((line, i) => (
        <Line key={line.id} line={line} index={i} open={open} browse={browse} />
      ))}
    </section>
  );
}
function Line({
  open,
  browse,
  line,
  index,
}: Props & {
  line: (typeof lines)[number];
  index: number;
  browse: (type: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["13%", "-13%"]);
  const items = active.filter((p) => p.type === line.type);
  const p = items.find((p) => p.id === line.id) ?? items[0];
  if (!p) return null;
  return (
    <div className="feature" ref={ref}>
      <motion.button
        style={reduce ? {} : { y }}
        onClick={() => open(p)}
        aria-label={p.name}
      >
        <img src={p.image} alt={p.name} />
      </motion.button>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.15, once: true }}
        transition={{ duration: 0.65 }}
      >
        <small>
          0{index + 1} / 03 · {line.label}
        </small>
        <h2>
          <em>{line.title}</em> {line.suffix}
        </h2>
        <p>{line.description}</p>
        <dl>
          <dt>À la une</dt>
          <dd>
            {items
              .slice(0, 3)
              .map((p) => p.name)
              .join(" · ")}
          </dd>
          <dt>Pour</dt>
          <dd>{line.use}</dd>
        </dl>
        <div className="row">
          <small>
            {items.length} produit{items.length > 1 ? "s" : ""}
          </small>
          <button className="cta" onClick={() => browse(line.type)}>
            Voir les {line.type.toLowerCase()} ↗
          </button>
        </div>
      </motion.div>
    </div>
  );
}
export function Portrait() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  return (
    <section className="portrait" ref={ref} id="studio">
      <h2>
        Au rythme de <em>Douala.</em>
      </h2>
      <div>
        <motion.img
          style={{ y: reduce ? 0 : y }}
          src="cameroun-1.webp"
          alt="Jeune Camerounaise portant un casque ivoire"
        />
      </div>
    </section>
  );
}
export function Comparison({ open }: Props) {
  if (!models.length) return null;
  return (
    <section className="compare" id="compare">
      <h2>
        Côte <em>à</em> côte.
        <br />À vous de choisir.
      </h2>
      <div>
        <table>
          <thead>
            <tr>
              <td />
              {models.map(({ p, kind }) => (
                <th key={p.id}>
                  <button onClick={() => open(p)}>
                    <img src={p.image} alt="" />
                    {p.name}
                  </button>
                  <small>{kind}</small>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {["Fréquence", "Transducteurs", "Autonomie", "Poids", "Prix"].map(
              (label, i) => (
                <tr key={label}>
                  <th>
                    <small>{label}</small>
                  </th>
                  {models.map(({ p, specs }) => (
                    <td key={p.id}>{specs[i] ?? <b>{p.price} €</b>}</td>
                  ))}
                </tr>
              ),
            )}
            <tr>
              <td />
              {models.map(({ p }) => (
                <td key={p.id}>
                  <button className="cta" onClick={() => open(p)}>
                    Acheter ↗
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
export function Notes() {
  const [sent, setSent] = useState(false);
  return (
    <div className="notes">
      <small>● Lettre mensuelle</small>
      <h2>
        Les nouvelles <em>du studio.</em>
      </h2>
      <p>Nos coups de cœur audio du mois.</p>
      {sent ? (
        <p role="status">Inscription simulée. Aucun e-mail ne sera envoyé.</p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <input
            type="email"
            required
            placeholder="E-mail"
            aria-label="E-mail"
          />
          <button className="cta">S’inscrire</button>
        </form>
      )}
      <i>— L’équipe Sonexa, Douala</i>
    </div>
  );
}
