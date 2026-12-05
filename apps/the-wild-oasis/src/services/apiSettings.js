import { db, commit, delay } from "./db";

export async function getSettings() {
  await delay(150);
  return { ...db().settings };
}

// We expect a newSetting object that looks like {setting: newValue}
export async function updateSetting(newSetting) {
  await delay(200);
  const d = db();
  d.settings = { ...d.settings, ...newSetting };
  commit();
  return d.settings;
}
