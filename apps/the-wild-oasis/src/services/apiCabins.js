import { db, commit, delay } from "./db";

function readFile(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}

export async function getCabins() {
  await delay();
  return [...db().cabins];
}

export async function createEditCabin(newCabin, id) {
  await delay(400);
  const d = db();
  let image = newCabin.image;
  if (image && typeof image !== "string") {
    if (image.size > 1.5 * 1024 * 1024) throw new Error("Please use an image under 1.5 MB in this demo");
    image = await readFile(image);
  }
  if (!id) {
    const created = { ...newCabin, image, id: Math.max(0, ...d.cabins.map((c) => c.id)) + 1, created_at: new Date().toISOString() };
    d.cabins.push(created);
    commit();
    return created;
  }
  const i = d.cabins.findIndex((c) => c.id === id);
  if (i < 0) throw new Error("Cabin could not be edited");
  d.cabins[i] = { ...d.cabins[i], ...newCabin, image };
  commit();
  return d.cabins[i];
}

export async function deleteCabin(id) {
  await delay();
  const d = db();
  if (d.bookings.some((b) => b.cabinId === id)) throw new Error("This cabin has bookings, so it can't be deleted");
  d.cabins = d.cabins.filter((c) => c.id !== id);
  commit();
  return null;
}
