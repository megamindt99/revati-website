import type { Category, DB, GalleryItem, Product } from "./types";
import PRODUCT_IMAGES from "./product-images.json";
import { ANNOUNCEMENT_MR, CARE_STD_MR, CARE_TEALIGHT_MR, CATEGORY_MR, FEATURES_R15_MR, FEATURES_STD_MR, FEATURES_TEALIGHT_MR, MATERIAL_MR, PRODUCT_MR } from "./seed-mr";

const NOW = "2026-11-08T10:00:00.000Z";

const CATEGORIES_EN: Category[] = [
  { id: "cat-premium", slug: "premium-rangoli-sets", name: "Premium Rangoli Sets", nameMr: "प्रीमियम रांगोळी सेट", description: "Statement rangoli with our finest detailing, made to be the centrepiece of your pooja room or entrance.", image: "/products/r-25/photo.webp", order: 1 },
  { id: "cat-grand", slug: "grand-festive-rangoli-sets", name: "Grand Festive Rangoli Sets", nameMr: "भव्य उत्सवी रांगोळी सेट", description: "Multi-piece arrangements and torans for Diwali, Gudi Padwa, weddings and grand celebrations.", image: "/products/r-24/scene-2.webp", order: 2 },
  { id: "cat-peacock", slug: "peacock-rangoli-designs", name: "Peacock Rangoli Designs", nameMr: "मोर रांगोळी", description: "The graceful peacock, symbol of beauty and prosperity, worked in jewel-toned fur wool.", image: "/products/r-01/scene-2.webp", order: 3 },
  { id: "cat-floral", slug: "floral-rangoli-designs", name: "Floral Rangoli Designs", nameMr: "फुलांची रांगोळी", description: "Lotus, star flowers, petals and blossoms, bright floral rangoli for everyday and festive décor.", image: "/products/r-21/scene-1.webp", order: 4 },
  { id: "cat-decorative", slug: "decorative-rangoli-sets", name: "Decorative Rangoli Sets", nameMr: "सजावटीची रांगोळी", description: "Kalash, diya, swirls and tea-light holders, decorative accents that brighten any corner.", image: "/products/r-18/scene-2.webp", order: 5 },
  { id: "cat-custom", slug: "custom-handmade-designs", name: "Custom Handmade Designs", nameMr: "मागणीनुसार डिझाइन", description: "Your idea, your colours, your size. Tell us what you have in mind and we will handcraft it for you.", image: "/products/r-04/scene-1.webp", order: 6 },
];

export const SEED_CATEGORIES: Category[] = CATEGORIES_EN.map((c) => ({ ...c, descriptionMr: CATEGORY_MR[c.id] }));

const CARE_STD =
  "Store flat in a dry place, away from moisture and direct sunlight. To clean, gently shake or dust with a soft brush. Do not wash, iron or keep near open flames. Place on a clean, dry surface and reuse year after year.";
const CARE_TEALIGHT =
  "Use only a standard tea-light in the metal cup provided in the centre and never leave a lit candle unattended. Keep away from curtains and children. Store flat in a dry place and dust gently with a soft brush.";
const MATERIAL = "Soft, vibrant fur wool yarn, hand-fixed strand by strand on a durable backing.";
const FEATURES_STD = ["100% handmade", "Reusable & long lasting", "Ready to place, no mess", "Perfect for pooja & festivals", "Ideal gift option"];

type P = Omit<Product, "id" | "slug" | "images" | "createdAt" | "updatedAt" | "material" | "care" | "features" | "availability" | "tags"> &
  Partial<Pick<Product, "material" | "care" | "features" | "availability" | "tags">>;

