const data: [string, string, number, string, string][] = [
  [
    "Aura One",
    "Casques",
    249,
    "Ivoire",
    "Coussinets enveloppants, réduction de bruit active et 35 h d’écoute.",
  ],
  [
    "Pulse Mini",
    "Enceintes",
    129,
    "Charbon",
    "Enceinte Bluetooth nomade avec dragonne et 16 h d’autonomie.",
  ],
  [
    "Air Duo",
    "Écouteurs",
    89,
    "Blanc",
    "Deux écouteurs sans fil et leur étui de charge pour 24 h de musique.",
  ],
  [
    "Retro FM",
    "Radios",
    159,
    "Sauge",
    "Radio FM et Bluetooth avec commandes analogiques.",
  ],
  [
    "Studio Max",
    "Casques",
    349,
    "Graphite",
    "Casque sans fil en aluminium, audio spatial et réduction de bruit active. Autonomie de 40 h.",
  ],
  [
    "Apple AirPods Pro 2",
    "Écouteurs",
    249,
    "Blanc",
    "Réduction active du bruit et boîtier de charge USB-C.",
  ],
  [
    "Google Pixel Buds Pro 2",
    "Écouteurs",
    229,
    "Vert",
    "Écouteurs compacts à réduction de bruit active.",
  ],
  [
    "Samsung Galaxy Buds3 Pro",
    "Écouteurs",
    249,
    "Argent",
    "Embouts en silicone et contrôle par pincement.",
  ],
  [
    "Google Nest Audio",
    "Enceintes",
    99,
    "Charbon",
    "Enceinte connectée pour la maison, avec commande vocale.",
  ],
  [
    "JBL Flip 6",
    "Enceintes",
    129,
    "Rouge",
    "Enceinte Bluetooth portable et résistante à l’eau.",
  ],
];
const defaults = data.map(([name, type, price, color, description], id) => ({
  id,
  image: (id === 4 ? 10 : id) + ".webp",
  archived: false,
  name,
  type,
  price,
  color,
  description,
}));
export type Product = (typeof defaults)[number];
export const products: Product[] =
  JSON.parse(localStorage.getItem("catalog-v1") || "null") ?? defaults;
export const active = products.filter((p) => !p.archived);
export type Bag = Record<number, number>;
export function summary(bag: Bag) {
  const items = active
    .filter((p) => bag[p.id] > 0)
    .map((p) => ({ ...p, q: bag[p.id] }));
  const subtotal = items.reduce((s, p) => s + p.q * p.price, 0);
  const shipping = subtotal >= 100 ? 0 : 5;
  return { items, total: subtotal + shipping, shipping };
}
export type Store = {
  bag: Bag;
  likes: number[];
  orders: (ReturnType<typeof summary> & { status?: string })[];
};
export function load(): Store {
  try {
    const data = JSON.parse(localStorage.getItem("sonexa") || "null");
    if (data?.bag && Array.isArray(data.likes) && Array.isArray(data.orders))
      return data;
  } catch {}
  return { bag: {}, likes: [], orders: [] };
}
