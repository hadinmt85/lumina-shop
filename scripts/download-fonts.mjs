import fs from "node:fs";
import path from "node:path";

const fonts = ["Light", "Regular", "Medium", "SemiBold", "Bold"];
const root = path.resolve("public/fonts");
fs.mkdirSync(root, { recursive: true });

for (const f of fonts) {
  const url = `https://laroje.com/fonts/vazirmatn/Vazirmatn-${f}.woff2`;
  const res = await fetch(url);
  if (!res.ok) { console.log("FAIL", f, res.status); continue; }
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(path.join(root, `${f}.woff2`), buf);
  console.log("OK", f, buf.length);
}
