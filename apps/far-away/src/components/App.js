import { useEffect, useState } from "react";
import Logo from "./Logo";
import Form from "./Form";
import PackingList from "./PackingList";
import Stats from "./Stats";

const KEY = "far-away-items";
const PRESETS = {
  "Work trip to Dubai": ["Laptop", "Charger", "Passport", "Smart shirts", "Sunglasses"],
  "Weekend away": ["Toothbrush", "T-shirts", "Phone charger", "Book"],
  "Beach day": ["Sunscreen", "Towel", "Swimsuit", "Water bottle", "Snacks"],
};

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return [
    { id: 1, description: "Passport", quantity: 1, packed: true },
    { id: 2, description: "Socks", quantity: 12, packed: false },
    { id: 3, description: "Laptop charger", quantity: 1, packed: false },
  ];
}

export default function App() {
  const [items, setItems] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch (e) {}
  }, [items]);

  function handleAddItems(item) {
    setItems((items) => [...items, item]);
  }

  function handleDeleteItem(id) {
    setItems((items) => items.filter((item) => item.id !== id));
  }

  function handleToggleItem(id) {
    setItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }

  function handleClearList() {
    setItems([]);
  }

  function handlePreset(name) {
    setItems((items) => {
      const have = new Set(items.map((i) => i.description.toLowerCase()));
      const add = PRESETS[name]
        .filter((d) => !have.has(d.toLowerCase()))
        .map((d, i) => ({ id: Date.now() + i, description: d, quantity: 1, packed: false }));
      return [...items, ...add];
    });
  }

  function handlePackAll() {
    setItems((items) => items.map((i) => ({ ...i, packed: true })));
  }

  return (
    <div className="app">
      <Logo />
      <Form onAddItems={handleAddItems} />
      <div className="presets">
        <span>Quick start:</span>
        {Object.keys(PRESETS).map((p) => (
          <button key={p} onClick={() => handlePreset(p)}>
            {p}
          </button>
        ))}
      </div>
      <PackingList
        items={items}
        onDeleteItem={handleDeleteItem}
        onToggleItem={handleToggleItem}
        onClearList={handleClearList}
        onPackAll={handlePackAll}
      />
      <Stats items={items} />
    </div>
  );
}
