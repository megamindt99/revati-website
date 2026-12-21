import type { Category, Product } from "./types";

export type Lang = "en" | "mr";
export const LANG_COOKIE = "lang";

/**
 * UI dictionary: key -> [English, Marathi].
 * Markers used by <Rich>: *word = gold italic accent, ~word = rani/maroon italic accent.
 */
const D = {
  // navigation & chrome
  "nav.home": ["Home", "मुख्यपृष्ठ"],
  "nav.shop": ["Shop Products", "उत्पादने"],
  "nav.collection": ["Our Collection", "आमचा संग्रह"],
  "nav.gallery": ["Gallery", "गॅलरी"],
  "nav.about": ["About Us", "आमच्याबद्दल"],
  "nav.contact": ["Contact Us", "संपर्क"],
  "nav.enquiryList": ["My Enquiry List", "माझी चौकशी यादी"],
  "nav.openMenu": ["Open menu", "मेनू उघडा"],
  "nav.closeMenu": ["Close menu", "मेनू बंद करा"],
  "nav.skip": ["Skip to content", "मुख्य मजकुराकडे जा"],
  "lang.label": ["Language", "भाषा"],
  "header.whatsapp": ["WhatsApp", "व्हॉट्सॲप"],
  "header.chat": ["Chat on WhatsApp", "व्हॉट्सॲपवर बोला"],
  "header.list": ["Enquiry list, {n} items", "चौकशी यादी, {n} नग"],
  "brand.tagline": ["Handmade Creations for Your Home", "तुमच्या घरासाठी हाताने बनवलेली कलाकृती"],
  "brand.taglineAlt": ["तुमच्या घरासाठी हाताने बनवलेली कलाकृती", "Handmade Creations for Your Home"],
  "brand.subline": ["हाताने बनवलेली फर वूल रांगोळी", "Handmade fur wool rangoli"],

  // WhatsApp
  "wa.enquire": ["Enquire on WhatsApp", "व्हॉट्सॲपवर चौकशी करा"],
  "wa.enquireShort": ["Enquire", "चौकशी"],
  "wa.enquireAbout": ["Enquire about {name} on WhatsApp", "{name} बद्दल व्हॉट्सॲपवर चौकशी करा"],
  "float.replies": ["Typically replies within a few hours", "साधारणपणे काही तासांत उत्तर देतो"],
  "float.askAbout": ["Ask about {code}", "{code} बद्दल विचारा"],
  "float.general": ["General enquiry", "सामान्य चौकशी"],
  "float.generalSub": ["Catalogue, designs & prices", "कॅटलॉग, डिझाइन्स व किंमती"],
  "float.custom": ["Custom order", "मागणीनुसार ऑर्डर"],
  "float.customSub": ["Your design, colours & size", "तुमची डिझाइन, रंग व आकार"],
  "float.delivery": ["Delivery & pricing", "डिलिव्हरी व किंमत"],
  "float.deliverySub": ["Charges, time & locations", "शुल्क, वेळ व ठिकाणे"],
  "float.open": ["Chat with us on WhatsApp", "व्हॉट्सॲपवर आमच्याशी बोला"],
  "float.close": ["Close WhatsApp options", "व्हॉट्सॲप पर्याय बंद करा"],
  "toast.added": ["{name} added to your enquiry list", "{name} चौकशी यादीत जोडले"],
  "toast.view": ["View list", "यादी पहा"],

  // footer
  "footer.about": [
    "Handmade Creations for Your Home. Handmade fur wool rangoli, crafted at home with love for every festival and celebration.",
    "तुमच्या घरासाठी हाताने बनवलेली कलाकृती. प्रत्येक सण आणि उत्सवासाठी घरबसल्या प्रेमाने हाताने बनवलेली फर वूल रांगोळी.",
  ],
  "footer.explore": ["Explore", "एक्सप्लोर करा"],
  "footer.collections": ["Collections", "संग्रह"],
  "footer.order": ["Order & Enquiry", "ऑर्डर व चौकशी"],
  "footer.orderWa": ["Order on WhatsApp", "व्हॉट्सॲपवर ऑर्डर करा"],
  "footer.rights": ["All rights reserved.", "सर्व हक्क राखीव."],
  "footer.crafted": ["Crafted at home with love · प्रेमाने, घरबसल्या हाताने तयार केलेली", "प्रेमाने, घरबसल्या हाताने तयार केलेली · Crafted at home with love"],

  // common
  "common.price": ["Price on Enquiry", "किंमत चौकशीसाठी"],
  "common.priceAlt": ["किंमत चौकशीसाठी संपर्क करा", "Price on Enquiry"],
  "common.bestseller": ["Bestseller", "लोकप्रिय"],
  "common.viewDetails": ["View Details", "तपशील पहा"],
  "common.details": ["Details", "तपशील"],
  "common.viewDetailsOf": ["{name}, view details", "{name}, तपशील पहा"],
  "common.addToList": ["Add to enquiry list", "चौकशी यादीत जोडा"],
  "common.inList": ["In your enquiry list (add another)", "चौकशी यादीत आहे (आणखी जोडा)"],
  "common.designs": ["{n} designs", "{n} डिझाइन्स"],
  "common.design1": ["1 design", "१ डिझाइन"],
  "common.madeForYou": ["Made for you", "तुमच्यासाठी बनवलेले"],
  "common.viewAll": ["View all {n} designs", "सर्व {n} डिझाइन्स पहा"],
  "common.home": ["Home", "मुख्यपृष्ठ"],
  "common.shop": ["Shop", "उत्पादने"],
  "common.colours": ["Colours", "रंग"],
  "common.contactUs": ["Contact Us", "संपर्क करा"],
  "common.requestCustom": ["Request a Custom Design", "खास डिझाइनची मागणी करा"],
  "common.browse": ["Browse designs", "डिझाइन्स पहा"],
  "common.close": ["Close", "बंद करा"],
  "common.prev": ["Previous image", "मागील चित्र"],
  "common.next": ["Next image", "पुढील चित्र"],
  "common.viewer": ["Image viewer", "चित्र दर्शक"],
  "avail.in_stock": ["Available", "उपलब्ध"],
  "avail.made_to_order": ["Made to Order", "मागणीनुसार बनवले जाते"],
  "avail.out_of_stock": ["Currently Unavailable", "सध्या उपलब्ध नाही"],

  // hero
  "hero.chip": ["Handmade Fur Wool Rangoli", "हाताने बनवलेली फर वूल रांगोळी"],
  "hero.chipAlt": ["हाताने बनवलेली", "Handmade"],
  "hero.title": ["Bring *Colours, Tradition & ~Happiness to Your Home", "तुमच्या घरात आणा *रंग, परंपरा आणि ~आनंद"],
  "hero.sub": [
    "Beautifully handcrafted fur wool rangoli designs to make every festival and celebration special.",
    "प्रत्येक सण आणि उत्सव खास बनवण्यासाठी सुंदर, हाताने बनवलेल्या फर वूल रांगोळी डिझाइन्स.",
  ],
  "hero.explore": ["Explore Collection", "संग्रह पहा"],
  "hero.trust1": ["100% Handmade", "१००% हाताने बनवलेली"],
  "hero.trust2": ["Reusable & Long Lasting", "पुन्हा वापरता येणारी व टिकाऊ"],
  "hero.trust3": ["Perfect for Pooja & Festivals", "पूजा व सणांसाठी योग्य"],
  "hero.mostLoved": ["Most loved", "सर्वात आवडती"],
  "hero.peacock": ["Peacock Rangoli", "मोर रांगोळी"],
  "hero.showImage": ["Show image {n}", "चित्र {n} दाखवा"],
  "hero.alt": ["Handmade fur wool rangoli by Revati Art and Crafts", "रेवती आर्ट अँड क्राफ्ट्सची हाताने बनवलेली फर वूल रांगोळी"],

  // home
  "home.col.eyebrow": ["आमचा संग्रह · Our Collection", "Our Collection · आमचा संग्रह"],
  "home.col.title": ["Shop by Collection", "संग्रहानुसार निवडा"],
  "home.col.sub": [
    "From grand festive sets to delicate floral pieces, find the perfect rangoli for every occasion.",
    "भव्य उत्सवी सेटपासून नाजूक फुलांच्या डिझाइन्सपर्यंत, प्रत्येक प्रसंगासाठी योग्य रांगोळी निवडा.",
  ],
  "home.feat.eyebrow": ["लोकप्रिय डिझाइन्स", "Featured Creations"],
  "home.feat.title": ["Featured *Creations", "लोकप्रिय *कलाकृती"],
  "home.feat.sub": ["Our most-loved handmade designs, each one crafted strand by strand.", "आमच्या सर्वात आवडत्या हस्तनिर्मित डिझाइन्स, प्रत्येक धागा हाताने गुंफलेला."],
  "home.spot.enquireFor": ["Enquire for {code}", "{code} साठी चौकशी करा"],
  "home.why.eyebrow": ["आमचे वैशिष्ट्य", "Why Revati"],
  "home.why.title": ["Why families choose ~Revati", "कुटुंबे ~रेवती का निवडतात"],
  "home.crafted": ["Crafted at Home with Love ♥", "प्रेमाने, घरबसल्या तयार केलेली ♥"],
  "home.why1": ["Handmade Craftsmanship", "हस्तकलेचे कौशल्य"],
  "home.why1d": ["Every strand of wool is placed by hand with patience and care.", "लोकरीचा प्रत्येक धागा संयमाने आणि काळजीपूर्वक हाताने लावला जातो."],
  "home.why2": ["Traditional Indian Art", "पारंपरिक भारतीय कला"],
  "home.why2d": ["Swastik, kalash, diya, lotus and peacock, motifs rooted in our culture.", "स्वस्तिक, कलश, दिवा, कमळ आणि मोर: आपल्या संस्कृतीत रुजलेली प्रतीके."],
  "home.why3": ["Reusable Every Year", "दरवर्षी पुन्हा वापरा"],
  "home.why3d": ["No mess, no sweeping. Place, admire, store and reuse for years.", "पसारा नाही, झाडलोट नाही. ठेवा, आनंद घ्या, जपून ठेवा आणि वर्षानुवर्षे वापरा."],
  "home.why4": ["Unique Designs", "अनोख्या डिझाइन्स"],
  "home.why4d": ["Original designs in vibrant colours, with custom options on request.", "आकर्षक रंगांतील मूळ डिझाइन्स, मागणीनुसार खास पर्यायही."],
  "home.why5": ["Quality & Detail", "गुणवत्ता व बारकावे"],
  "home.why5d": ["Neat outlines, rich colour and a soft, plush finish that lasts.", "नीटनेटक्या कडा, गडद रंग आणि टिकणारा मऊ, मखमली स्पर्श."],
  "home.why6": ["Easy Enquiry", "सोपी चौकशी"],
  "home.why6d": ["Message us on WhatsApp for price, colours and delivery, it's that simple.", "किंमत, रंग आणि डिलिव्हरीसाठी फक्त व्हॉट्सॲपवर संदेश पाठवा, इतके सोपे."],
  "home.how.eyebrow": ["ऑर्डर कशी करावी", "How to order"],
  "home.how.title": ["Ordering is Easy", "ऑर्डर करणे सोपे आहे"],
  "home.how.sub": ["No complicated checkout. Choose what you love and talk to us directly.", "कोणतीही किचकट प्रक्रिया नाही. आवडलेली डिझाइन निवडा आणि थेट आमच्याशी बोला."],
  "home.how1": ["Choose your design", "तुमची डिझाइन निवडा"],
  "home.how1d": ["Browse our collection and note the product code (e.g. R-25).", "आमचा संग्रह पहा आणि उत्पादन कोड लक्षात ठेवा (उदा. R-25)."],
  "home.how2": ["Enquire on WhatsApp", "व्हॉट्सॲपवर चौकशी करा"],
  "home.how2d": ["Tap any WhatsApp button and your enquiry is pre-filled with the product name and code.", "कोणतेही व्हॉट्सॲप बटण दाबा, उत्पादनाचे नाव व कोड आपोआप संदेशात येईल."],
  "home.how3": ["Confirm & receive", "खात्री करा व मिळवा"],
  "home.how3d": ["We share price, colours and delivery details, then craft and send it to you.", "आम्ही किंमत, रंग व डिलिव्हरीची माहिती देतो, मग तयार करून तुमच्यापर्यंत पोहोचवतो."],
  "home.how.cta": ["Ask about pricing & delivery", "किंमत व डिलिव्हरीबद्दल विचारा"],
  "home.gal.eyebrow": ["क्षणचित्रे", "Gallery"],
  "home.gal.title": ["From Our Gallery", "आमच्या गॅलरीतून"],
  "home.gal.sub": ["Festive arrangements, close-ups of the craft and the hands that make it.", "उत्सवी सजावट, कलाकुसरीचे जवळून दर्शन आणि ती घडवणारे हात."],
  "home.gal.cta": ["View full gallery", "संपूर्ण गॅलरी पहा"],
  "home.test.eyebrow": ["ग्राहकांचे मत", "Testimonials"],
  "home.test.title": ["Kind Words from Our Customers", "आमच्या ग्राहकांचे अभिप्राय"],
  "home.cta.eyebrow": ["तुमच्या आवडीची डिझाइन, तुमच्या रंगात", "Your design, in your colours"],
  "home.cta.title": ["Have a design in mind? We'll handcraft it for you.", "तुमच्या मनात एखादी डिझाइन आहे? आम्ही ती हाताने बनवून देऊ."],
  "home.cta.sub": [
    "Custom names, colours, sizes and motifs for weddings, housewarmings, corporate gifting and festivals.",
    "लग्न, गृहप्रवेश, कॉर्पोरेट भेटवस्तू आणि सणांसाठी मागणीनुसार नावे, रंग, आकार आणि नक्षी.",
  ],

  // shop
  "shop.eyebrow": ["हाताने बनवलेली फर वूल रांगोळी", "Handmade Fur Wool Rangoli"],
  "shop.title": ["Shop *Handmade Rangoli", "*हस्तनिर्मित रांगोळी निवडा"],
  "shop.sub": [
    "Reusable fur wool rangoli in vibrant colours. Search, filter and enquire on WhatsApp in a tap.",
    "आकर्षक रंगांतील पुन्हा वापरता येणारी फर वूल रांगोळी. शोधा, निवडा आणि एका क्लिकवर व्हॉट्सॲपवर चौकशी करा.",
  ],
  "shop.search": ["Search peacock, lotus, swastik, R-25…", "मोर, कमळ, स्वस्तिक, R-25 शोधा…"],
  "shop.searchLabel": ["Search products", "उत्पादने शोधा"],
  "shop.clearSearch": ["Clear search", "शोध पुसा"],
  "shop.filters": ["Filters", "फिल्टर"],
  "shop.sortBy": ["Sort by", "क्रमवारी"],
  "shop.sortPrefix": ["Sort", "क्रम"],
  "shop.sort.featured": ["Featured", "लोकप्रिय"],
  "shop.sort.code": ["Product code", "उत्पादन कोड"],
  "shop.sort.newest": ["Newest first", "नवीन आधी"],
  "shop.sort.az": ["Name: A to Z", "नाव: अ ते ज्ञ"],
  "shop.sort.za": ["Name: Z to A", "नाव: ज्ञ ते अ"],
  "shop.all": ["All Designs", "सर्व डिझाइन्स"],
  "shop.colour": ["Colour", "रंग"],
  "shop.filterBy": ["Filter by {c}", "{c} रंगानुसार निवडा"],
  "shop.hideUnavailable": ["Hide unavailable", "उपलब्ध नसलेली लपवा"],
  "shop.reset": ["Reset all", "सर्व रीसेट करा"],
  "shop.showing": ["Showing {n} of {total} handmade designs", "{total} पैकी {n} हस्तनिर्मित डिझाइन्स"],
  "shop.inColour": [" in {c}", " ({c} रंगात)"],
  "shop.noMatch": ["No designs match your search", "तुमच्या शोधाशी जुळणारी डिझाइन सापडली नाही"],
  "shop.madeForYou": ["Made just for you", "खास तुमच्यासाठी"],
  "shop.customText": [
    "Tell us the design, colours and size you have in mind and we'll handcraft a one-of-a-kind rangoli for your home or celebration.",
    "तुमच्या मनातील डिझाइन, रंग आणि आकार सांगा, आम्ही तुमच्या घरासाठी किंवा उत्सवासाठी एकमेव रांगोळी हाताने बनवू.",
  ],
  "shop.clear": ["Clear filters", "फिल्टर काढा"],

  // product
  "p.priceNote": ["Prices vary by design, colours & quantity. We reply on WhatsApp.", "किंमत डिझाइन, रंग व संख्येनुसार बदलते. आम्ही व्हॉट्सॲपवर उत्तर देतो."],
  "p.colours": ["Available colours", "उपलब्ध रंग"],
  "p.colourNote": ["Other colour combinations and design variations can be made on request.", "इतर रंगसंगती आणि डिझाइनमधील बदल मागणीनुसार करून मिळतील."],
  "p.about": ["About this design", "या डिझाइनबद्दल"],
  "p.material": ["Material", "साहित्य"],
  "p.dimensions": ["Dimensions", "मापे"],
  "p.reuse": ["Reusability", "पुनर्वापर"],
  "p.reuseText": [
    "Made to be reused festival after festival. Simply place it, enjoy it, and store it flat afterwards.",
    "सणामागून सण पुन्हा वापरण्यासाठी बनवलेली. फक्त ठेवा, आनंद घ्या आणि नंतर सपाट जपून ठेवा.",
  ],
  "p.care": ["Care instructions", "काळजी कशी घ्यावी"],
  "p.related.eyebrow": ["तुम्हाला हे देखील आवडेल", "You may also like"],
  "p.related": ["You May Also Like", "तुम्हाला हे देखील आवडेल"],
  "p.enquireFor": ["Enquire on WhatsApp for {code}", "{code} साठी व्हॉट्सॲपवर चौकशी करा"],
  "p.addToList": ["Add to list", "यादीत जोडा"],
  "p.added": ["Added", "जोडले"],
  "p.share": ["Share", "शेअर करा"],
  "p.copied": ["Link copied", "लिंक कॉपी झाली"],
  "p.delivery": ["Ask about delivery to your city", "तुमच्या शहरात डिलिव्हरीबद्दल विचारा"],
  "p.hoverZoom": ["Hover to zoom ·", "झूमसाठी कर्सर ठेवा ·"],
  "p.tapExpand": ["Tap to expand", "मोठे करण्यासाठी टॅप करा"],
  "p.openViewer": ["Open full-screen image viewer", "पूर्ण स्क्रीनवर चित्र पहा"],
  "p.img0": ["Product photo", "उत्पादनाचा फोटो"],
  "p.img1": ["Texture close-up", "जवळून पोत"],
  "p.img2": ["Design details", "डिझाइन तपशील"],
  "p.imgScene": ["Styled in a home", "घरातील सजावटीत"],
  "p.show": ["Show {label}", "{label} दाखवा"],

  // collection
  "col.eyebrow": ["आमचा संग्रह", "Our Collection"],
  "col.title": ["Our *Collection", "आमचा *संग्रह"],
  "col.sub": [
    "Six collections, one promise: every piece is handmade with love, in colours that bring your festivals to life.",
    "सहा संग्रह, एक वचन: प्रत्येक कलाकृती प्रेमाने हाताने बनवलेली, तुमच्या सणांना रंगत आणणाऱ्या रंगांत.",
  ],
  "col.view": ["View {n} designs", "{n} डिझाइन्स पहा"],
  "col.view1": ["View 1 design", "१ डिझाइन पहा"],
  "col.ask": ["Ask on WhatsApp", "व्हॉट्सॲपवर विचारा"],

  // gallery
  "gal.eyebrow": ["क्षणचित्रे", "Gallery"],
  "gal.title": ["Our *Gallery", "आमची *गॅलरी"],
  "gal.sub": [
    "Festive arrangements, close-ups of the plush fur wool, and the hands that bring every design to life.",
    "उत्सवी सजावट, मऊ फर वूलचे जवळून दर्शन आणि प्रत्येक डिझाइन साकारणारे हात.",
  ],
  "gal.all": ["All", "सर्व"],
  "gal.designs": ["Rangoli Designs", "रांगोळी डिझाइन्स"],
  "gal.festival": ["Festival Decorations", "सणांची सजावट"],
  "gal.closeups": ["Product Close-ups", "जवळून दर्शन"],
  "gal.craft": ["Handmade Craftsmanship", "हस्तकला"],
  "gal.customers": ["Customer Photos", "ग्राहकांचे फोटो"],
  "gal.emptyTitle": ["Your photos could be here", "तुमचे फोटो इथे असू शकतात"],
  "gal.emptyText": [
    "Bought a Revati rangoli? Send us a photo of it in your home on WhatsApp and we'll proudly feature it here.",
    "रेवतीची रांगोळी घेतली आहे? तुमच्या घरातील तिचा फोटो व्हॉट्सॲपवर पाठवा, आम्ही अभिमानाने तो इथे दाखवू.",
  ],
  "gal.share": ["Have a Revati rangoli at home? We'd love to see it.", "तुमच्या घरी रेवतीची रांगोळी आहे? आम्हाला पाहायला आवडेल."],
  "gal.shareBtn": ["Share your photo on WhatsApp", "तुमचा फोटो व्हॉट्सॲपवर पाठवा"],
  "gal.shareMsg": ["I would like to share a photo of my Revati rangoli.", "मला माझ्या रेवती रांगोळीचा फोटो पाठवायचा आहे."],
  "gal.open": ["Open: {alt}", "उघडा: {alt}"],

  // about
  "about.eyebrow": ["आमच्याबद्दल", "About us"],
  "about.title": ["Our *Story", "आमची *कहाणी"],
  "about.eyebrow2": ["प्रेमाने, घरबसल्या हाताने तयार केलेली", "Crafted at home with love"],
  "about.h2": ["Handmade Creations for Your Home", "तुमच्या घरासाठी हाताने बनवलेल्या कलाकृती"],
  "about.quote": [
    "“At Revati Art and Crafts, we believe every handmade creation brings happiness, tradition and beauty into your home.”",
    "“रेवती आर्ट अँड क्राफ्ट्समध्ये आमचा विश्वास आहे की हाताने बनवलेली प्रत्येक कलाकृती तुमच्या घरात आनंद, परंपरा आणि सौंदर्य घेऊन येते.”",
  ],
  "about.p1": [
    "Our fur wool rangoli collections are thoughtfully handcrafted with vibrant colours and beautiful designs, making every festival and special occasion memorable.",
    "आमच्या फर वूल रांगोळीचे संग्रह आकर्षक रंग आणि सुंदर डिझाइन्ससह विचारपूर्वक हाताने बनवले जातात, ज्यामुळे प्रत्येक सण आणि खास प्रसंग संस्मरणीय होतो.",
  ],
  "about.p2": [
    "Each piece is crafted at home, with love. Traditional rangoli takes hours to draw and disappears by the next day; our reusable rangoli keeps the beauty of the tradition alive while fitting today's busy homes. Place it at your doorstep, in your pooja room or on your living-room floor, and bring it out again next festival.",
    "प्रत्येक कलाकृती घरी, प्रेमाने बनवली जाते. पारंपरिक रांगोळी काढायला तासन्‌तास लागतात आणि दुसऱ्या दिवशी ती पुसली जाते; आमची पुन्हा वापरता येणारी रांगोळी आजच्या धावपळीच्या जीवनात परंपरेचे सौंदर्य जपते. दारात, देवघरात किंवा दिवाणखान्यात ठेवा आणि पुढच्या सणाला पुन्हा वापरा.",
  ],
  "about.explore": ["Explore the Collection", "संग्रह पहा"],
  "about.talk": ["Talk to Us", "आमच्याशी बोला"],
  "about.values.eyebrow": ["आमची मूल्ये", "Our values"],
  "about.values.title": ["What Makes Us Different", "आम्हाला वेगळे काय बनवते"],
  "about.v1": ["Handmade Craftsmanship", "हस्तकला"],
  "about.v1d": [
    "Every design is made by hand, strand by strand. No machines and no shortcuts, just patience, skill and love.",
    "प्रत्येक डिझाइन धाग्याधाग्याने हाताने बनवली जाते. यंत्र नाही, घाई नाही; फक्त संयम, कौशल्य आणि प्रेम.",
  ],
  "about.v2": ["Traditional Indian Art", "पारंपरिक भारतीय कला"],
  "about.v2d": [
    "Our motifs come from India's living rangoli tradition: swastik, kalash, diya, lotus, peacock and toran.",
    "आमची नक्षी भारताच्या जिवंत रांगोळी परंपरेतून येते: स्वस्तिक, कलश, दिवा, कमळ, मोर आणि तोरण.",
  ],
  "about.v3": ["Reusable Products", "पुन्हा वापरता येणारी उत्पादने"],
  "about.v3d": [
    "Unlike powder rangoli, ours lasts. Place it in seconds, keep it spotless, and reuse it every festival.",
    "रांगोळीच्या पावडरप्रमाणे नाही, आमची रांगोळी टिकते. काही सेकंदांत ठेवा, स्वच्छ ठेवा आणि प्रत्येक सणाला पुन्हा वापरा.",
  ],
  "about.v4": ["Unique Designs", "अनोख्या डिझाइन्स"],
  "about.v4d": [
    "Original designs in vibrant colour combinations, plus custom pieces made just for your home.",
    "आकर्षक रंगसंगतीतील मूळ डिझाइन्स, तसेच खास तुमच्या घरासाठी बनवलेल्या कलाकृती.",
  ],
  "about.v5": ["Quality & Attention to Detail", "गुणवत्ता व बारकावे"],
  "about.v5d": [
    "Crisp outlines, rich colour and a soft, plush finish, checked piece by piece before it reaches you.",
    "स्पष्ट कडा, गडद रंग आणि मऊ, मखमली स्पर्श; प्रत्येक नग तुमच्यापर्यंत पोहोचण्याआधी तपासला जातो.",
  ],
  "about.occTitle": ["Perfect for Pooja, Festivals, Home Décor & Gifting", "पूजा, सण, गृहसजावट आणि भेटवस्तूंसाठी उत्तम"],
  "about.occ": [
    "Diwali · Gudi Padwa · Ganesh Chaturthi · Navratri · Griha Pravesh · Weddings · Lakshmi Pooja · Everyday décor",
    "दिवाळी · गुढीपाडवा · गणेश चतुर्थी · नवरात्री · गृहप्रवेश · लग्नसोहळे · लक्ष्मीपूजन · रोजची सजावट",
  ],
  "about.plan": ["Plan a custom order", "खास ऑर्डरची योजना करा"],

  // contact
  "contact.eyebrow": ["संपर्क करा", "Contact us"],
  "contact.title": ["Let's *Talk", "चला *बोलूया"],
  "contact.sub": [
    "The quickest way to reach us is WhatsApp. Pick a topic below and your message is ready to send.",
    "आमच्याशी संपर्काचा सर्वात जलद मार्ग म्हणजे व्हॉट्सॲप. खालील विषय निवडा, तुमचा संदेश तयार असेल.",
  ],
  "contact.call": ["Call / WhatsApp", "कॉल / व्हॉट्सॲप"],
  "contact.reply": ["We reply to WhatsApp messages as soon as we can, usually the same day.", "आम्ही व्हॉट्सॲप संदेशांना शक्य तितक्या लवकर, सहसा त्याच दिवशी उत्तर देतो."],
  "contact.priceText": [
    "Every piece is handmade, so prices depend on the design, size, colours and quantity. Message us and we'll share the exact price and delivery details.",
    "प्रत्येक नग हाताने बनवलेला असल्याने किंमत डिझाइन, आकार, रंग आणि संख्येवर अवलंबून असते. आम्हाला संदेश पाठवा, आम्ही नेमकी किंमत आणि डिलिव्हरीची माहिती देऊ.",
  ],
  "form.interested": ["I'm interested in", "मला यात रस आहे"],
  "form.topic.product": ["A specific product", "विशिष्ट उत्पादन"],
  "form.name": ["Your name *", "तुमचे नाव *"],
  "form.phone": ["Phone / WhatsApp", "फोन / व्हॉट्सॲप"],
  "form.city": ["City", "शहर"],
  "form.product": ["Product", "उत्पादन"],
  "form.message": ["Message", "संदेश"],
  "form.phCustom": ["Describe the design, colours, size and occasion…", "डिझाइन, रंग, आकार आणि प्रसंग सांगा…"],
  "form.phDefault": ["How can we help you?", "आम्ही तुमची कशी मदत करू शकतो?"],
  "form.errName": ["Please enter your name.", "कृपया तुमचे नाव लिहा."],
  "form.errPhone": ["Please enter a valid phone number.", "कृपया योग्य फोन नंबर लिहा."],
  "form.send": ["Send via WhatsApp", "व्हॉट्सॲपद्वारे पाठवा"],
  "form.opening": ["Opening WhatsApp…", "व्हॉट्सॲप उघडत आहे…"],
  "form.note": ["Your enquiry opens in WhatsApp with all details pre-filled.", "तुमची चौकशी सर्व तपशीलांसह व्हॉट्सॲपमध्ये उघडेल."],
  "form.thanks": ["Thank you!", "धन्यवाद!"],
  "form.thanksText": [
    "We've opened WhatsApp with your message. Just press send and we'll get back to you soon.",
    "आम्ही तुमच्या संदेशासह व्हॉट्सॲप उघडले आहे. फक्त 'पाठवा' दाबा, आम्ही लवकरच उत्तर देऊ.",
  ],
  "form.another": ["Send another enquiry", "आणखी एक चौकशी पाठवा"],
  "form.lineType": ["Enquiry type", "चौकशीचा प्रकार"],
  "form.linePhone": ["Phone", "फोन"],

  // enquiry list
  "list.title": ["My Enquiry List", "माझी चौकशी यादी"],
  "list.sub": ["Collect the designs you love, then send one WhatsApp enquiry for all of them.", "आवडलेल्या डिझाइन्स जमा करा आणि सर्वांसाठी एकच व्हॉट्सॲप चौकशी पाठवा."],
  "list.empty": ["Your list is empty", "तुमची यादी रिकामी आहे"],
  "list.emptyText": ["Tap “Add to enquiry list” on any product to save it here.", "कोणत्याही उत्पादनावर “चौकशी यादीत जोडा” दाबा आणि ते इथे जतन होईल."],
  "list.summary": ["Summary", "सारांश"],
  "list.designs": ["Designs", "डिझाइन्स"],
  "list.pieces": ["Total pieces", "एकूण नग"],
  "list.price": ["Price", "किंमत"],
  "list.send": ["Send enquiry on WhatsApp", "व्हॉट्सॲपवर चौकशी पाठवा"],
  "list.note": ["All product names, codes & quantities are included in the message.", "सर्व उत्पादनांची नावे, कोड आणि संख्या संदेशात समाविष्ट आहेत."],
  "list.clear": ["Clear list", "यादी रिकामी करा"],
  "list.dec": ["Decrease quantity of {name}", "{name} ची संख्या कमी करा"],
  "list.inc": ["Increase quantity of {name}", "{name} ची संख्या वाढवा"],
  "list.qty": ["Quantity", "संख्या"],
  "list.remove": ["Remove {name}", "{name} काढा"],

  // errors
  "err.title": ["Something went wrong", "काहीतरी चुकले"],
  "err.text": ["Please try again. If the problem continues, message us on WhatsApp.", "कृपया पुन्हा प्रयत्न करा. अडचण कायम राहिल्यास व्हॉट्सॲपवर संदेश पाठवा."],
  "err.retry": ["Try again", "पुन्हा प्रयत्न करा"],
} as const satisfies Record<string, readonly [string, string]>;