const slugify = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function make(p: P, i: number): Product {
  const c = p.code.toLowerCase();
  const tealight = p.care === CARE_TEALIGHT;
  const mr = PRODUCT_MR[p.code];
  return {
    shortDescriptionMr: mr?.[0],
    descriptionMr: mr?.[1],
    materialMr: MATERIAL_MR,
    careMr: tealight ? CARE_TEALIGHT_MR : CARE_STD_MR,
    featuresMr: p.code === "R-25" ? FEATURES_R15_MR : tealight ? FEATURES_TEALIGHT_MR : FEATURES_STD_MR,
    id: `prd-${c}`,
    slug: `${c}-${slugify(p.name)}`,
    images: (PRODUCT_IMAGES as Record<string, string[]>)[p.code] ?? [`/products/${c}/photo.webp`],
    material: MATERIAL,
    care: CARE_STD,
    features: FEATURES_STD,
    availability: "in_stock",
    tags: [],
    createdAt: new Date(Date.parse(NOW) + i * 60000).toISOString(),
    updatedAt: NOW,
    price: null,
    ...p,
  };
}

const RAW: P[] = [
  {
    code: "R-25", name: "Grand Festive Rangoli Set", nameMr: "भव्य उत्सवी रांगोळी सेट", categoryId: "cat-premium", featured: true,
    shortDescription: "Handmade multi-design fur wool rangoli set: peacock, mandala, lotus, diyas, toran and more.",
    description:
      "Our most celebrated creation. The R-25 Grand Festive Rangoli Set brings together a complete festive arrangement in one collection: a swastik toran, a majestic peacock, a layered floral mandala, twin diyas, a lotus, star flowers, petal fans, a pinwheel and a rainbow swirl. Every piece is handcrafted from soft fur wool in rich, festive colours.\n\nArrange the pieces together as one grand rangoli for Diwali, Gudi Padwa or a housewarming, or spread them across your entrance, pooja room and living room. Because the set is reusable, you can rearrange it every festival for a fresh new look.",
    colours: ["Red", "Yellow", "Green", "Blue", "Purple", "White", "Orange", "Pink"],
    features: ["Complete multi-design set (premium look)", "Reusable & long lasting", "100% handmade", "Perfect for festivals & home décor", "Rearrange into many layouts"],
    tags: ["set", "diwali", "peacock", "mandala", "toran"],
  },
  {
    code: "R-05", name: "Shubh Labh Swastik Rangoli", nameMr: "शुभ लाभ स्वस्तिक रांगोळी", categoryId: "cat-grand", featured: false,
    shortDescription: "Auspicious rectangular swastik rangoli with a marigold-yellow border, ideal for doorsteps.",
    description:
      "A classic threshold rangoli featuring the auspicious swastik flanked by sacred lines, worked in pure white fur wool on a deep red ground and framed with a cheerful marigold-yellow border.\n\nPlace it at your main door, in front of the pooja ghar or beneath the tulsi vrindavan to welcome prosperity and good fortune every day.",
    colours: ["Red", "White", "Yellow"], tags: ["swastik", "entrance", "pooja"],
  },
  {
    code: "R-02", name: "Floral Mandala Fur Wool Rangoli", nameMr: "फुलांची मंडल रांगोळी", categoryId: "cat-premium", featured: true,
    shortDescription: "Layered mandala with a red star-flower heart, golden ring and swirling petals.",
    description:
      "An eye-catching round mandala with a red eight-petal flower at its heart, ringed in golden yellow and surrounded by swirling petals in white, orange, yellow and bottle green.\n\nIts balanced, circular form makes it a beautiful centrepiece for the living room, pooja space or festive entrance.",
    colours: ["Red", "Yellow", "White", "Orange", "Bottle Green"], tags: ["mandala", "round"],
  },
  {
    code: "R-03", name: "Auspicious Swastik Swirl Rangoli", nameMr: "शुभ स्वस्तिक फर वूल रांगोळी", categoryId: "cat-premium", featured: false,
    shortDescription: "A red swastik at the centre of rolling yellow, purple and peach petals.",
    description:
      "A joyful, auspicious design: a red and white swastik medallion sits within a green ring, surrounded by rolling petals of yellow, purple and peach outlined in black.\n\nPerfect for pooja, griha pravesh and every shubh occasion.",
    colours: ["Yellow", "Purple", "Peach", "Red", "White", "Green", "Black"], tags: ["swastik", "pooja"],
  },
  {
    code: "R-19", name: "Traditional Kalash Rangoli", nameMr: "पारंपरिक कलश आकाराची रांगोळी", categoryId: "cat-decorative", featured: false,
    shortDescription: "Kalash-shaped rangoli in bands of yellow, red, orange and teal.",
    description:
      "Inspired by the sacred kalash, symbol of abundance and new beginnings. Bands of yellow, red and orange are outlined in teal and topped with a rising flame-orange crest.\n\nA meaningful choice for Gudi Padwa, griha pravesh, Satyanarayan pooja and festive gifting.",
    colours: ["Yellow", "Red", "Orange", "Teal"], tags: ["kalash", "gudi padwa"],
  },
  {
    code: "R-15", name: "Blossom Flower Rangoli", nameMr: "फुलाच्या आकाराची फर वूल रांगोळी", categoryId: "cat-floral", featured: false,
    shortDescription: "Eight-petal blossom in magenta and lavender with a white and violet centre.",
    description:
      "A graceful eight-petal blossom in rich magenta and soft lavender, each petal outlined in black for definition, with a white and deep-violet centre.\n\nAdds an elegant pop of colour to your pooja room, entrance or side table.",
    colours: ["Purple", "Lavender", "Pink", "White", "Black"], tags: ["flower"],
  },
  {
    code: "R-09", name: "Pinwheel Fur Wool Rangoli", nameMr: "भिंगरी डिझाइन रांगोळी", categoryId: "cat-decorative", featured: false,
    shortDescription: "Bold red and yellow pinwheel outlined in deep teal.",
    description:
      "A lively pinwheel design in bold red and golden yellow, outlined in deep teal. Its geometric movement brings energy and cheer to any space.\n\nLooks lovely on its own or alongside other pieces for a festive arrangement.",
    colours: ["Red", "Yellow", "Teal"], tags: ["geometric"],
  },
  {
    code: "R-01", name: "Peacock Fur Wool Rangoli", nameMr: "मोराच्या आकाराची फर वूल रांगोळी", categoryId: "cat-peacock", featured: true,
    shortDescription: "A majestic blue peacock with green plumes, a lotus and a sunburst crown.",
    description:
      "The peacock, India's national bird and a symbol of grace and prosperity, rendered in jewel-toned fur wool. A royal-blue peacock with green and yellow plumes stands on a pink lotus, framed by a radiant sunburst of red, orange and yellow.\n\nOne of our most loved designs, perfect for Diwali, weddings and festive living rooms.",
    colours: ["Blue", "Green", "Yellow", "Orange", "Red", "Pink", "White"], tags: ["peacock", "mor"],
  },
  {
    code: "R-06", name: "Elegant Petal Fur Wool Rangoli", nameMr: "फुलाच्या पाकळ्यांच्या आकाराची रांगोळी", categoryId: "cat-floral", featured: false,
    shortDescription: "Semi-circular fan of rani-pink petals with a yellow and purple base.",
    description:
      "A semi-circular fan of rani-pink petals edged in teal, rising from a yellow and purple base. Use it on its own at a doorway or in pairs to frame a larger rangoli.\n\nAlso available in teal, yellow and purple colourways on enquiry.",
    colours: ["Pink", "Teal", "Yellow", "Purple"], tags: ["fan", "petal"],
  },
  {
    code: "R-17", name: "Star Flower Fur Wool Rangoli", nameMr: "ताऱ्याच्या आकाराची फुलांची रांगोळी", categoryId: "cat-floral", featured: false,
    shortDescription: "A teal star framing a red and yellow flower with a purple heart.",
    description:
      "A six-point teal star framing a vibrant red and yellow flower with a purple heart. Cheerful, compact and easy to place anywhere.",
    colours: ["Teal", "Red", "Yellow", "Purple"], tags: ["star", "flower"],
  },
  {
    code: "R-18", name: "Diya Design Fur Wool Rangoli", nameMr: "दिव्याच्या आकाराची रांगोळी", categoryId: "cat-decorative", featured: true,
    shortDescription: "A glowing diya with a golden flame resting on teal leaves.",
    description:
      "The diya, the eternal symbol of light and hope. A red and orange diya with a golden flame rests on a bed of teal leaves.\n\nA must-have for Diwali, Deepotsav and every evening aarti.",
    colours: ["Red", "Orange", "Yellow", "Teal"], tags: ["diya", "diwali"],
  },
  {
    code: "R-14", name: "Round Flower Fur Wool Rangoli", nameMr: "गोलाकार फुलांची फर वूल रांगोळी", categoryId: "cat-floral", featured: false,
    shortDescription: "Eight-point red and orange flower on a lush green round base.",
    description:
      "An eight-pointed red and orange flower with a yellow centre on a lush green round base, edged with soft magenta. Bright, balanced and festive.",
    colours: ["Green", "Red", "Orange", "Yellow", "Pink"], tags: ["round", "flower"],
  },
  {
    code: "R-21", name: "Lotus Design Fur Wool Rangoli", nameMr: "कमळाच्या आकाराची फर वूल रांगोळी", categoryId: "cat-floral", featured: true,
    shortDescription: "A blooming pink and lavender lotus on layered green leaves.",
    description:
      "The sacred lotus, symbol of purity and Goddess Lakshmi. Layered petals in rani pink and lavender bloom above rows of green and teal leaves.\n\nPerfect for Lakshmi pooja, Diwali and the pooja room.",
    colours: ["Pink", "Lavender", "Green", "Teal"], tags: ["lotus", "kamal", "lakshmi"],
  },
  {
    code: "R-12", name: "Colourful Swirl Fur Wool Rangoli", nameMr: "रंगीत घुमटाकार रांगोळी", categoryId: "cat-decorative", featured: false,
    shortDescription: "Rainbow swirl of blue, red, green, yellow, purple and peach.",
    description:
      "A playful rainbow swirl in blue, red, green, yellow, purple and peach, each segment outlined in black. A modern-meets-traditional piece that kids and adults both love.",
    colours: ["Blue", "Red", "Green", "Yellow", "Purple", "Peach", "Black"], tags: ["swirl", "rainbow"],
  },
  {
    code: "R-24", name: "Traditional Swastik & Floral Rangoli Set", nameMr: "स्वस्तिक व फुलांच्या डिझाइनची पारंपरिक रांगोळी", categoryId: "cat-grand", featured: true,
    shortDescription: "Swastik panel with twin petal fans and a swirling swastik medallion.",
    description:
      "A traditional festive set: a Shubh swastik panel flanked by two rani-pink petal fans, paired with a swirling swastik medallion in yellow, purple and peach.\n\nArrange it at your entrance for a complete, ready-made festive welcome.",
    colours: ["Red", "White", "Yellow", "Pink", "Purple", "Peach", "Teal"], tags: ["set", "swastik", "entrance"],
  },
  {
    code: "R-11", name: "Rangoli Toran (Door Border)", nameMr: "रांगोळी तोरण (दाराच्या सजावटीसाठी)", categoryId: "cat-grand", featured: true,
    shortDescription: "Swastik toran with marigold fans and leaves for the threshold.",
    description:
      "Frame your doorway the traditional way. A row of white swastiks on a red band, with marigold-style fans and green leaves hanging below, all handcrafted in fur wool.\n\nUse it along the threshold as a floor border, or above the door as a festive toran.",
    colours: ["Red", "White", "Orange", "Yellow", "Green"], tags: ["toran", "door", "border"],
  },
  {
    code: "R-07", name: "Flower Tea-light Holder Rangoli", nameMr: "फुलांच्या आकाराची रांगोळी (टी-लाईट होल्डर)", categoryId: "cat-decorative", featured: false,
    shortDescription: "Coral flower with green leaves and a tea-light at the centre.",
    description:
      "A plush coral flower with deep green leaves and a tea-light holder at its centre. Light it for evening aarti or arrange several together for a glowing Diwali display.",
    colours: ["Peach", "Bottle Green"], care: CARE_TEALIGHT, tags: ["tea-light", "diwali", "candle"],
    features: ["Tea-light holder in the centre", "100% handmade", "Reusable & long lasting", "Perfect for Diwali & festivals", "Ideal gift option"],
  },
  {
    code: "R-08", name: "Sunflower Tea-light Holder Rangoli", nameMr: "सूर्यफूल आकाराची रांगोळी (टी-लाईट होल्डर)", categoryId: "cat-decorative", featured: false,
    shortDescription: "Orange and maroon sunflower petals around a tea-light holder.",
    description:
      "Layers of sunny orange and rich maroon petals bloom around a central tea-light. Warm and festive, it makes a beautiful Diwali gift.",
    colours: ["Orange", "Maroon"], care: CARE_TEALIGHT, tags: ["tea-light", "diwali", "candle", "sunflower"],
    features: ["Tea-light holder in the centre", "100% handmade", "Reusable & long lasting", "Perfect for Diwali & festivals", "Ideal gift option"],
  },
  {
    code: "R-16", name: "Auspicious Swastik Rangoli", nameMr: "शुभ स्वस्तिक रांगोळी", categoryId: "cat-premium", featured: false,
    shortDescription: "Maroon swastik on white, ringed in fresh green and teal.",
    description:
      "A serene, auspicious design: a maroon swastik with four sacred dots on a white ground, ringed in fresh green and teal. Traditional, simple and timeless.",
    colours: ["Maroon", "White", "Green", "Teal"], tags: ["swastik", "pooja"],
  },
  {
    code: "R-10", name: "Elegant Floral Rangoli", nameMr: "आकर्षक फुलांची रांगोळी", categoryId: "cat-floral", featured: false,
    shortDescription: "Red teardrop petals on yellow, ringed in teal.",
    description:
      "Eight red teardrop petals on a golden-yellow bloom, finished with a teal scalloped border. Cheerful and elegant for everyday décor.",
    colours: ["Red", "Yellow", "Teal"], tags: ["flower"],
  },
  {
    code: "R-13", name: "Vibrant Multicolour Flower Rangoli", nameMr: "रंगीत आणि आकर्षक फुलांची रांगोळी", categoryId: "cat-floral", featured: false,
    shortDescription: "Yellow star-bloom outlined in black with jewel-toned accents.",
    description:
      "A striking yellow star-bloom outlined in black, with jewel-toned petals of red, blue, purple and green and a red and orange heart.",
    colours: ["Yellow", "Black", "Red", "Blue", "Purple", "Green", "Orange"], tags: ["flower"],
  },
  {
    code: "R-04", name: "Multicolour Floral Rangoli", nameMr: "बहुरंगी फुलांची सुंदर रांगोळी", categoryId: "cat-floral", featured: true,
    shortDescription: "Green and yellow leaf-petals with red and white fans.",
    description:
      "A rich, festive bloom: six layered leaf-petals in bottle green, lime and yellow alternate with striped red-and-white fans, all around a red, white and orange centre and finished with a black outline.",
    colours: ["Bottle Green", "Green", "Yellow", "Red", "White", "Orange", "Black"], tags: ["flower"],
  },
  {
    code: "R-20", name: "Teardrop Fur Wool Rangoli", nameMr: "थेंबाच्या आकाराची फर वूल रांगोळी", categoryId: "cat-decorative", featured: false,
    shortDescription: "Graceful teardrop in teal and green with a golden heart.",
    description:
      "A graceful teardrop in layers of teal and green with a golden yellow heart. Lovely in pairs on either side of a doorway or around a larger rangoli.",
    colours: ["Teal", "Green", "Yellow"], tags: ["teardrop"],
  },
  {
    code: "R-23", name: "Floral Border Rangoli", nameMr: "फुलांची बॉर्डर रांगोळी", categoryId: "cat-floral", featured: false,
    shortDescription: "Flower-and-leaf border in pink, white and green.",
    description:
      "A long floral border with pink-and-white flowers alternating with green leaf crosses. Perfect for doorways, steps, pooja platforms and table runners.",
    colours: ["Pink", "White", "Green", "Red"], tags: ["border"],
  },
  {
    code: "R-22", name: "Round Fur Wool Rangoli", nameMr: "गोलाकार फर वूल रांगोळी", categoryId: "cat-decorative", featured: false,
    shortDescription: "Concentric orange, purple and neon-lime circles.",
    description:
      "Bold concentric rings of orange and purple around a bright lime centre. Modern and minimal, it suits contemporary homes and festive corners alike.",
    colours: ["Orange", "Purple", "Lime"], tags: ["round"],
  },
];

