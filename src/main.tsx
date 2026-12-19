import { Admin } from "./Admin";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import { Heart, Menu, Search, ShoppingBag } from "lucide-react";
import { products, active, load, summary, type Product } from "./store";
import { Hero, Selection, Story } from "./Showcase";
import "@fontsource-variable/manrope";
import "./style.css";
import "./theme.css";
import { Features, Portrait, Comparison, Notes } from "./Editorial";

type View =
  | "Boutique"
  | "Mes favoris"
  | "Mon panier"
  | "Livraison"
  | "Commande simulée"
  | "Mes commandes"
  | "Livraison et retours"
  | Product
  | null;
type Open = (product: Product) => void;

function List({ items, open }: { items: Product[]; open: Open }) {
  return items.length ? (
    <>
      {items.map((p) => (
        <button
          key={p.id}
          className="line"
          disabled={products[p.id]?.archived}
          onClick={() => open(products[p.id])}
        >
          <img src={p.image ?? p.id + ".webp"} alt="" />
          <span>
            {p.name}
            <br />
            {p.color}
          </span>
          {p.price} €
        </button>
      ))}
    </>
  ) : (
    <p>Aucun article.</p>
  );
}
const normalize = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
function Catalog({ initial, open }: { initial: string; open: Open }) {
  const [type, setType] = useState(initial);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState(0);
  const items = active
    .filter(
      (p) =>
        (!type || type === p.type) &&
        normalize([p.name, p.type, p.color].join(" ")).includes(
          normalize(query.trim()),
        ),
    )
    .sort((a, b) => sort * (a.price - b.price));
  return (
    <>
      <input
        autoFocus
        type="search"
        placeholder="Rechercher un produit"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <select
        aria-label="Catégorie"
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="">Toutes les catégories</option>
        {[...new Set(active.map((p) => p.type))].map((t) => (
          <option key={t}>{t}</option>
        ))}
      </select>
      <select
        aria-label="Tri"
        onChange={(e) => setSort(Number(e.target.value))}
      >
        <option value="0">Sélection</option>
        <option value="1">Prix croissant</option>
        <option value="-1">Prix décroissant</option>
      </select>
      <List items={items} open={open} />
    </>
  );
}