export type TKey = keyof typeof D;
export type T = (key: TKey, vars?: Record<string, string | number>) => string;

export function translator(lang: Lang): T {
  const i = lang === "mr" ? 1 : 0;
  return (key, vars) => {
    let s: string = D[key]?.[i] ?? key;
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
    return s;
  };
}

/** Marathi digits for counts shown in Marathi text. */
export const num = (n: number, lang: Lang) => (lang === "mr" ? String(n).replace(/\d/g, (d) => "०१२३४५६७८९"[+d]) : String(n));

/* ───────── Localised content helpers ───────── */

export function locProduct(p: Product, lang: Lang) {
  const mr = lang === "mr";
  return {
    name: (mr && p.nameMr) || p.name,
    altName: mr ? p.name : p.nameMr,
    shortDescription: (mr && p.shortDescriptionMr) || p.shortDescription,
    description: (mr && p.descriptionMr) || p.description,
    features: mr && p.featuresMr?.length ? p.featuresMr : p.features,
    material: (mr && p.materialMr) || p.material,
    care: (mr && p.careMr) || p.care,
  };
}

export function locCategory(c: Category, lang: Lang) {
  const mr = lang === "mr";
  return {
    name: (mr && c.nameMr) || c.name,
    altName: mr ? c.name : c.nameMr,
    description: (mr && c.descriptionMr) || c.description,
  };
}
