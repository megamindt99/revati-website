// Converts the raw brand assets in "../Revati Art and Crafts" into optimised
// web images under public/. Run with: npm run images
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = path.resolve(process.cwd(), "../Revati Art and Crafts");
const ORIG = path.join(SRC, "Original");
const OUT = path.resolve(process.cwd(), "public");

// product code -> [raw photo, promotional poster]
const MAP = {
  "r-01": ["WhatsApp Image 2026-11-08 at 11.21.03 AM (1)(3).jpeg", "1.png"],
  "r-02": ["WhatsApp Image 2026-11-08 at 11.21.04 AM (2)(1).jpeg", "2.png"],
  "r-03": ["WhatsApp Image 2026-11-08 at 11.21.04 AM(2).jpeg", "3.png"],
  "r-04": ["WhatsApp Image 2026-11-08 at 11.21.05 AM (1)(2).jpeg", "5.png"],
  "r-05": ["WhatsApp Image 2026-11-08 at 11.21.05 AM (2)(2).jpeg", "6.png"],
  "r-06": ["WhatsApp Image 2026-11-08 at 11.21.05 AM (3)(2).jpeg", "4.png"],
  "r-07": ["WhatsApp Image 2026-11-08 at 11.21.05 AM(2).jpeg", "7.png"],
  "r-08": ["WhatsApp Image 2026-11-08 at 11.21.06 AM (1)(2).jpeg", "8.png"],
  "r-09": ["WhatsApp Image 2026-11-08 at 11.21.06 AM (2)(2).jpeg", "9.png"],
  "r-10": ["WhatsApp Image 2026-11-08 at 11.21.06 AM(1).jpeg", "10.png"],
  "r-11": ["WhatsApp Image 2026-11-08 at 11.21.07 AM (1)(2).jpeg", "11.png"],
  "r-12": ["WhatsApp Image 2026-11-08 at 11.21.07 AM(2).jpeg", "12.png"],
  "r-13": ["WhatsApp Image 2026-11-08 at 11.21.08 AM (1)(2).jpeg", "13.png"],
  "r-14": ["WhatsApp Image 2026-11-08 at 11.21.03 AM(1).jpeg", "14.png"],
  "r-15": ["WhatsApp Image 2026-11-08 at 11.21.08 AM (2).jpeg", "40.png"],
  "r-16": ["WhatsApp Image 2026-11-08 at 11.21.04 AM (1)(2).jpeg", "15.png"],
  "r-17": ["IMG_4826.jpeg", "24.png"],
  "r-18": ["IMG_4825.jpeg", "23.png"],
  "r-19": ["IMG_4823.jpeg", "22.png"],
  "r-20": ["IMG_4822.jpeg", "21.png"],
  "r-21": ["IMG_4821.jpeg", "20.png"],
  "r-22": ["IMG_4817.jpeg", "19.png"],
  "r-23": ["IMG_4818.jpeg", "18.png"],
  "r-24": ["IMG_4819(1).jpeg", "17.png"],
  "r-25": ["IMG_4820.jpeg", "16.png"],
};

const webp = (img, q = 82) => img.webp({ quality: q, effort: 5 });
const ensure = (d) => fs.mkdirSync(d, { recursive: true });

async function run() {
  if (!fs.existsSync(SRC)) {
    console.error("Source folder not found:", SRC);
    process.exit(1);
  }
  for (const [code, [photo, poster]] of Object.entries(MAP)) {
    const dir = path.join(OUT, "products", code);
    ensure(dir);
    const photoPath = path.join(ORIG, photo);
    // 1. main photo
    await webp(sharp(photoPath).rotate().resize({ width: 1400, height: 1400, fit: "inside" })).toFile(path.join(dir, "photo.webp"));
    // 2. texture close-up: centre crop of the raw photo
    const m = await sharp(photoPath).rotate().metadata();
    const side = Math.round(Math.min(m.width, m.height) * 0.42);
    await webp(
      sharp(photoPath).rotate().extract({
        left: Math.round((m.width - side) / 2),
        top: Math.round((m.height - side) / 2),
        width: side,
        height: side,
      }).resize(900, 900)
    ).toFile(path.join(dir, "closeup.webp"));
    // 3. promotional poster
    await webp(sharp(path.join(SRC, poster)).resize({ width: 1200 })).toFile(path.join(dir, "poster.webp"));
    console.log("✓", code);
  }

  // Craftsmanship crops taken from the posters (hands at work)
  const g = path.join(OUT, "gallery");
  ensure(g);
  const crops = [
    ["40.png", { left: 26, top: 995, width: 242, height: 136 }, "crafting-grand-set.webp"],
    ["1.png", { left: 38, top: 958, width: 358, height: 182 }, "crafting-shubh-labh.webp"],
  ];
  for (const [file, box, name] of crops) {
    await webp(sharp(path.join(SRC, file)).extract(box).resize({ width: 900 })).toFile(path.join(g, name));
  }
  // Wool colour swatches strip from the R-15 poster
  await webp(sharp(path.join(SRC, "40.png")).extract({ left: 292, top: 1000, width: 880, height: 112 }).resize({ width: 1400 })).toFile(path.join(g, "wool-colours.webp"));

  // Open Graph image (1200x630) from the R-15 poster
  const og = await sharp(path.join(SRC, "40.png")).resize(1200, 630, { fit: "cover", position: "centre" }).jpeg({ quality: 82 }).toBuffer();
  fs.writeFileSync(path.join(OUT, "og-image.jpg"), og);
  console.log("✓ gallery + og image");
}

run();
