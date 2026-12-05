import { db, commit, delay } from "./db";

function sessionUser() {
  const d = db();
  const u = d.users.find((u) => u.id === d.session);
  if (!u) return null;
  return { id: u.id, email: u.email, role: "authenticated", user_metadata: u.user_metadata };
}

export async function signup({ fullName, email, password }) {
  await delay(400);
  const d = db();
  if (d.users.some((u) => u.email === email)) throw new Error("A user with this email already exists");
  const u = { id: "u-" + Date.now(), email, password, user_metadata: { fullName, avatar: "" } };
  d.users.push(u);
  commit();
  return { user: { ...u, role: "authenticated" } };
}

export async function login({ email, password }) {
  await delay(400);
  const d = db();
  const u = d.users.find((u) => u.email === email && u.password === password);
  if (!u) throw new Error("Invalid login credentials");
  d.session = u.id;
  commit();
  return { user: sessionUser() };
}

export async function getCurrentUser() {
  await delay(100);
  return sessionUser();
}

export async function logout() {
  await delay(150);
  db().session = null;
  commit();
}

function readFile(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}

export async function updateCurrentUser({ password, fullName, avatar }) {
  await delay(300);
  const d = db();
  const u = d.users.find((u) => u.id === d.session);
  if (!u) throw new Error("Not logged in");
  if (password) u.password = password;
  if (fullName) u.user_metadata = { ...u.user_metadata, fullName };
  if (avatar) {
    if (avatar.size > 1024 * 1024) throw new Error("Please use an avatar under 1 MB in this demo");
    u.user_metadata = { ...u.user_metadata, avatar: await readFile(avatar) };
  }
  commit();
  return { user: sessionUser() };
}
