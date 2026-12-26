// Refreshes src/youtube-stats.json: the channel's subscriber count and the view count of every
// video and short listed in src/site.config.ts. The deploy workflow runs it before every build and
// every 6 hours, so the committed JSON is only the fallback. To refresh that: npm run yt-stats
// It reads the public YouTube pages (no API key), so it needs nothing but a network connection.
import { readFileSync, writeFileSync } from "node:fs";

const config = readFileSync(new URL("../src/site.config.ts", import.meta.url), "utf8");
const channel = config.match(/youtube: "([^"]+)"/)[1];
const ids = [...config.matchAll(/\{ id: "([\w-]{11})"/g)].map((m) => m[1]);

const headers = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36",
  "Accept-Language": "en-US",
  Cookie: "SOCS=CAI; CONSENT=YES+1",
};
const page = async (url) => {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.text();
};

// YouTube only shows a rounded count, such as "1.16K subscribers".
// The count is not always in the page YouTube serves, so try a few tabs of the channel.
let subText = null;
for (const tab of ["", "/videos", "/shorts", "/about"]) {
  subText = (await page(channel + tab)).match(/([\d.,]+)([KM]?) subscribers/);
  if (subText) break;
}
if (!subText) throw new Error("Subscriber count not found on the channel page");
const subscribers = Math.round(parseFloat(subText[1].replace(/,/g, "")) * { "": 1, K: 1e3, M: 1e6 }[subText[2]]);

const viewCount = async (id) => {
  const m = (await page(`https://www.youtube.com/watch?v=${id}`)).match(/"viewCount":"(\d+)"/);
  if (!m) throw new Error(`View count not found for ${id}`);
  return [id, Number(m[1])];
};
// Five at a time: quick, without flooding YouTube.
const counts = [];
for (let i = 0; i < ids.length; i += 5) counts.push(...(await Promise.all(ids.slice(i, i + 5).map(viewCount))));
const views = Object.fromEntries(counts);

const out = { updated: new Date().toISOString().slice(0, 10), subscribers, views };
writeFileSync(new URL("../src/youtube-stats.json", import.meta.url), JSON.stringify(out, null, 2) + "\n");
console.log(`${subscribers} subscribers, ${ids.length} videos, ${Object.values(views).reduce((a, b) => a + b, 0)} views`);
