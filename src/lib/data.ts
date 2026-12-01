export const RESTAURANT = {
  name: "مشويات أبو مروان",
  fullName: "أبو مروان عبد الرحمن",
  tagline: "طعم أصيل • شواء على الفحم • جودة لا تضاهى",
  whatsapp: "201146487218",
  whatsappMessage: "أهلاً مشويات أبو مروان، عايز أطلب:",
  address: "كفر الولجا، مركز كفر شكر، القليوبية",
  addressNote: "بجوار مسجد أبو شحاته",
  hours: "يوميًا من 12 الضهر لحد 2 بالليل",
  phones: [
    { display: "01067306170", tel: "+201067306170" },
    { display: "01011857492", tel: "+201011857492" },
  ],
};

/** TODO: replace with the real payment numbers when the owner sends them. */
export const PAYMENT = {
  vodafoneCash: "", // مثال: "01xxxxxxxxx"
  instapay: "", // مثال: "name@instapay"
};

/** TODO: put the real Facebook page link here. Leave "" to show a placeholder. */
export const FACEBOOK_URL = "";

export function whatsappLink(text: string = RESTAURANT.whatsappMessage) {
  return `https://wa.me/${RESTAURANT.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function orderLink(itemName: string) {
  return whatsappLink(`أهلاً مشويات أبو مروان، عايز أطلب: ${itemName}`);
}

export const MAP_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  "كفر الولجا، مركز كفر شكر، القليوبية، مصر"
)}`;

export const PHOTO = (name: string) => `/photos/${name}.jpeg`;

export type MenuItem = { name: string; photo: string };
export type MenuCategory = {
  id: string;
  title: string;
  subtitle: string;
  icon: "fire" | "bread" | "chicken" | "leaf" | "rice";
  items: MenuItem[];
};

const cycle = (names: string[], i: number) => PHOTO(names[i % names.length]);

const koftaPhotos = ["kofta-spread", "kofta-orders", "kofta-platter", "kofta-ready", "kofta-boxes"];
const hawawshiPhotos = ["hawawshi-grill", "hawawshi-boxes", "hawawshi-meals"];
const chickenPhotos = ["chicken-whole", "chicken-grill", "chicken-trays", "chicken-boxes", "chicken-boxes2", "chicken-tomato", "chicken-platters"];
const extraPhotos = ["meat-platter", "grill-boxes", "chicken-tomato", "mix-plate", "mixed-boxes"];

const koftaNames = [
  "ساندوتش كفتة عادي",
  "ساندوتش كفتة ضاني",
  "شواية كيلو كفتة",
  "كيلو كفتة",
  "نص كيلو كفتة",
  "ربع كيلو كفتة",
];

export const MENU: MenuCategory[] = [
  {
    id: "kofta",
    title: "كفتة وكبدة",
    subtitle: "على الفحم وسخنة",
    icon: "fire",
    items: [
      ...koftaNames.map((name, i) => ({ name, photo: cycle(koftaPhotos, i) })),
      { name: "ساندوتش كبدة", photo: PHOTO("kebda") },
      { name: "طبق كبدة", photo: PHOTO("kebda") },
    ],
  },
  {
    id: "hawawshi",
    title: "الحواوشي",
    subtitle: "مقرمش من الفرن",
    icon: "bread",
    items: [
      "ساندوتش حواوشي عادي",
      "ساندوتش حواوشي ضاني",
      "ساندوتش حواوشي كلحوم",
      "ساندوتش حواوشي ميكس جبن",
      "ساندوتش حواوشي ميكس لحوم",
      "شواية كيلو لحمة",
    ].map((name, i) => ({ name, photo: cycle(hawawshiPhotos, i) })),
  },
  {
    id: "chicken",
    title: "الفراخ",
    subtitle: "مشوية على الفحم",
    icon: "chicken",
    items: ["فرخة كاملة", "نص فرخة", "ربع فرخة", "شقفة فرخة"].map((name, i) => ({
      name,
      photo: cycle(chickenPhotos, i),
    })),
  },
  {
    id: "extras",
    title: "إضافات",
    subtitle: "تكمل بيها الأكلة",
    icon: "leaf",
    items: ["طبق سلطة", "طبق طحينة", "طبق سلطة فريش", "طبق مخلل", "طماطم محشية"].map(
      (name, i) => ({ name, photo: cycle(extraPhotos, i) })
    ),
  },
];

export const RICE_MEALS = {
  title: "وجبات الأرز",
  text: "عندنا وجبات أرز جاهزة مع المشويات. اسأل على الأنواع المتاحة النهارده.",
  photos: ["grill-boxes", "meat-platter", "shish-tawook", "mixed-boxes"].map(PHOTO),
};

export const BEST_SELLERS = [
  { name: "طبق مشويات مشكل", photo: PHOTO("mix-plate") },
  { name: "حواوشي", photo: PHOTO("hawawshi-grill") },
  { name: "كفتة", photo: PHOTO("kofta-spread") },
  { name: "فرخة كاملة", photo: PHOTO("chicken-whole") },
];
