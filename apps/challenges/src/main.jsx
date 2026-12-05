import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import StarRating from "./StarRating";
import "./style.css";

/* ---------- Date Counter (Section 6, challenges 1–2) ---------- */
function DateCounter() {
  const [step, setStep] = useState(1);
  const [count, setCount] = useState(0);
  const date = new Date();
  date.setDate(date.getDate() + count);
  const label = date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  return (
    <div className="stack">
      <label className="row">
        Step
        <input type="range" min="1" max="10" value={step} onChange={(e) => setStep(+e.target.value)} />
        <b>{step}</b>
      </label>
      <div className="row">
        <button onClick={() => setCount((c) => c - step)}>−</button>
        <input className="num" type="number" value={count} onChange={(e) => setCount(+e.target.value)} />
        <button onClick={() => setCount((c) => c + step)}>+</button>
      </div>
      <p className="big">
        {count === 0 ? "Today is " : count > 0 ? `${count} days from today is ` : `${Math.abs(count)} days ago was `}
        <b>{label}</b>
      </p>
      {(count !== 0 || step !== 1) && (
        <button className="ghost" onClick={() => { setCount(0); setStep(1); }}>Reset</button>
      )}
    </div>
  );
}

/* ---------- Flashcards (Section 6, exercise 1) ---------- */
const CARDS = [
  { q: "What language is React based on?", a: "JavaScript" },
  { q: "What are the building blocks of React apps?", a: "Components" },
  { q: "What's the name of the syntax we use to describe UI in React?", a: "JSX" },
  { q: "How to pass data from parent to child components?", a: "Props" },
  { q: "How to give components memory?", a: "useState hook" },
  { q: "What do we call an input element that is completely synchronised with state?", a: "Controlled element" },
];
function Flashcards() {
  const [open, setOpen] = useState(null);
  return (
    <div className="cards">
      {CARDS.map((c, i) => (
        <button key={i} className={`card ${open === i ? "flip" : ""}`} onClick={() => setOpen(open === i ? null : i)}>
          {open === i ? c.a : c.q}
        </button>
      ))}
    </div>
  );
}

/* ---------- Accordion (Section 7, exercises 1–2, children prop) ---------- */
const FAQS = [
  { title: "Why did this course take 879 days?", text: "It ran alongside two degrees, freelance clients and a full-time job at YallaMotor. Finishing it anyway was the point." },
  { title: "What was the hardest section?", text: "How React works behind the scenes: render vs commit, the key prop and batching. It is also the most useful in interviews." },
  { title: "What do I use every day now?", text: "Next.js App Router, Server Components, and thinking about where state should live." },
];
function Accordion() {
  const [cur, setCur] = useState(0);
  return (
    <div className="acc">
      {FAQS.map((f, i) => (
        <AccItem key={i} num={i} title={f.title} isOpen={cur === i} onToggle={() => setCur(cur === i ? null : i)}>
          {f.text}
        </AccItem>
      ))}
    </div>
  );
}
function AccItem({ num, title, isOpen, onToggle, children }) {
  return (
    <div className={`item ${isOpen ? "open" : ""}`}>
      <button className="head" onClick={onToggle} aria-expanded={isOpen}>
        <span className="n">{String(num + 1).padStart(2, "0")}</span>
        <span className="t">{title}</span>
        <span>{isOpen ? "−" : "+"}</span>
      </button>
      {isOpen && <div className="body">{children}</div>}
    </div>
  );
}

/* ---------- Tip Calculator (Section 7, challenge 1, lifting state up) ---------- */
function TipCalculator() {
  const [bill, setBill] = useState("");
  const [me, setMe] = useState(10);
  const [friend, setFriend] = useState(10);
  const tip = bill ? (bill * (me + friend)) / 2 / 100 : 0;
  return (
    <div className="stack">
      <label className="row">How much was the bill? <input className="num" type="number" placeholder="E£" value={bill} onChange={(e) => setBill(e.target.value === "" ? "" : +e.target.value)} /></label>
      <Service value={me} onChange={setMe}>How did you like the service?</Service>
      <Service value={friend} onChange={setFriend}>How did your friend like the service?</Service>
      {bill > 0 && (
        <>
          <p className="big">You pay <b>E£{(bill + tip).toFixed(2)}</b> (E£{bill} + E£{tip.toFixed(2)} tip)</p>
          <button className="ghost" onClick={() => { setBill(""); setMe(10); setFriend(10); }}>Reset</button>
        </>
      )}
    </div>
  );
}
function Service({ value, onChange, children }) {
  return (
    <label className="row">
      {children}
      <select value={value} onChange={(e) => onChange(+e.target.value)}>
        <option value={0}>Dissatisfied (0%)</option>
        <option value={5}>It was okay (5%)</option>
        <option value={10}>It was good (10%)</option>
        <option value={20}>Absolutely amazing! (20%)</option>
      </select>
    </label>
  );
}

