import fs from "node:fs";
import path from "node:path";

const targets = [
  ["https://laroje.com/media/laroje/cosrx-liquid-aha7-2-750bc05db127.jpg?w=800", "products/cosrx-aha7-2.jpg"],
  ["https://laroje.com/media/laroje/cosrx-liquid-aha7-6-ed208163df50.jpg?w=800", "products/cosrx-aha7-3.jpg"],
  ["https://laroje.com/media/laroje/cosrx-liquid-aha7-3-56331f497ab6.jpg?w=800", "products/cosrx-aha7-4.jpg"],
  ["https://laroje.com/media/laroje/cosrx-liquid-aha7-4-f39790cde2ca.jpg?w=800", "products/cosrx-aha7-5.jpg"],
  ["https://laroje.com/media/laroje/cosrx-liquid-aha7-5-7e3615c395eb.jpg?w=800", "products/cosrx-aha7-6.jpg"],
  ["https://laroje.com/media/laroje/blog-original-and-fake-cosmetics-guide-cover-11285c7ba229.webp?w=1000", "blog/fake-cosmetics.webp"],
  ["https://laroje.com/media/laroje/blog-how-to-use-cosrx-pimple-patch-cover-ba4b320b6c5d.webp?w=1000", "blog/cosrx-patch.webp"],
];

const root = path.resolve("public/img");
let ok = 0;
for (const [url, rel] of targets) {
  const out = path.join(root, rel);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(out, buf);
    ok++;
    console.log("OK", rel, buf.length);
  } catch (e) {
    console.log("FAIL", rel, e.message);
  }
}
console.log(`Done ${ok}/${targets.length}`);
