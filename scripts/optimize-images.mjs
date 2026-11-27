// One-off image pipeline for the homepage: client media (design/client-media) -> public/img (WebP, several widths).
// Run from site/: node scripts/optimize-images.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = path.resolve("../design/client-media");
const OUT = path.resolve("public/img");
fs.mkdirSync(OUT, { recursive: true });

const renders = [
  ["lypky", "novopecherski-lypky-baner-1-1-scaled.jpg"],
  ["taryan-towers", "zhk-taryan-towers-e1767112810768.webp"],
  ["nver", "nver-3-1-scaled.jpg"],
  ["the-light", "the-light-e1767778860134.webp"],
  ["stanford", "stenford-e1768383485405.webp"],
  ["maxima-residence", "maksima-rezidens-1.jpg"],
  ["nordica-residence", "nordica_banner-2-2.jpg"],
  ["rybalsky", "baner-rybalskyj-e1767875459685.webp"],
  ["illinsky-house", "illinsky-e1766762823312.webp"],
];

async function webp(input, name, width, height, opts = {}) {
  const file = path.join(OUT, `${name}-${width}.webp`);
  await sharp(input).resize(width, height, { fit: "cover", position: opts.position ?? "centre" }).webp({ quality: opts.q ?? 72, effort: 6 }).toFile(file);
  return `${path.basename(file)} ${(fs.statSync(file).size / 1024).toFixed(0)} KB`;
}

const log = [];
for (const [name, src] of renders) {
  for (const w of [480, 960]) log.push(await webp(path.join(SRC, src), name, w, Math.round((w * 3) / 4)));
}
// Large lot card (Novopechersky Lypky): 4:3, up to 1280 wide.
log.push(await webp(path.join(SRC, renders[0][1]), "lypky", 1280, 960, { q: 70 }));
// Office photo for #trust: keep the original 599x950 portrait ratio.
for (const w of [360, 599]) log.push(await webp(path.join(SRC, "ceo-thecapital.min.jpg"), "office", w, Math.round((w * 950) / 599), { q: 74 }));
// Award marks: rasterise the heavy SVGs (150 KB each) to small WebP.
for (const n of [1, 3]) {
  const file = path.join(OUT, `award-${n}.webp`);
  await sharp(path.join(SRC, `awards-${n}-front.svg`), { density: 300 }).resize(630, 400).webp({ quality: 82 }).toFile(file);
  log.push(`${path.basename(file)} ${(fs.statSync(file).size / 1024).toFixed(0)} KB`);
}
// Logo: same artwork, ASCII gradient id.
const logo = fs.readFileSync(path.join(SRC, "logo.svg"), "utf8").replace(/_Безымянный_градиент_5/g, "capGold").replace(/_Слой_5/g, "capLogo");
fs.writeFileSync(path.join(OUT, "logo.svg"), logo);
console.log(log.join("\n"));
