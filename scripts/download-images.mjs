import fs from "node:fs";
import path from "node:path";

const targets = [
  // logo + trust badges
  ["https://laroje.com/media/laroje/laroje-logo-deefdb529db6.png?w=400", "brands/logo.png"],
  ["https://laroje.com/media/laroje/zarinpal-1030x1030-70ed4b87b366.webp?w=192", "brands/zarinpal.webp"],
  ["https://laroje.com/media/laroje/emalss-1-2333149fd8d9.webp?w=192", "brands/emalls.webp"],

  // hero + promo banners
  ["https://laroje.com/media/laroje/first-code-desktop-626cfd51cd45.jpg?w=1400", "banners/first-code.jpg"],
  ["https://laroje.com/media/laroje/laroje-banner-sheglam-20091ea1dc88.png?w=1200", "banners/sheglam.png"],
  ["https://laroje.com/media/laroje/laroje-banner-cerita-genobiotic-a43bc5a681d3.png?w=1200", "banners/cerita.png"],
  ["https://laroje.com/media/laroje/laroje-banner-anua-07e13108c098.png?w=1200", "banners/anua.png"],
  ["https://laroje.com/media/laroje/laroje-home-instagram-banner-f54917713485.jpg?w=1200", "banners/instagram.jpg"],
  ["https://laroje.com/media/laroje/laroje-home-kiko-banner-b8a55319a99d.jpg?w=1200", "banners/kiko.jpg"],
  ["https://laroje.com/media/laroje/laroje-home-lips-banner-b8cc43719e73.jpg?w=1000", "banners/lips.jpg"],
  ["https://laroje.com/media/laroje/laroje-home-hydration-banner-a6e5d8249972.jpg?w=1000", "banners/hydration.jpg"],
  ["https://laroje.com/media/laroje/laroje-discount-icon-c4ef7a87fa8b.webp?w=200", "banners/discount-icon.webp"],

  // category images
  ["https://laroje.com/media/laroje/laroje-cat-makeup-desktop-d8d34f851a1a.jpg?w=800", "banners/cat-makeup.jpg"],
  ["https://laroje.com/media/laroje/laroje-cat-body-desktop-7761f6d7d19f.jpg?w=800", "banners/cat-body.jpg"],
  ["https://laroje.com/media/laroje/laroje-cat-skin-desktop-ac22f6eaf958.jpg?w=800", "banners/cat-skin.jpg"],
  ["https://laroje.com/media/laroje/laroje-cat-hair-desktop-4f3d35d868ca.jpg?w=800", "banners/cat-hair.jpg"],

  // brand banners (slider)
  ["https://laroje.com/media/laroje/hf-20260614-192746-5eb821d6-5cf8-4943-921a-733cd1dd04ec-1-4768f6ee95f6.png?w=1200", "banners/brand-clinique.png"],
  ["https://laroje.com/media/laroje/hf-20260518-003847-f82a83ea-ed35-4dd6-b61f-d69f4f5219c9-b838afeea4d7.png?w=1200", "banners/brand-numbuzin.png"],
  ["https://laroje.com/media/laroje/hf-20260514-181906-2c4c2550-86a6-47e1-aea5-1ddce74ee6da-1-15a3860a8db3.png?w=1200", "banners/brand-cosrx.png"],
  ["https://laroje.com/media/laroje/hf-20260613-230035-ccc1697e-0621-4559-bd4e-25d529279d9d-1-2da8bfa900d5.png?w=1200", "banners/brand-ogx.png"],
  ["https://laroje.com/media/laroje/laroje-home-maybelline-sky-banner-e2f291d5a9a2.jpg?w=1200", "banners/maybelline-sky.jpg"],

  // products
  ["https://laroje.com/media/laroje/cosrx-liquid-aha7-1-58e260829c99.jpg?w=800", "products/cosrx-aha7.jpg"],
  ["https://laroje.com/media/laroje/boj-serum-green-tea-1-9e2fa7818f0e.jpg?w=800", "products/boj-green-tea.jpg"],
  ["https://laroje.com/media/laroje/mams-bath-recipe-1-dcbb92491c2a.jpg?w=800", "products/mams-peeling-pad.jpg"],
  ["https://laroje.com/media/laroje/sheglam-brow-wax-1-1-86738c11f8c8.jpg?w=800", "products/sheglam-brow-wax.jpg"],
  ["https://laroje.com/media/laroje/beaulis-shadow-day-dream-1-98ba2a968364.jpg?w=800", "products/beaulis-shadow.jpg"],
  ["https://laroje.com/media/laroje/boj-serum-snail-1-d1a91932ebb1.jpg?w=800", "products/boj-snail.jpg"],
  ["https://laroje.com/media/laroje/kiko-smart-blush-01-034ae1ab244c.jpg?w=800", "products/kiko-blush.jpg"],
  ["https://laroje.com/media/laroje/axis-y-spot-diffrence-1-ad90dc7f6486.jpg?w=800", "products/axis-y-spot.jpg"],
  ["https://laroje.com/media/laroje/medicube-pdrn-rose-deodorant-coconut-rose-01-ee5298724c.jpg?w=800", "products/medicube-deodorant.jpg"],
  ["https://laroje.com/media/laroje/dr-althea-lash-boost-serum-01-1d776c81a5.jpg?w=800", "products/althea-lash.jpg"],
  ["https://laroje.com/media/laroje/dr-althea-aqua-marine-watery-cream-n01-8028681087.jpg?w=800", "products/althea-cream.jpg"],
  ["https://laroje.com/media/laroje/dr-althea-retinol-flat-iron-eye-roller-n01-35f4d6082a.jpg?w=800", "products/althea-eye.jpg"],
  ["https://laroje.com/media/laroje/sheglam-blowout-bliss-triple-threat-hair-dryer-n01-f431f651bf.jpg?w=800", "products/sheglam-dryer.jpg"],
  ["https://laroje.com/media/laroje/sheglam-hydra-shot-steam-blowout-brush-pro-n01-fe2d298cf7.jpg?w=800", "products/sheglam-brush.jpg"],
  ["https://laroje.com/media/laroje/sheglam-hydra-shot-steam-straightening-brush-pro-n01-c50cc3199b.jpg?w=800", "products/sheglam-straight.jpg"],
  ["https://laroje.com/media/laroje/beaulis-mini-lip-gloss-kit-617-luminous-n01-09814eeec1.jpg?w=800", "products/beaulis-lipgloss.jpg"],
  ["https://laroje.com/media/laroje/sheglam-blush-1-2dae780636c1.jpg?w=800", "products/sheglam-blush.jpg"],
  ["https://laroje.com/media/laroje/the-ordinary-niacinamide-1-f415f3b85257.jpg?w=800", "products/ordinary-niacinamide.jpg"],
  ["https://laroje.com/media/laroje/products-new-aa8aa0239a67.jpg?w=800", "products/maybelline-concealer.jpg"],
  ["https://laroje.com/media/laroje/maybelline-mascara-sky-high-1-db9c54eaee03.jpg?w=800", "products/maybelline-mascara.jpg"],
  ["https://laroje.com/media/laroje/sheglam-plumping-lipstick-1-1-dc825d1c11e8.jpg?w=800", "products/sheglam-liplumper.jpg"],
  ["https://laroje.com/media/laroje/isdin-magic-color-1-06c3327e5ac7.jpg?w=800", "products/isdin-magic.jpg"],
  ["https://laroje.com/media/laroje/revolution-concealer-5-1-7e2c1606282f.jpg?w=800", "products/revolution-concealer.jpg"],
  ["https://laroje.com/media/laroje/sheglam-brow-pencil-2-1-69a6df50e056.jpg?w=800", "products/sheglam-brow-pencil.jpg"],
];

const root = path.resolve("public/img");
let ok = 0;
const failed = [];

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
    failed.push([rel, e.message]);
    console.log("FAIL", rel, e.message);
  }
}
console.log(`\nDone: ${ok}/${targets.length}`);
if (failed.length) console.log(failed);
