import { useState } from "react";
import { products, load, type Product } from "./store";

export function Admin() {
  const [catalog, setCatalog] = useState(products);
  const [store, setStore] = useState(load);
  const [orders, tab] = useState(false);
  const [edit, setEdit] = useState<Product>();
  function save(product: Product) {
    const next = catalog.slice();
    next[product.id] = product;
    localStorage.setItem("catalog-v1", JSON.stringify(next));
    setCatalog(next);
    setEdit(undefined);
  }
  return (
    <main className="admin">
      <div className="row">
        <a href="./" className="logo">
          SONEXA
        </a>
        <a href="./">Voir la boutique ↗</a>
      </div>
      <h2>Tableau de bord</h2>
      <p>Démo locale · Données de ce navigateur uniquement</p>
      <div className="metrics">
        <div>
          En ligne<strong>{catalog.filter((p) => !p.archived).length}</strong>
        </div>
        <div>
          À traiter
          <strong>
            {
              store.orders.filter((o) => !o.status || o.status === "Reçue")
                .length
            }
          </strong>
        </div>
        <div>
          Ventes simulées
          <strong>
            {store.orders
              .filter((o) => o.status !== "Annulée")
              .reduce((s, o) => s + o.total, 0)}{" "}
            €
          </strong>
        </div>
      </div>
      <div className="row">
        <button
          className={!orders ? "cta" : ""}
          onClick={() => {
            tab(false);
            setEdit(undefined);
          }}
        >
          Produits
        </button>
        <button className={orders ? "cta" : ""} onClick={() => tab(true)}>
          Commandes ({store.orders.length})
        </button>
      </div>
      {orders ? (
        <>
          {!store.orders.length && <p>Aucune commande</p>}
          {store.orders.map((order, index) => (
            <section key={index}>
              <h3>
                Commande #{store.orders.length - index} · {order.total} €
              </h3>
              {order.items.map((item) => (
                <p key={item.key ?? item.id}>
                  {item.q} × {item.name} · {item.color} · {item.price * item.q}{" "}
                  €
                </p>
              ))}
              Livraison · {order.shipping} €
              <select
                aria-label="Statut"
                value={order.status ?? "Reçue"}
                onChange={(e) => {
                  const next = {
                    ...store,
                    orders: store.orders.map((o, i) =>
                      i === index ? { ...o, status: e.target.value } : o,
                    ),
                  };
                  localStorage.setItem("sonexa", JSON.stringify(next));
                  setStore(next);
                }}
              >
                {[
                  "Reçue",
                  "En préparation",
                  "Expédiée",
                  "Livrée",
                  "Annulée",
                ].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </section>
          ))}
        </>
      ) : edit ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            save(edit);
          }}
        >
          {(["name", "color", "type", "description"] as const).map(
            (field, i) => (
              <label key={field}>
                {["Nom", "Coloris", "Catégorie", "Description"][i]}
                <input
                  required
                  pattern=".*\S.*"
                  value={edit[field]}
                  onChange={(e) =>
                    setEdit({ ...edit, [field]: e.target.value })
                  }
                />
              </label>
            ),
          )}
          <label>
            Prix en euros
            <input
              type="number"
              min="1"
              required
              value={edit.price || ""}
              onChange={(e) =>
                setEdit({ ...edit, price: Number(e.target.value) })
              }
            />
          </label>
          <label>
            <input
              type="checkbox"
              style={{ width: "auto" }}
              checked={!!edit.soldOut}
              onChange={(e) => setEdit({ ...edit, soldOut: e.target.checked })}
            />{" "}
            En rupture de stock
          </label>
          <br />
          <label>
            Visuel
            <select
              value={edit.image}
              onChange={(e) => setEdit({ ...edit, image: e.target.value })}
            >
              {products.slice(0, 10).map((p) => (
                <option key={p.id} value={(p.id === 4 ? 10 : p.id) + ".webp"}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
          <div className="row">
            <button className="cta">Enregistrer</button>
            <button type="button" onClick={() => setEdit(undefined)}>
              Annuler
            </button>
          </div>
        </form>
      ) : (
        <>
          <button
            className="line"
            onClick={() =>
              setEdit({
                id: catalog.length,
                image: "0.webp",
                name: "",
                type: "",
                color: "",
                price: 0,
                description: "",
                archived: false,
              })
            }
          >
            ＋ Ajouter un produit
          </button>
          {catalog.map((p) => (
            <div className="line" key={p.id}>
              <img src={p.image} alt="" />
              <span>
                {p.name}
                <br />
                {p.price} €
              </span>
              <button onClick={() => setEdit(p)}>Modifier</button>
              <button onClick={() => save({ ...p, archived: !p.archived })}>
                {p.archived ? "Restaurer" : "Archiver"}
              </button>
            </div>
          ))}
        </>
      )}
    </main>
  );
}
