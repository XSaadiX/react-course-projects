import { useEffect, useState } from "react";
import Logo from "./logo";
import Form from "./Form";
import { PackingList } from "./PackingList";
import { Stats } from "./Stats";

// const initialItems = [
//   { id: 1, description: "Passports", quantity: 2, packed: false },
//   { id: 2, description: "Socks", quantity: 12, packed: true },
//   { id: 3, description: "Charger", quantity: 3, packed: false },
// ];

const KEY = "far-away-items";
const PRESETS = {
  "Work trip to Dubai": ["Laptop", "Charger", "Passport", "Smart shirts", "Sunglasses"],
  "Weekend away": ["Toothbrush", "T-shirts", "Phone charger", "Book"],
  "Beach day": ["Sunscreen", "Towel", "Swimsuit", "Water bottle"],
};

function loadItems() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch (e) {
    return [];
  }
}

export default function App() {
  const [item, setItem] = useState(loadItems);

  // My addition: the list survives a reload
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(item));
    } catch (e) {}
  }, [item]);

  // My addition: one-click starter lists
  function addPreset(name) {
    setItem((items) => {
      const have = new Set(items.map((i) => i.description.toLowerCase()));
      const extra = PRESETS[name]
        .filter((d) => !have.has(d.toLowerCase()))
        .map((d, i) => ({ id: Date.now() + i, description: d, quantity: 1, packed: false }));
      return [...items, ...extra];
    });
  }

  function handleAddItem(items) {
    setItem((item) => [...item, items]);
  }

  function deleteItem(id) {
    setItem((prevItems) => prevItems.filter((item) => item.id !== id));
  }

  function updateItem(id) {
    // id.packed = true;
    setItem((items) =>
      item.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }

  function handleClearButton() {
    const confirmed = window.confirm("Are you sure you want to delete ?");
    if (confirmed) setItem([]);
  }

  return (
    <div className='App'>
      <Logo />
      <Form onAddItem={handleAddItem} />
      <div className='presets'>
        <span>Quick start:</span>
        {Object.keys(PRESETS).map((p) => (
          <button key={p} onClick={() => addPreset(p)}>
            {p}
          </button>
        ))}
      </div>
      <PackingList
        item={item}
        deleteItem={deleteItem}
        updateItem={updateItem}
        handleClearButton={handleClearButton}
      />
      <Stats itemNum={item} />
    </div>
  );
}
