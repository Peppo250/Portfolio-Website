// Tell Bing, Yandex, Naver and Seznam (via IndexNow) that pages changed.
// Run after a deploy has finished:  node scripts/indexnow.mjs
// Google does not support IndexNow; use Search Console for Google.
import { readFileSync } from "node:fs";

const host = "porchezhian.in";
const key = readFileSync(new URL("../.indexnow-key", import.meta.url), "utf8").trim();
const xml = await (await fetch(`https://${host}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
console.log(`Submitted ${urlList.length} URLs → HTTP ${res.status} (200/202 = accepted)`);
