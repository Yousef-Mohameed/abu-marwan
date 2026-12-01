export const RESTAURANT = {
  name: "مشويات أبو مروان",
  tagline: "طعم أصيل • شواء على الفحم • جودة لا تضاهى",
  whatsapp: "201146487218",
  whatsappMessage: "أهلاً مشويات أبو مروان، عايز أطلب:",
  address: "القليوبية - كفر شكر - كفر الولجا، بجوار مسجد أبو شحاته",
  phones: [
    { display: "01146487218", tel: "+201146487218" },
    { display: "01011857492", tel: "+201011857492" },
  ],
};

export const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "كفر الولجا، كفر شكر، القليوبية، مصر"
)}`;

export function whatsappLink(text: string = RESTAURANT.whatsappMessage) {
  return `https://wa.me/${RESTAURANT.whatsapp}?text=${encodeURIComponent(text)}`;
}

export type Dish = {
  id: string;
  title: string;
  subtitle: string;
  text: string;
  src: string;
  alt: string;
};

/** Pinned scroll story: each dish slides in one by one */
export const DISHES: Dish[] = [
  {
    id: "mixed",
    title: "مشاوي مشكّلة",
    subtitle: "أطباق متنوعة بالأعشاب الطازجة",
    text: "تشكيلة من المشويات الشهية تتقدم مع الأعشاب الخضراء والسلطات، وكلها متشوية على الفحم.",
    src: "/photos/plates.jpeg",
    alt: "أطباق مشويات مشكّلة مع الأعشاب الخضراء",
  },
  {
    id: "chicken",
    title: "الفراخ",
    subtitle: "مشوية على الفحم",
    text: "فراخ مشوية ذهبية من برّه وطرية من جوّه، بنكهة الفحم الأصيلة.",
    src: "/photos/chicken.jpeg",
    alt: "فراخ مشوية على الفحم",
  },
  {
    id: "hawawshi",
    title: "الحواوشي",
    subtitle: "مقرمش وسخن",
    text: "حواوشي بحشوة لحم متبّلة، يطلع سخن ومقرمش من الفرن.",
    src: "/photos/hawawshi.jpeg",
    alt: "حواوشي مقرمش",
  },
  {
    id: "grill",
    title: "الشواء على الفحم",
    subtitle: "الشيش والكفتة والكباب",
    text: "أسياخ الشيش والكفتة والكباب تتشوي قدامك على النار مع العيش البلدي.",
    src: "/photos/grill-line.jpeg",
    alt: "شواية الفحم عليها أسياخ مشويات وخبز",
  },
];

export type MenuItem = {
  id: string;
  name: string;
  desc: string;
  icon: string;
  /** Optional photo. If missing, a fire-gradient with the icon is shown. */
  src?: string;
  alt?: string;
};

export const MENU: MenuItem[] = [
  { id: "chicken", name: "فراخ", desc: "فراخ مشوية على الفحم", icon: "🍗", src: "/photos/chicken.jpeg", alt: "فراخ مشوية على الفحم" },
  { id: "shish", name: "شيش", desc: "أسياخ شيش مشوية على النار", icon: "🍢", src: "/photos/grill-line.jpeg", alt: "أسياخ شيش على شواية الفحم" },
  { id: "hawawshi", name: "حواوشي", desc: "حواوشي مقرمش بحشوة اللحم", icon: "🥙", src: "/photos/hawawshi.jpeg", alt: "حواوشي مقرمش" },
  { id: "kofta", name: "كفتة", desc: "كفتة مشوية مع الأرز", icon: "🔥", src: "/photos/rice1.jpeg", alt: "علبة أرز مع كفتة وفراخ" },
  { id: "kebab", name: "كباب", desc: "كباب مشوي على الفحم", icon: "🍖", src: "/photos/rice3.jpeg", alt: "علبة أرز مع كباب وكفتة" },
  { id: "hawawshi-trays", name: "حواوشي صواني", desc: "صواني حواوشي للعائلات والتجمعات", icon: "🥘", src: "/photos/hawawshi.jpeg", alt: "صينية حواوشي" },
  { id: "kebda", name: "كبدة اسكندراني", desc: "كبدة بتتبيلة إسكندراني", icon: "🥩" },
  { id: "kofta-lamb", name: "كفتة ضاني", desc: "كفتة ضاني مشوية", icon: "🍖", src: "/photos/rice2.jpeg", alt: "علبة أرز مع كفتة مشوية" },
  { id: "all-grills", name: "جميع أنواع المشويات", desc: "اسأل عن باقي الأصناف المتاحة", icon: "🔥", src: "/photos/plates.jpeg", alt: "أطباق مشويات متنوعة بالأعشاب" },
];

export type GalleryPhoto = { src: string; alt: string };

export const GALLERY: GalleryPhoto[] = [
  { src: "/photos/plates.jpeg", alt: "أطباق مشويات مشكّلة مع الأعشاب الخضراء" },
  { src: "/photos/chicken.jpeg", alt: "فراخ مشوية على الفحم" },
  { src: "/photos/grill-line.jpeg", alt: "شواية الفحم عليها أسياخ مشويات وخبز" },
  { src: "/photos/hawawshi.jpeg", alt: "حواوشي مقرمش" },
  { src: "/photos/rice1.jpeg", alt: "علبة أرز مع كفتة وفراخ مشوية" },
  { src: "/photos/rice2.jpeg", alt: "علبة أرز مع كفتة مشوية" },
  { src: "/photos/rice3.jpeg", alt: "علبة أرز مع فراخ وكفتة" },
  { src: "/photos/rice4.jpeg", alt: "أطباق أرز مع الليمون" },
];