// Wool colour names → swatch colours used across the UI and admin.
export const WOOL_COLOURS: Record<string, string> = {
  Red: "#d42a2a",
  Maroon: "#7d1f2e",
  Orange: "#f2700c",
  Yellow: "#f7c51b",
  "Golden Yellow": "#e8a90f",
  Green: "#3c9a2d",
  "Bottle Green": "#11624a",
  Teal: "#138078",
  Lime: "#c6e92b",
  Blue: "#1f4fc9",
  Purple: "#6c2ba0",
  Lavender: "#b07ad8",
  Pink: "#e0397c",
  Peach: "#f58a6e",
  White: "#f8f6f2",
  Black: "#1d1a1a",
};

export const COLOUR_NAMES = Object.keys(WOOL_COLOURS);

export const COLOUR_MR: Record<string, string> = {
  Red: "लाल",
  Maroon: "मरून",
  Orange: "नारंगी",
  Yellow: "पिवळा",
  "Golden Yellow": "सोनेरी पिवळा",
  Green: "हिरवा",
  "Bottle Green": "गडद हिरवा",
  Teal: "मोरपंखी",
  Lime: "पोपटी",
  Blue: "निळा",
  Purple: "जांभळा",
  Lavender: "लव्हेंडर",
  Pink: "गुलाबी",
  Peach: "पीच",
  White: "पांढरा",
  Black: "काळा",
};

export const colourName = (name: string, lang: "en" | "mr") => (lang === "mr" ? COLOUR_MR[name] ?? name : name);

export const colourHex = (name: string) => WOOL_COLOURS[name] ?? "#cccccc";