/* ---------- Text Expander (Section 10, props as a component API) ---------- */
function TextExpander({ collapsedWords = 12, expandText = "Show more", collapseText = "Show less", children }) {
  const [open, setOpen] = useState(false);
  const words = children.split(" ");
  return (
    <p className="exp">
      {open ? children : words.slice(0, collapsedWords).join(" ") + "…"}{" "}
      <button className="link" onClick={() => setOpen((o) => !o)}>{open ? collapseText : expandText}</button>
    </p>
  );
}

/* ---------- Star Rating (Section 10, reusable component) ---------- */
function StarDemo() {
  const [rating, setRating] = useState(0);
  return (
    <div className="stack">
      <StarRating maxRating={5} messages={["Terrible", "Bad", "Okay", "Good", "Amazing"]} onSetRating={setRating} />
      <StarRating maxRating={10} size={22} color="#087ea4" defaultRating={8} />
      <p className="muted">{rating ? `You rated the course ${rating} out of 5.` : "Rate the course with the first row."}</p>
    </div>
  );
}

/* ---------- Currency Converter (Section 12, effects + cleanup) ---------- */
const USD_PER = { USD: 1, EUR: 1.08, GBP: 1.27, EGP: 0.0205, AED: 0.2723, SAR: 0.2667 };
function CurrencyConverter() {
  const [amount, setAmount] = useState(100);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EGP");
  const [out, setOut] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (from === to) { setOut(amount); return; }
    setLoading(true);
    const t = setTimeout(() => {
      setOut(((amount * USD_PER[from]) / USD_PER[to]).toFixed(2));
      setLoading(false);
    }, 300);
    return () => clearTimeout(t);
  }, [amount, from, to]);
  const sel = (v, set) => (
    <select value={v} onChange={(e) => set(e.target.value)} disabled={loading}>
      {Object.keys(USD_PER).map((c) => <option key={c}>{c}</option>)}
    </select>
  );
  return (
    <div className="stack">
      <div className="row">
        <input className="num" type="number" value={amount} onChange={(e) => setAmount(+e.target.value)} />
        {sel(from, setFrom)}
        <button className="ghost" onClick={() => { setFrom(to); setTo(from); }} aria-label="Swap">⇄</button>
        {sel(to, setTo)}
      </div>
      <p className="big">{loading ? "Converting…" : <><b>{out}</b> {to}</>}</p>
      <p className="muted">Fixed sample rates: live FX APIs can't be called from this host.</p>
    </div>
  );
}

const ITEMS = [
  ["date", "Date Counter", "Section 6 · useState, updater functions", DateCounter],
  ["flash", "Flashcards", "Section 6 · one piece of state for selection", Flashcards],
  ["acc", "Accordion", "Section 7 · lifting state, the children prop", Accordion],
  ["tip", "Tip Calculator", "Section 7 · lifted state, derived values", TipCalculator],
  ["text", "Text Expander", "Section 10 · props as a component API", () => (
    <div className="stack">
      <TextExpander>Space travel is the ultimate adventure! Imagine soaring past the stars and exploring new worlds. It's the stuff of dreams and science fiction, but believe it or not, space travel is a real thing.</TextExpander>
      <TextExpander collapsedWords={8} expandText="Read the whole story" collapseText="Collapse">I started this course in July 2024 with the Pizza Menu and finished it in December 2026 with a full-stack Next.js app. Every project in between is on this page or one click away.</TextExpander>
    </div>
  )],
  ["star", "Star Rating", "Section 10 · reusable component with props", StarDemo],
  ["fx", "Currency Converter", "Section 12 · effects with cleanup", CurrencyConverter],
];

function App() {
  const [tab, setTab] = useState(() => {
    const h = window.location.hash.slice(1);
    return ITEMS.some((i) => i[0] === h) ? h : "date";
  });
  useEffect(() => {
    try { window.history.replaceState(null, "", "#" + tab); } catch (e) {}
  }, [tab]);
  const cur = ITEMS.find((i) => i[0] === tab);
  const Comp = cur[3];
  return (
    <main>
      <header>
        <h1>React challenges</h1>
        <p>Seven exercises from Parts 1 and 2 of the Ultimate React Course, rebuilt by Saadi in one place.</p>
      </header>
      <nav className="tabs" role="tablist">
        {ITEMS.map(([id, name]) => (
          <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? "on" : ""} onClick={() => setTab(id)}>{name}</button>
        ))}
      </nav>
      <section className="panel">
        <h2>{cur[1]}</h2>
        <p className="muted">{cur[2]}</p>
        <div className="demo"><Comp key={tab} /></div>
      </section>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);
