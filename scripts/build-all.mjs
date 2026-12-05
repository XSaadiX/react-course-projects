// Builds every app in apps/ into docs/<app>/ for GitHub Pages.
import { readdirSync, writeFileSync, existsSync } from "node:fs";
import { execSync } from "node:child_process";
import { join, resolve } from "node:path";

const root = resolve(new URL("..", import.meta.url).pathname);
const only = process.argv.slice(2);
const apps = readdirSync(join(root, "apps")).filter((a) => !only.length || only.includes(a));

for (const app of apps) {
  const dir = join(root, "apps", app);
  if (!existsSync(join(dir, "index.html"))) continue;
  console.log(`Building ${app}…`);
  execSync(`npx vite build --outDir ${join(root, "docs", app)} --emptyOutDir --logLevel warn`, {
    cwd: dir,
    stdio: "inherit",
  });
}
writeFileSync(join(root, "docs", ".nojekyll"), "");
console.log("Done.");
