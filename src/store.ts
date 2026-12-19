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
];
export const products = data.map(
  ([name, type, price, color, description], id) => ({
    id,
    name,
    type,
    price,
    color,
    description,
  }),
);
export type Product = (typeof products)[number];
export type Bag = Record<number, number>;
export function summary(bag: Bag) {
  const items = products
    .filter((p) => bag[p.id] > 0)
    .map((p) => ({ ...p, q: bag[p.id] }));
  const subtotal = items.reduce((s, p) => s + p.q * p.price, 0);
  const shipping = subtotal >= 100 ? 0 : 5;
  return { items, total: subtotal + shipping, shipping };
}
export type Store = {
  bag: Bag;
  likes: number[];
  orders: ReturnType<typeof summary>[];
};
export function load(): Store {
  try {
    const data = JSON.parse(localStorage.getItem("sonexa") || "null");
    if (data?.bag && Array.isArray(data.likes) && Array.isArray(data.orders))
      return data;
  } catch {}
  return { bag: {}, likes: [], orders: [] };
}
