import fs from "node:fs";
import path from "node:path";

const targets = [
  ["https://laroje.com/media/laroje/revolution-concealer-5-1-7e2c1606282f.jpg?w=800", "products/revolution-1.jpg"],
  ["https://laroje.com/media/laroje/revolution-concealer-2-1-09f5a8a341f7.jpg?w=800", "products/revolution-2.jpg"],
  ["https://laroje.com/media/laroje/revolution-concealer-3-1-be254c8483c3.jpg?w=800", "products/revolution-3.jpg"],
  ["https://laroje.com/media/laroje/revolution-concealer-7-1-4976b7b5b289.jpg?w=800", "products/revolution-4.jpg"],
  ["https://laroje.com/media/laroje/revolution-concealer-4-1-877515fe902c.jpg?w=800", "products/revolution-5.jpg"],
  ["https://laroje.com/media/laroje/revolution-concealer-6-1-6b79398cce0e.jpg?w=800", "products/revolution-6.jpg"],
];

const root = path.resolve("public/img");
for (const [url, rel] of targets) {
  const out = path.join(root, rel);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(out, buf);
    console.log("OK", rel, buf.length);
  } catch (e) {
    console.log("FAIL", rel, e.message);
  }
}
