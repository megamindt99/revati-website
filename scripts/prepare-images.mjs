// Converts the brand assets in "./Revati Art and Crafts" into optimised web images.
// Run with: npm run images
//
// Expected source layout (one folder per product code, R-01 … R-24):
//   Revati Art and Crafts/<n>/<n>.png      main product photo (clean background)
//   Revati Art and Crafts/<n>/*poster*.png  promotional poster (name contains poster / advertisement / showcase / R-xx)
//   Revati Art and Crafts/<n>/*.png         every other image = lifestyle scene
//   Revati Art and Crafts/Common.png        poster of the Grand Festive Rangoli Set (R-25)
//   Revati Art and Crafts/24 rangoli.png    overview of all 24 designs
//
// Output: public/products/r-xx/{photo,scene-1..n,closeup,poster}.webp, public/gallery/collection-24.webp
// and src/lib/product-images.json (the image list per product, used by the starter catalogue).
// R-25's photo/closeup come from the original phone photo and are kept as they are.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = path.resolve(process.cwd(), "Revati Art and Crafts");
const OUT = path.resolve(process.cwd(), "public");
const MANIFEST = path.resolve(process.cwd(), "src/lib/product-images.json");
const POSTER = /poster|advertis|showcase|R-\d\d/i;

const webp = (img, q = 80) => img.webp({ quality: q, effort: 5 });
const fit = (file, size = 1400) => sharp(file).rotate().resize({ width: size, height: size, fit: "inside", withoutEnlargement: true });
const ensure = (d) => fs.mkdirSync(d, { recursive: true });
const pub = (abs) => "/" + path.relative(OUT, abs).split(path.sep).join("/");

async function run() {
  if (!fs.existsSync(SRC)) throw new Error(`Source folder not found: ${SRC}`);
  const manifest = {};
  const folders = fs.readdirSync(SRC).filter((d) => /^\d+$/.test(d)).sort((a, b) => a - b);

  for (const n of folders) {
    const code = `r-${n.padStart(2, "0")}`;
    const dir = path.join(SRC, n);
    const files = fs.readdirSync(dir).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));
    const main = files.find((f) => f.toLowerCase() === `${n}.png`);
    const posters = files.filter((f) => f !== main && POSTER.test(f));
    if (!main) throw new Error(`Folder ${n}: main image ${n}.png not found`);
    if (posters.length !== 1) throw new Error(`Folder ${n}: expected exactly one poster, found ${posters.length}: ${posters.join(", ")}`);
    const scenes = files.filter((f) => f !== main && f !== posters[0]).sort();

    const out = path.join(OUT, "products", code);
    fs.rmSync(out, { recursive: true, force: true });
    ensure(out);
    const list = [];
    const save = async (img, name) => {
      const file = path.join(out, `${name}.webp`);
      await webp(img).toFile(file);
      list.push(pub(file));
    };

    await save(fit(path.join(dir, main)), "photo");
    for (const [i, s] of scenes.entries()) await save(fit(path.join(dir, s)), `scene-${i + 1}`);
    // texture close-up: centre crop of the main photo
    const m = await sharp(path.join(dir, main)).metadata();
    const side = Math.round(Math.min(m.width, m.height) * 0.42);
    await save(
      sharp(path.join(dir, main))
        .extract({ left: Math.round((m.width - side) / 2), top: Math.round((m.height - side) / 2), width: side, height: side })
        .resize(800, 800),
      "closeup",
    );
    await save(fit(path.join(dir, posters[0]), 1500), "poster");
    manifest[code.toUpperCase()] = list;
    console.log(`${code}: photo + ${scenes.length} scenes + closeup + poster`);
  }

  // R-25 Grand Festive Rangoli Set: keep the existing photo/closeup, refresh the poster.
  const set = path.join(OUT, "products", "r-25");
  ensure(set);
  if (fs.existsSync(path.join(SRC, "Common.png"))) await webp(fit(path.join(SRC, "Common.png"), 1500)).toFile(path.join(set, "poster.webp"));
  manifest["R-25"] = ["photo", "closeup", "poster"].map((f) => path.join(set, `${f}.webp`)).filter((f) => fs.existsSync(f)).map(pub);

  // Overview of all 24 designs, used in the gallery.
  if (fs.existsSync(path.join(SRC, "24 rangoli.png"))) {
    ensure(path.join(OUT, "gallery"));
    await webp(fit(path.join(SRC, "24 rangoli.png"), 1500)).toFile(path.join(OUT, "gallery", "collection-24.webp"));
  }

  fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
  // Next.js caches resized images by path; clear it so replaced photos show up immediately.
  fs.rmSync(path.resolve(process.cwd(), ".next/cache/images"), { recursive: true, force: true });
  console.log(`Wrote ${Object.keys(manifest).length} products to ${path.relative(process.cwd(), MANIFEST)}`);
}

run().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
