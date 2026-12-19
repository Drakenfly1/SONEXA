import { Collection } from "./Collection";
import { ProductPanel, Cover } from "./Product";
import {
  Principles,
  Anatomy,
  Figures,
  Listening,
  Specification,
} from "./Scenes";

import { Admin } from "./Admin";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import { Heart, Menu, Search, ShoppingBag } from "lucide-react";
import {
  products,
  active,
  load,
  lineKey,
  summary,
  type Product,
} from "./store";
import { Hero, Selection, Story } from "./Showcase";
import "@fontsource-variable/manrope";
import "./style.css";
import "./theme.css";
import "./effects.css";
import "./collection.css";
import "./catalogue.css";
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
          key={p.id + "-" + p.color}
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
  function dismiss() {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      close();
      return;
    }
    el.animate(
      [
        { opacity: 1 },
        {
          opacity: 0,
          transform: el.querySelector(".quick")
            ? "scale(.975)"
            : "translateX(36px)",
        },
      ],
      { duration: 165, easing: "ease-in", fill: "forwards" },
    ).onfinish = close;
  }
  useEffect(() => {
    ref.current?.showModal();
    ref.current?.scrollTo(0, 0);
  }, [title]);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        dismiss();
      }}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        if (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        )
          dismiss();
      }}
    >
      <button aria-label="Fermer" className="close" onClick={dismiss}>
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
  useEffect(() => {
    const src = "https://ia.housedev.fr/widget.js";
    if (document.querySelector(`script[src="${src}"]`)) return;

    const widget = document.createElement("script");
    widget.src = src;
    widget.dataset.agent = "ag_57ca414793a7a544307ed15f";
    widget.async = true;
    document.body.appendChild(widget);
  }, []);

  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const top = window.scrollY;
      if (Math.abs(top - last) < 6 && top > 80) return;
      header.current?.classList.toggle("away", top > 80 && top > last);
      last = top;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [view, set] = useState<View>(null);
  const [category, setCategory] = useState("");
  const [store, update] = useState(load);
  const { bag, likes, orders } = store;
  useEffect(() => {
    localStorage.setItem("sonexa", JSON.stringify(store));
  }, [store]);
  const [direct, buy] = useState<Record<string, number> | null>(null);
  const order = summary(view === "Livraison" && direct ? direct : bag);
  const catalogue = new URLSearchParams(location.search).has("catalogue");
  const page = active.find(
    (p) => String(p.id) === new URLSearchParams(location.search).get("produit"),
  );
  function panel(product: Product, full = false) {
    return (
      <ProductPanel
        key={product.id}
        full={full}
        p={product}
        liked={likes.includes(product.id)}
        like={() =>
          update({
            ...store,
            likes: likes.includes(product.id)
              ? likes.filter((i) => i !== product.id)
              : [...likes, product.id],
          })
        }
        purchase={(q, v, now) => {
          if (now) {
            buy({ [lineKey(product.id, v)]: q });
            set("Livraison");
          } else change(product, q, v);
        }}
      />
    );
  }
  const { total, shipping, items } = order;
  function browse(type = "") {
    setCategory(type);
    set("Boutique");
  }
  function change(p: Product, d = 1, v = 0) {
    if (p.soldOut) return;
    const id = lineKey(p.id, v);
    update({
      ...store,
      bag: { ...bag, [id]: Math.max(0, (bag[id] || 0) + d) },
    });
    set("Mon panier");
  }
  const p = typeof view === "object" ? view : null;
  return (
    <>
      <header ref={header}>
        <nav>
          <a href="?catalogue">Boutique</a>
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
        {catalogue ? (
          <Collection open={set} add={change} />
        ) : (
          <>
            {page ? (
              <>
                <Cover p={page} />
                {panel(page, true)}
                <Specification p={page} />
                {page.id === 4 && (
                  <>
                    <Anatomy />
                    <Listening />
                    <Figures />
                  </>
                )}
              </>
            ) : (
              <>
                <Hero open={set} />
                <Features open={set} browse={browse} />
                <Principles />
                <Story open={set} />
              </>
            )}

            <Selection open={set} add={change} />
            {!page && (
              <>
                {!products[4].archived && <Figures />}
                <Portrait />
                <Anatomy />
                <Listening />
              </>
            )}
            <Comparison open={set} />
          </>
        )}
        <section className="subscribe">
          <Notes />
        </section>
      </main>
      <footer>
        <Notes />
        <div>
          <small>Boutique</small>
          <a href="?catalogue">Tous les produits</a>
          {["Enceintes", "Écouteurs", "Casques"].map((t) => (
            <button key={t} onClick={() => browse(t)}>
              {t}
            </button>
          ))}
        </div>
        <div>
          <small>Découvrir</small>
          <a href="./#collection">Collection</a>
          <a href="./#studio">Le studio</a>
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
          close={() => {
            buy(null);
            set(null);
          }}
        >
          {view === "Boutique" && (
            <>
              <a className="line" href="?catalogue">
                Tous les produits ↗
              </a>
              <Catalog initial={category} open={set} />
            </>
          )}
          {view === "Mes favoris" && (
            <List
              items={active.filter((i) => likes.includes(i.id))}
              open={set}
            />
          )}
          {p && panel(p)}{" "}
          {view === "Mon panier" &&
            (items.length ? (
              <>
                {items.map((i) => (
                  <div key={i.key} className="line">
                    <img style={{ filter: i.filter }} src={i.image} alt="" />
                    <span>
                      {i.name} · {i.color}
                      <br />
                      <button
                        aria-label="Diminuer"
                        onClick={() => change(i, -1, i.variant)}
                      >
                        −
                      </button>
                      {i.q}
                      <button
                        aria-label="Augmenter"
                        onClick={() => change(i, 1, i.variant)}
                      >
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
              <p>
                {items
                  .map((i) => i.q + " × " + i.name + " · " + i.color)
                  .join(" · ")}
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  update({
                    ...store,
                    orders: [order, ...orders],
                    bag: direct ? bag : {},
                  });
                  buy(null);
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
              <button
                onClick={() => {
                  buy(null);
                  set("Mon panier");
                }}
              >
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
