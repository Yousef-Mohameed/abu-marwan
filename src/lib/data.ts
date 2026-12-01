// ⚠️ ALL CONTENT BELOW IS DEMO. Replace before launch.

export const RESTAURANT = {
  name: "مشويات أبو مروان",
  tagline: "طعم النار الحقيقي من قلب مصر",
  // DEMO number. Format: country code + number, no "+" or spaces
  whatsapp: "201000000000",
  whatsappMessage: "أهلاً مشويات أبو مروان، عايز أطلب:",
  address: "شارع تجريبي، المنطقة، القاهرة (عنوان تجريبي)",
  mapUrl: "https://maps.google.com", // replace with the real map link
  phone: "0100 000 0000 (رقم تجريبي)",
  hours: [
    { day: "السبت – الخميس", time: "12:00 ظهرًا – 1:00 صباحًا" },
    { day: "الجمعة", time: "2:00 ظهرًا – 2:00 صباحًا" },
  ],
};

export const DISHES = [
  {
    id: "kebab",
    emoji: "🍢",
    title: "الكباب",
    subtitle: "لحم ضاني طازج",
    text: "مفروم يدويًا ومتبّل بسر أبو مروان، ويتشوي ببطء على فحم حقيقي لحد ما ياخد لون الدهب.",
  },
  {
    id: "kofta",
    emoji: "🔥",
    title: "الكفتة",
    subtitle: "عصيرية وبتدوب",
    text: "خلطة بقدونس وبصل وبهارات مشويات، تتلف على السيخ وتتحمّر على النار المفتوحة.",
  },
  {
    id: "ribs",
    emoji: "🥩",
    title: "الريش",
    subtitle: "ضاني مشوي على أصوله",
    text: "ريش ضاني طرية متتبلة من الليل، تتشوي على نار هادية وتطلع مقرمشة من برّه وطرية من جوّه.",
  },
];

export const MENU = [
  { id: "m1", emoji: "🍢", name: "كباب ضاني", desc: "نصف كيلو مع عيش وسلطات وطحينة", price: 320 },
  { id: "m2", emoji: "🔥", name: "كفتة مشوية", desc: "نصف كيلو مع أرز وسلطة", price: 260 },
  { id: "m3", emoji: "🥩", name: "ريش ضاني", desc: "نصف كيلو ريش على الفحم", price: 380 },
  { id: "m4", emoji: "🍗", name: "طاووق", desc: "صدور فراخ متبلة مع ثومية", price: 180 },
  { id: "m5", emoji: "🍖", name: "مشكّل مشويات", desc: "كباب + كفتة + ريش + طاووق (يكفي ٣)", price: 650 },
  { id: "m6", emoji: "🥗", name: "طبق سلطات", desc: "بابا غنوج، طحينة، سلطة خضراء", price: 70 },
];