export const SEED_PRODUCTS: Product[] = [...RAW].sort((a, b) => a.code.localeCompare(b.code)).map(make);

const G = (id: string, src: string, alt: string, category: GalleryItem["category"], order: number): GalleryItem => ({ id, src, alt, category, order });

export const SEED_GALLERY: GalleryItem[] = [
  G("g-01", "/products/r-25/photo.webp", "Grand festive fur wool rangoli set arranged on the floor", "festival", 1),
  G("g-02", "/gallery/collection-24.webp", "All 24 Revati fur wool rangoli designs, R-01 to R-24", "designs", 2),
  G("g-03", "/products/r-01/scene-2.webp", "Peacock rangoli with brass diyas on a marble floor", "festival", 3),
  G("g-04", "/gallery/crafting-grand-set.webp", "Hands arranging the grand festive rangoli set", "craft", 4),
  G("g-05", "/products/r-24/scene-2.webp", "Swastik toran and floral rangoli at a decorated entrance", "festival", 5),
  G("g-06", "/products/r-21/scene-1.webp", "Lotus rangoli in a festive home", "festival", 6),
  G("g-07", "/products/r-01/closeup.webp", "Close-up of the peacock's fur wool texture", "closeups", 7),
  G("g-08", "/products/r-11/scene-2.webp", "Rangoli toran above a window", "festival", 8),
  G("g-09", "/products/r-03/scene-2.webp", "Shubh swastik rangoli in a pooja corner", "festival", 9),
  G("g-10", "/gallery/crafting-shubh-labh.webp", "Handcrafting a Shubh swastik rangoli", "craft", 10),
  G("g-11", "/products/r-18/scene-2.webp", "Diya rangoli at a Diwali entryway", "festival", 11),
  G("g-12", "/products/r-02/closeup.webp", "Close-up of the floral mandala", "closeups", 12),
  G("g-13", "/products/r-05/scene-2.webp", "Shubh labh swastik rangoli at a Ganesha shrine", "festival", 13),
  G("g-14", "/products/r-07/scene-2.webp", "Flower tea-light rangoli at a Ganesha pooja", "festival", 14),
  G("g-15", "/products/r-04/photo.webp", "Multicolour floral rangoli", "designs", 15),
  G("g-16", "/products/r-12/scene-1.webp", "Colourful swirl rangoli on a festive floor", "festival", 16),
  G("g-17", "/gallery/wool-colours.webp", "Fur wool colour palette", "closeups", 17),
  G("g-18", "/products/r-20/scene-2.webp", "Teardrop rangoli as a hanging wall décor", "festival", 18),
  G("g-19", "/products/r-15/photo.webp", "Eight-petal magenta flower rangoli", "designs", 19),
  G("g-20", "/products/r-23/scene-1.webp", "Floral border rangoli at a window", "festival", 20),
  G("g-21", "/products/r-12/closeup.webp", "Close-up of the rainbow swirl", "closeups", 21),
  G("g-22", "/products/r-17/photo.webp", "Star flower rangoli", "designs", 22),
  G("g-23", "/products/r-22/scene-2.webp", "Round rangoli at a doorway", "festival", 23),
  G("g-24", "/products/r-21/closeup.webp", "Close-up of the lotus petals", "closeups", 24),
];

export function seedDB(): DB {
  return {
    categories: SEED_CATEGORIES,
    products: SEED_PRODUCTS,
    enquiries: [],
    gallery: SEED_GALLERY,
    settings: {
      announcementMr: ANNOUNCEMENT_MR,
      announcement: "Festive orders open · Handmade fur wool rangoli · Enquire on WhatsApp for price & delivery",
      heroImages: ["/products/r-25/photo.webp", "/products/r-01/scene-2.webp", "/products/r-21/scene-1.webp", "/products/r-02/scene-2.webp", "/products/r-24/scene-2.webp"],
      whatsappNumber: "919637930252",
      phoneDisplay: "+91 96379 30252",
      email: "",
      address: "",
      instagram: "",
      facebook: "",
      testimonials: [],
    },
  };
}
