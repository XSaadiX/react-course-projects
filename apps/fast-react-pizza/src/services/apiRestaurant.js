// Offline restaurant "API" for the hosted demo. The menu matches the course API;
// orders are stored in this browser (localStorage) instead of Jonas's server.
const MENU = `1;Margherita;12;0;tomato/mozzarella/basil
2;Capricciosa;14;1;tomato/mozzarella/ham/mushrooms/artichoke
3;Romana;15;0;tomato/mozzarella/prosciutto
4;Prosciutto e Rucola;16;0;tomato/mozzarella/prosciutto/arugula
5;Diavola;16;0;tomato/mozzarella/spicy salami/chili flakes
6;Vegetale;13;0;tomato/mozzarella/bell peppers/onions/mushrooms
7;Napoli;16;0;tomato/mozzarella/fresh tomato/basil
8;Siciliana;16;1;tomato/mozzarella/anchovies/olives/capers
9;Pepperoni;14;0;tomato/mozzarella/pepperoni
10;Hawaiian;15;0;tomato/mozzarella/pineapple/ham
11;Spinach and Mushroom;15;0;tomato/mozzarella/spinach/mushrooms
12;Mediterranean;16;0;tomato/mozzarella/sun-dried tomatoes/olives/artichoke
13;Greek;16;1;tomato/mozzarella/spinach/feta/olives/pepperoncini
14;Abruzzese;16;0;tomato/mozzarella/prosciutto/arugula
15;Pesto Chicken;16;0;pesto/mozzarella/chicken/sun-dried tomatoes/spinach
16;Eggplant Parmesan;15;0;marinara/mozzarella/eggplant/parmesan
17;Roasted Veggie;15;0;marinara/mozzarella/zucchini/eggplant/peppers/onions
18;Tofu and Mushroom;15;0;marinara/mozzarella/tofu/mushrooms/bell peppers`;

const TOPPING_COLORS = {
  basil: "#2f9e44", ham: "#f4a3a8", mushrooms: "#a68a64", artichoke: "#8ca35a", prosciutto: "#e8868f",
  arugula: "#4c9a2a", "spicy salami": "#c0392b", "chili flakes": "#e03131", "bell peppers": "#f59f00",
  onions: "#e9d8fd", "fresh tomato": "#e8590c", anchovies: "#868e96", olives: "#212529", capers: "#66a80f",
  pepperoni: "#c92a2a", pineapple: "#ffd43b", spinach: "#2b8a3e", "sun-dried tomatoes": "#a61e4d",
  feta: "#f8f9fa", pepperoncini: "#c0eb75", chicken: "#f1c27d", eggplant: "#5f3dc4", parmesan: "#fff3bf",
  zucchini: "#74b816", peppers: "#fd7e14", tofu: "#fff9db",
};

function pizzaSvg(id, ingredients) {
  let s = id * 9301 + 49297;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const sauce = ingredients[0] === "pesto" ? "#5c940d" : "#d9480f";
  const tops = ingredients.slice(2).map((t) => TOPPING_COLORS[t] || "#e8590c");
  let dots = "";
  tops.forEach((c) => {
    for (let k = 0; k < 7; k++) {
      const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 58;
      const x = 100 + Math.cos(a) * r, y = 100 + Math.sin(a) * r;
      dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(6 + rnd() * 5).toFixed(1)}" fill="${c}" stroke="#00000022"/>`;
    }
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#fff4e6"/><circle cx="100" cy="102" r="88" fill="#00000014"/><circle cx="100" cy="100" r="86" fill="#e8b36a"/><circle cx="100" cy="100" r="74" fill="${sauce}"/><circle cx="100" cy="100" r="70" fill="#ffe8a3" opacity=".85"/>${dots}<path d="M100 100 L186 100" stroke="#fff4e6" stroke-width="3"/><path d="M100 100 L57 174" stroke="#fff4e6" stroke-width="3"/><path d="M100 100 L57 26" stroke="#fff4e6" stroke-width="3"/></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const menu = MENU.split("\n").map((row) => {
  const [id, name, unitPrice, soldOut, ingr] = row.split(";");
  const ingredients = ingr.split("/");
  return { id: +id, name, unitPrice: +unitPrice, soldOut: soldOut === "1", ingredients, imageUrl: pizzaSvg(+id, ingredients) };
});

const KEY = "frp-orders";
const wait = (ms = 300) => new Promise((r) => setTimeout(r, ms));
function readOrders() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch (e) {
    return {};
  }
}
function writeOrders(o) {
  try {
    localStorage.setItem(KEY, JSON.stringify(o));
  } catch (e) {}
}

export function getRecentOrders() {
  return Object.values(readOrders())
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);
}

export async function getMenu() {
  await wait();
  return menu;
}

export async function getOrder(id) {
  await wait(200);
  const order = readOrders()[id.toUpperCase()];
  if (!order) throw Error(`Couldn't find order #${id}`);
  return order;
}

export async function createOrder(newOrder) {
  await wait(500);
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  let id = "";
  for (let i = 0; i < 6; i++) id += letters[Math.floor(Math.random() * letters.length)];
  const orderPrice = newOrder.cart.reduce((a, i) => a + i.totalPrice, 0);
  const priorityPrice = newOrder.priority ? Math.round(orderPrice * 0.2) : 0;
  const minutes = newOrder.priority ? 20 + Math.floor(Math.random() * 10) : 40 + Math.floor(Math.random() * 20);
  const order = {
    ...newOrder,
    id,
    status: "preparing",
    orderPrice,
    priorityPrice,
    createdAt: new Date().toISOString(),
    estimatedDelivery: new Date(Date.now() + minutes * 60000).toISOString(),
  };
  const all = readOrders();
  all[id] = order;
  writeOrders(all);
  return order;
}

export async function updateOrder(id, updateObj) {
  await wait(300);
  const all = readOrders();
  if (!all[id]) throw Error("Failed updating your order");
  const o = { ...all[id], ...updateObj };
  if (updateObj.priority && !all[id].priority) o.priorityPrice = Math.round(o.orderPrice * 0.2);
  all[id] = o;
  writeOrders(all);
}
