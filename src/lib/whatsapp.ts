import { SITE } from "./site";
import type { Lang } from "./i18n";

type Named = { name: string; nameMr?: string; code: string };

export type WaIntent =
  | ({ type: "product" } & Named)
  | { type: "general" }
  | { type: "custom"; details?: string }
  | ({ type: "delivery" } & Partial<Named>)
  | { type: "cart"; items: (Named & { qty: number })[] }
  | { type: "contact"; name?: string; city?: string; message?: string };

const pick = (n: { name?: string; nameMr?: string }, lang: Lang) => (lang === "mr" && n.nameMr) || n.name || "";

export function waMessage(intent: WaIntent, lang: Lang = "en"): string {
  if (lang === "mr") {
    const G = "नमस्कार रेवती आर्ट अँड क्राफ्ट्स,";
    switch (intent.type) {
      case "product":
        return `${G} मला ${pick(intent, lang)} (${intent.code}) मध्ये रस आहे. कृपया किंमत, उपलब्ध डिझाइन्स, रंग आणि डिलिव्हरीची माहिती पाठवा.`;
      case "general":
        return `${G} मला तुमच्या हाताने बनवलेल्या फर वूल रांगोळी संग्रहाबद्दल अधिक माहिती हवी आहे. कृपया कॅटलॉग आणि किंमती पाठवा.`;
      case "custom":
        return `${G} मला मागणीनुसार हाताने बनवलेल्या रांगोळीची ऑर्डर द्यायची आहे.${intent.details ? `\n\nमाझी गरज: ${intent.details}` : ""}\n\nकृपया डिझाइनचे पर्याय, किंमत आणि लागणारा वेळ कळवा.`;
      case "delivery":
        return intent.name && intent.code
          ? `${G} कृपया ${pick(intent, lang)} (${intent.code}) ची किंमत आणि माझ्या ठिकाणी डिलिव्हरीची माहिती (शुल्क व वेळ) पाठवा.`
          : `${G} कृपया तुमच्या किंमती आणि डिलिव्हरीची माहिती (शुल्क, वेळ आणि तुम्ही डिलिव्हरी करता ती ठिकाणे) पाठवा.`;
      case "cart": {
        const lines = intent.items.map((i, n) => `${n + 1}. ${pick(i, lang)} (${i.code}) × ${i.qty}`).join("\n");
        return `${G} मला खालील उत्पादनांमध्ये रस आहे:\n\n${lines}\n\nकृपया किंमत, उपलब्ध डिझाइन्स, रंग आणि डिलिव्हरीची माहिती पाठवा.`;
      }
      case "contact":
        return `${G}${intent.name ? ` मी ${intent.name}${intent.city ? `, ${intent.city} येथून` : ""}.` : ""}\n\n${intent.message || "मला तुमच्या उत्पादनांबद्दल अधिक माहिती हवी आहे."}`;
    }
  }

  const GREETING = "Hello Revati Art and Crafts,";
  switch (intent.type) {
    case "product":
      return `${GREETING} I am interested in ${intent.name} (${intent.code}). Please share the price, available designs, colours and delivery details.`;
    case "general":
      return `${GREETING} I would like to know more about your handmade fur wool rangoli collection. Please share the catalogue and prices.`;
    case "custom":
      return `${GREETING} I would like to place a custom handmade rangoli order.${intent.details ? `\n\nMy requirement: ${intent.details}` : ""}\n\nPlease share the design options, price and time required.`;
    case "delivery":
      return intent.name && intent.code
        ? `${GREETING} Please share the price and delivery details (charges and time) for ${intent.name} (${intent.code}) to my location.`
        : `${GREETING} Please share your pricing and delivery details (charges, time and areas you deliver to).`;
    case "cart": {
      const lines = intent.items.map((i, n) => `${n + 1}. ${i.name} (${i.code}) × ${i.qty}`).join("\n");
      return `${GREETING} I am interested in the following products:\n\n${lines}\n\nPlease share the price, available designs, colours and delivery details.`;
    }
    case "contact":
      return `${GREETING}${intent.name ? ` this is ${intent.name}${intent.city ? ` from ${intent.city}` : ""}.` : ""}\n\n${intent.message || "I would like to know more about your products."}`;
  }
}

export function waLink(intent: WaIntent, number: string = SITE.defaultWhatsApp, lang: Lang = "en"): string {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(waMessage(intent, lang))}`;
}
