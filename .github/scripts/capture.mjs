import { chromium } from "playwright";
import fs from "node:fs";

const SITES = [
  {
    name: "saiko-fulbito",
    url: "https://wolfofdoom.github.io/Saiko-Fulbito/",
  },
  {
    name: "yonebayashi",
    url: "https://wolfofdoom.github.io/BlogDeSaiko/Yonebayashi/Yonebayashi.html",
  },
  {
    name: "everclean",
    url: "https://wolfofdoom.github.io/EverClean3/",
  },
];

fs.mkdirSync("public/screenshots", { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });

for (const site of SITES) {
  console.log(`Capturando ${site.name}...`);
  await page.goto(site.url, { waitUntil: "networkidle", timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(2500); // Da tiempo a que carguen fuentes/imágenes
  await page.screenshot({ path: `public/screenshots/${site.name}.png` });
}

await browser.close();