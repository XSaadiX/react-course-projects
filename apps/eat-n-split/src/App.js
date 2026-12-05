import { useEffect, useState } from "react";

const COLORS = ["#ff922b", "#087ea4", "#e64980", "#2f9e44", "#7048e8", "#f59f00"];
function avatar(name, id) {
  const n = String(id).split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const bg = COLORS[n % COLORS.length];
  const ini = name.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><rect width="96" height="96" rx="48" fill="${bg}"/><text x="48" y="60" font-family="Arial,sans-serif" font-size="38" font-weight="700" fill="#fff" text-anchor="middle">${ini}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
const CURRENCIES = { EGP: "E£", AED: "AED ", USD: "$", EUR: "€" };
const KEY = "eat-n-split-v2";
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return null;
}

const initialFriends = [
  {
    id: 118836,
    name: "Omar",
    balance: -70,
  },
  {
    id: 933372,
    name: "Lina",
    balance: 200,
  },
  {
    id: 499476,
    name: "Karim",
    balance: 0,
  },
];

function Button({ children, onClick }) {
  return (
    <button className="button" onClick={onClick}>
      {children}
    </button>
  );
}

export default function App() {
  const saved = load();
  const [friends, setFriends] = useState(saved?.friends || initialFriends);
  const [currency, setCurrency] = useState(saved?.currency || "EGP");
  const [history, setHistory] = useState(saved?.history || []);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ friends, currency, history }));
    } catch (e) {}
  }, [friends, currency, history]);

  const sym = CURRENCIES[currency];
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [selectedFriend, setSelectedFriend] = useState(null);

  function handleShowAddFriend() {
    setShowAddFriend((show) => !show);
  }

  function handleAddFriend(friend) {
    setFriends((friends) => [...friends, friend]);
    setShowAddFriend(false);
  }

  function handleSelection(friend) {
    // setSelectedFriend(friend);
    setSelectedFriend((cur) => (cur?.id === friend.id ? null : friend));
    setShowAddFriend(false);
  }

  function handleSplitBill(value) {
    setFriends((friends) =>
      friends.map((friend) =>
        friend.id === selectedFriend.id
          ? { ...friend, balance: friend.balance + value }
          : friend
      )
    );
    setHistory((h) => [
      { id: Date.now(), name: selectedFriend.name, value, date: new Date().toLocaleDateString() },
      ...h,
    ].slice(0, 8));

    setSelectedFriend(null);
  }

  function handleSettle(friend) {
    setFriends((fs) => fs.map((f) => (f.id === friend.id ? { ...f, balance: 0 } : f)));
    setHistory((h) => [
      { id: Date.now(), name: friend.name, value: 0, settled: true, date: new Date().toLocaleDateString() },
      ...h,
    ].slice(0, 8));
  }

  const net = friends.reduce((a, f) => a + f.balance, 0);

  return (
    <>
    <header className="top">
      <h1>Eat-'N-Split</h1>
      <p>Saadi's bill splitter · net {net >= 0 ? "owed to you" : "you owe"} <b>{sym}{Math.abs(net)}</b></p>
      <div className="cur">
        <span>Currency</span>
        <select aria-label="Currency" value={currency} onChange={(e) => setCurrency(e.target.value)}>
          {Object.keys(CURRENCIES).map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
    </header>
    <div className="app">
      <div className="sidebar">
        <FriendsList
          friends={friends}
          selectedFriend={selectedFriend}
          onSelection={handleSelection}
          onSettle={handleSettle}
          sym={sym}
        />

        {showAddFriend && <FormAddFriend onAddFriend={handleAddFriend} />}

        <Button onClick={handleShowAddFriend}>
          {showAddFriend ? "Close" : "Add friend"}
        </Button>
      </div>

      {selectedFriend && (
        <FormSplitBill
          selectedFriend={selectedFriend}
          onSplitBill={handleSplitBill}
          key={selectedFriend.id}
          sym={sym}
        />
      )}
    </div>
    {history.length > 0 && (
      <section className="history">
        <h2>Recent activity</h2>
        <ul>
          {history.map((h) => (
            <li key={h.id}>
              <span>{h.date}</span>
              <span>
                {h.settled
                  ? `Settled up with ${h.name}`
                  : h.value > 0
                  ? `${h.name} owes you ${sym}${h.value}`
                  : `You owe ${h.name} ${sym}${Math.abs(h.value)}`}
              </span>
            </li>
          ))}
        </ul>
      </section>
    )}
    </>
  );
}