function Drawer({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
    ref.current?.scrollTo(0, 0);
  }, [title]);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.clientX < e.currentTarget.getBoundingClientRect().left) close();
      }}
    >
      <button aria-label="Fermer" className="close" onClick={close}>
        ×
      </button>
      <article>
        <h2>{title}</h2>
        {children}
      </article>
    </dialog>
  );
}
function App() {
  const [view, set] = useState<View>(null);
  const [category, setCategory] = useState("");
  const [store, update] = useState(load);
  const { bag, likes, orders } = store;
  useEffect(() => {
    localStorage.setItem("sonexa", JSON.stringify(store));
  }, [store]);
  const order = summary(bag);
  const { total, shipping, items } = order;
  function browse(type = "") {
    setCategory(type);
    set("Boutique");
  }
  function change(p: Product, d = 1) {
    update({
      ...store,
      bag: { ...bag, [p.id]: Math.max(0, (bag[p.id] || 0) + d) },
    });
    set("Mon panier");
  }
  const p = typeof view === "object" ? view : null;
  return (
    <>
      <header>
        <nav>
          <button onClick={() => browse()}>Boutique ⌄</button>
          {["Casques", "Écouteurs", "Enceintes"].map((t) => (
            <button key={t} onClick={() => browse(t)}>
              {t}
            </button>
          ))}
        </nav>
        <button className="mobile" aria-label="Menu" onClick={() => browse()}>
          <Menu />
        </button>
        <a className="logo" href="./">
          SONEXA
        </a>
        <div className="tools">
          <button aria-label="Recherche" onClick={() => browse()}>
            <Search />
          </button>
          <button aria-label="Favoris" onClick={() => set("Mes favoris")}>
            <Heart />
          </button>
          <button aria-label="Panier" onClick={() => set("Mon panier")}>
            <ShoppingBag />
            <b>{items.reduce((s, i) => s + i.q, 0)}</b>
          </button>
        </div>
      </header>
      <main>
        <Hero open={set} />
        <Features open={set} />
        <Story open={set} />
        <Portrait />
        <Selection open={set} add={change} browse={browse} />
        <Comparison open={set} />
      </main>
      <footer>
        <Notes />
        <div>
          <small>Boutique</small>
          <button onClick={() => browse()}>Tous les produits</button>
          {["Enceintes", "Écouteurs", "Casques"].map((t) => (
            <button key={t} onClick={() => browse(t)}>
              {t}
            </button>
          ))}
        </div>
        <div>
          <small>Découvrir</small>
          <a href="#collection">Collection</a>
          <a href="#studio">Le studio</a>
          <a href="#compare">Comparer</a>
        </div>
        <div>
          <small>Assistance</small>
          <button onClick={() => set("Livraison et retours")}>
            Livraison et retours
          </button>
          <button onClick={() => set("Mes commandes")}>Mes commandes</button>
          <a href="?admin">Administration</a>
        </div>
        <div className="signature">
          Sonexa<em>sound</em>
        </div>
      </footer>
      {view && (
        <Drawer
          title={typeof view === "string" ? view : view.name}
          close={() => set(null)}
        >
          {view === "Boutique" && <Catalog initial={category} open={set} />}
          {view === "Mes favoris" && (
            <List
              items={active.filter((i) => likes.includes(i.id))}
              open={set}
            />
          )}
          {p && (
            <>
              <span className="frame">
                <img
                  className="previewProduct"
                  src={p.image ?? p.id + ".webp"}
                  alt={p.name}
                />
              </span>
              <div className="row">
                {p.color}
                <strong>{p.price} €</strong>
              </div>
              <p>{p.description}</p>
              <button className="cta" onClick={() => change(p)}>
                Ajouter au panier
              </button>
              <button
                className="line"
                onClick={() =>
                  update({
                    ...store,
                    likes: likes.includes(p.id)
                      ? likes.filter((id) => id !== p.id)
                      : [...likes, p.id],
                  })
                }
              >
                {likes.includes(p.id)
                  ? "♥ Retirer des favoris"
                  : "♡ Ajouter aux favoris"}
              </button>
              <button className="line" onClick={() => browse()}>
                Tous les produits →
              </button>
            </>
          )}
          {view === "Mon panier" &&
            (items.length ? (
              <>
                {items.map((i) => (
                  <div key={i.id} className="line">
                    <img src={i.image} alt="" />
                    <span>
                      {i.name}
                      <br />
                      <button
                        aria-label="Diminuer"
                        onClick={() => change(i, -1)}
                      >
                        −
                      </button>
                      {i.q}
                      <button aria-label="Augmenter" onClick={() => change(i)}>
                        +
                      </button>
                    </span>
                    {i.price * i.q} €
                  </div>
                ))}
                <p>
                  Livraison standard · {shipping ? shipping + " €" : "offerte"}
                </p>
                <button className="cta" onClick={() => set("Livraison")}>
                  Commander · {total} €
                </button>
              </>
            ) : (
              <>
                <p>Votre panier est vide.</p>
                <button className="cta" onClick={() => browse()}>
                  Explorer la boutique
                </button>
              </>
            ))}
          {view === "Livraison" && (
            <>
              <p>{items.map((i) => i.q + " × " + i.name).join(" · ")}</p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  update({ ...store, orders: [order, ...orders], bag: {} });
                  set("Commande simulée");
                }}
              >
                <input required type="email" placeholder="E-mail" />
                <input required placeholder="Nom et prénom" />
                <input required placeholder="Adresse" />
                <input required pattern="[0-9]{5}" placeholder="Code postal" />
                <input required placeholder="Ville" />
                <p>
                  France métropolitaine · Démonstration sans paiement ni
                  expédition. Utilisez des données fictives.
                </p>
                <button className="cta">Simuler la commande · {total} €</button>
              </form>
              <button onClick={() => set("Mon panier")}>
                Retour au panier
              </button>
            </>
          )}
          {view === "Commande simulée" && (
            <>
              <p>Aucun débit effectué.</p>
              <button className="cta" onClick={() => set("Mes commandes")}>
                Mes commandes
              </button>
            </>
          )}
          {view === "Mes commandes" &&
            (orders.length ? (
              orders.map((o, k) => (
                <div key={k}>
                  <p>
                    Simulation · {o.total} € · {o.status ?? "Reçue"}
                  </p>
                  <List
                    open={set}
                    items={o.items.map((i) => ({
                      ...i,
                      name: i.q + " × " + i.name,
                      price: i.price * i.q,
                    }))}
                  />
                </div>
              ))
            ) : (
              <p>Aucune commande sur cet appareil.</p>
            ))}
          {view === "Livraison et retours" && (
            <p>
              Conditions de démonstration pour la France métropolitaine.
              Livraison standard à 5 €, offerte dès 100 €. Retours sous 30
              jours.
            </p>
          )}
        </Drawer>
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <MotionConfig reducedMotion="user">
    {new URLSearchParams(location.search).has("admin") ? <Admin /> : <App />}
  </MotionConfig>,
);
