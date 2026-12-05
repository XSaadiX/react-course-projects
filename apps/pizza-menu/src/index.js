import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];

const VEGGIE = ["Focaccia", "Pizza Margherita", "Pizza Spinaci", "Pizza Funghi"];
const OPEN_HOUR = 12;
const CLOSE_HOUR = 23;

function cairoNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Cairo",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const get = (t) => Number(parts.find((p) => p.type === t).value);
  return { h: get("hour"), m: get("minute") };
}

function App() {
  const [filter, setFilter] = React.useState("all");
  const [sort, setSort] = React.useState("menu");
  const [order, setOrder] = React.useState({});

  function add(name) {
    setOrder((o) => ({ ...o, [name]: (o[name] || 0) + 1 }));
  }
  function remove(name) {
    setOrder((o) => {
      const n = (o[name] || 0) - 1;
      const next = { ...o };
      if (n <= 0) delete next[name];
      else next[name] = n;
      return next;
    });
  }

  return (
    <div className="container">
      <Header />
      <Menu
        filter={filter}
        setFilter={setFilter}
        sort={sort}
        setSort={setSort}
        order={order}
        onAdd={add}
        onRemove={remove}
      />
      <Footer order={order} onClear={() => setOrder({})} />
    </div>
  );
}

function Header() {
  return (
    <header className="header">
      <h1>Saadi's Pizza Co.</h1>
      <p className="tagline">Stone oven · Cairo edition</p>
    </header>
  );
}

function Menu({ filter, setFilter, sort, setSort, order, onAdd, onRemove }) {
  let pizzas = pizzaData.filter((p) =>
    filter === "veggie"
      ? VEGGIE.includes(p.name)
      : filter === "available"
      ? !p.soldOut
      : true
  );
  if (sort === "low") pizzas = [...pizzas].sort((a, b) => a.price - b.price);
  if (sort === "high") pizzas = [...pizzas].sort((a, b) => b.price - a.price);

  return (
    <main className="menu">
      <h2>Our menu</h2>
      <p>
        Authentic Italian cuisine. {pizzaData.length} creative dishes to choose
        from. All from our stone oven, all organic, all delicious.
      </p>

      <div className="controls">
        <div className="chips" role="group" aria-label="Filter">
          {[
            ["all", "All"],
            ["veggie", "Vegetarian"],
            ["available", "Available now"],
          ].map(([v, l]) => (
            <button
              key={v}
              className={`chip ${filter === v ? "on" : ""}`}
              onClick={() => setFilter(v)}
            >
              {l}
            </button>
          ))}
        </div>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="menu">Menu order</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>

      {pizzas.length > 0 ? (
        <ul className="pizzas">
          {pizzas.map((pizza) => (
            <Pizza
              pizzaObj={pizza}
              key={pizza.name}
              qty={order[pizza.name] || 0}
              onAdd={onAdd}
              onRemove={onRemove}
            />
          ))}
        </ul>
      ) : (
        <p>Nothing matches that filter.</p>
      )}
    </main>
  );
}

function Pizza({ pizzaObj, qty, onAdd, onRemove }) {
  return (
    <li className={`pizza ${pizzaObj.soldOut ? "sold-out" : ""}`}>
      <img src={pizzaObj.photoName} alt={pizzaObj.name} />
      <div>
        <h3>
          {pizzaObj.name}
          {VEGGIE.includes(pizzaObj.name) && <em className="veg">veg</em>}
        </h3>
        <p>{pizzaObj.ingredients}</p>
        <div className="row">
          <span>{pizzaObj.soldOut ? "SOLD OUT" : `$${pizzaObj.price}`}</span>
          {!pizzaObj.soldOut && (
            <span className="qty">
              {qty > 0 && (
                <>
                  <button onClick={() => onRemove(pizzaObj.name)} aria-label="Remove one">
                    −
                  </button>
                  <b>{qty}</b>
                </>
              )}
              <button onClick={() => onAdd(pizzaObj.name)} aria-label="Add one">
                +
              </button>
            </span>
          )}
        </div>
      </div>
    </li>
  );
}

function Footer({ order, onClear }) {
  const [now, setNow] = React.useState(cairoNow());
  React.useEffect(() => {
    const id = setInterval(() => setNow(cairoNow()), 30000);
    return () => clearInterval(id);
  }, []);

  const isOpen = now.h >= OPEN_HOUR && now.h < CLOSE_HOUR;
  const minsLeft = (CLOSE_HOUR - now.h) * 60 - now.m;
  const count = Object.values(order).reduce((a, b) => a + b, 0);
  const total = Object.entries(order).reduce(
    (a, [n, q]) => a + pizzaData.find((p) => p.name === n).price * q,
    0
  );

  return (
    <footer className="footer">
      <p className="clock">
        Cairo time {String(now.h).padStart(2, "0")}:
        {String(now.m).padStart(2, "0")} ·{" "}
        {isOpen
          ? minsLeft <= 60
            ? `closing in ${minsLeft} min`
            : "open now"
          : `closed, we open at ${OPEN_HOUR}:00`}
      </p>
      {count > 0 ? (
        <div className="order">
          <p>
            {count} {count === 1 ? "pizza" : "pizzas"} · <strong>${total}</strong>
          </p>
          <div>
            <button className="btn" disabled={!isOpen}>
              {isOpen ? "Order" : "Order when we open"}
            </button>
            <button className="btn ghost" onClick={onClear}>
              Clear
            </button>
          </div>
        </div>
      ) : (
        <p>
          We're open from {OPEN_HOUR}:00 to {CLOSE_HOUR}:00. Add pizzas with +
          to build an order.
        </p>
      )}
    </footer>
  );
}

// React v18
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// React before 18
// ReactDOM.render(<App />, document.getElementById("root"));