function FriendsList({ friends, onSelection, selectedFriend, onSettle, sym }) {
  return (
    <ul>
      {friends.map((friend) => (
        <Friend
          friend={friend}
          key={friend.id}
          selectedFriend={selectedFriend}
          onSelection={onSelection}
          onSettle={onSettle}
          sym={sym}
        />
      ))}
    </ul>
  );
}

function Friend({ friend, onSelection, selectedFriend, onSettle, sym }) {
  const isSelected = selectedFriend?.id === friend.id;

  return (
    <li className={isSelected ? "selected" : ""}>
      <img src={avatar(friend.name, friend.id)} alt={friend.name} />
      <h3>{friend.name}</h3>

      {friend.balance < 0 && (
        <p className="red">
          You owe {friend.name} {sym}{Math.abs(friend.balance)}
        </p>
      )}
      {friend.balance > 0 && (
        <p className="green">
          {friend.name} owes you {sym}{Math.abs(friend.balance)}
        </p>
      )}
      {friend.balance === 0 && <p>You and {friend.name} are even</p>}

      <div className="btns">
        {friend.balance !== 0 && (
          <button className="link" onClick={() => onSettle(friend)}>Settle up</button>
        )}
        <Button onClick={() => onSelection(friend)}>
          {isSelected ? "Close" : "Select"}
        </Button>
      </div>
    </li>
  );
}

function FormAddFriend({ onAddFriend }) {
  const [name, setName] = useState("");


  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim()) return;

    const id = crypto.randomUUID();
    const newFriend = {
      id,
      name,
      balance: 0,
    };

    onAddFriend(newFriend);

    setName("");
  }

  return (
    <form className="form-add-friend" onSubmit={handleSubmit}>
      <label>👫 Friend name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />


      <Button>Add</Button>
    </form>
  );
}

function FormSplitBill({ selectedFriend, onSplitBill, sym }) {
  const [bill, setBill] = useState("");
  const [paidByUser, setPaidByUser] = useState("");
  const paidByFriend = bill ? bill - paidByUser : "";
  const [whoIsPaying, setWhoIsPaying] = useState("user");

  function handleSubmit(e) {
    e.preventDefault();

    if (!bill || !paidByUser) return;
    onSplitBill(whoIsPaying === "user" ? paidByFriend : -paidByUser);
  }

  return (
    <form className="form-split-bill" onSubmit={handleSubmit}>
      <h2>Split a bill with {selectedFriend.name}</h2>

      <label>💰 Bill value ({sym.trim()})</label>
      <input
        type="text"
        value={bill}
        onChange={(e) => setBill(Number(e.target.value))}
      />

      <label>🧍‍♀️ Your expense</label>
      <input
        type="text"
        value={paidByUser}
        onChange={(e) =>
          setPaidByUser(
            Number(e.target.value) > bill ? paidByUser : Number(e.target.value)
          )
        }
      />

      <label>👫 {selectedFriend.name}'s expense</label>
      <input type="text" disabled value={paidByFriend} />

      <label>🤑 Who is paying the bill</label>
      <select
        value={whoIsPaying}
        onChange={(e) => setWhoIsPaying(e.target.value)}
      >
        <option value="user">You</option>
        <option value="friend">{selectedFriend.name}</option>
      </select>

      <Button>Split bill</Button>
    </form>
  );
}
