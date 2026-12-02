export type Brand = {
  slug: string;
  name: string;
  nameEn: string;
  origin?: string;
  about?: string;
};

export type CategoryNode = {
  slug: string;
  title: string;
  href: string;
  image?: string;
  tint?: string;
  children?: CategoryNode[];
};

export type Product = {
  slug: string;
  name: string;
  nameEn: string;
  brand: string;
  category: string;
  categoryHref: string;
  root: "cosmetic" | "body" | "skin" | "hair";
  price: number;
  oldPrice?: number;
  rating?: number;
  reviews?: number;
  image: string;
  images?: string[];
  isNew?: boolean;
  expiring?: boolean;
  bestseller?: boolean;
  colors?: string[];
  soldOutColors?: number[];
  shades?: { name: string; hex: string }[];
  volume?: string;
  origin?: string;
  stock?: number;
  summary?: string;
  specs?: { label: string; value: string }[];
};

export type Post = {
  slug: string;
  title: string;
  category: string;
  categoryHref: string;
  author: string;
  date: string;
  readTime: number;
  cover: string;
  excerpt: string;
  body: string;
};

export const brands: Brand[] = [
  { slug: "maybelline", name: "میبلین", nameEn: "Maybelline", origin: "آمریکا", about: "برند پیشرو در آرایش چشم و صورت با محصولاتی محبوب مثل ریمل Sky High و کانسیلر آنتی‌ایج." },
  { slug: "sheglam", name: "شیگلم", nameEn: "Sheglam", origin: "آمریکا", about: "برند آرایشی جوان‌پسند با تنوع رنگ بالا و قیمت مقرون‌به‌صرفه." },
  { slug: "the-ordinary", name: "د اوردینری", nameEn: "The Ordinary", origin: "کانادا", about: "برند تخصصی سرم‌های پوستی با فرمولاسیون شفاف و تمرکز بر مواد مؤثره." },
  { slug: "cosrx", name: "کوزارکس", nameEn: "Cosrx", origin: "کره جنوبی", about: "برند کره‌ای مراقبت پوست با فرمول‌های ملایم برای پوست‌های حساس و مستعد جوش." },
  { slug: "beauty-of-joseon", name: "بیوتی آف جوسان", nameEn: "Beauty of Joseon", origin: "کره جنوبی", about: "ترکیب گیاهان سنتی کره با علم پوست مدرن؛ آرام‌بخش و آبرسان." },
  { slug: "kiko-milano", name: "کیکو میلانو", nameEn: "Kiko Milano", origin: "ایتالیا", about: "زیبایی ایتالیایی با کیفیت حرفه‌ای، رنگ‌های متنوع و بسته‌بندی شیک." },
  { slug: "isdin", name: "ایزدین", nameEn: "Isdin", origin: "اسپانیا", about: "تخصصی‌ترین برند مراقبت از پوست و ضدآفتاب با استانداردهای پزشکی." },
  { slug: "axis-y", name: "اکسیس وای", nameEn: "Axis-Y", origin: "کره جنوبی", about: "راهکارهای هدفمند برای جوش و لکه‌های پوستی." },
  { slug: "dr-althea", name: "دکتر آلتیا", nameEn: "Dr Althea", origin: "کره جنوبی", about: "مراقبت تخصصی پوست با تمرکز بر آبرسانی و جوان‌سازی." },
  { slug: "medicube", name: "مدی کیوب", nameEn: "Medicube", origin: "کره جنوبی", about: "محصولات مراقبت پوست و بدن با رویکرد علمی و آزمایش‌شده." },
  { slug: "beaulis", name: "بیولیس", nameEn: "Beaulis", origin: "آلمان", about: "رنگ‌های آرایشی خلاقانه با کیفیت بالا و تنوع بی‌نظیر." },
  { slug: "revolution", name: "رولوشن", nameEn: "Revolution", origin: "انگلستان", about: "برند آرایشی محبوب با محصولات متنوع و قیمت مناسب." },
  { slug: "clinique", name: "کلینیک", nameEn: "Clinique", origin: "آمریکا", about: "مراقبت پوست حساس و ضدحساسیت با تست‌های تخصصی پوست." },
  { slug: "numbuzin", name: "نامبوزین", nameEn: "Numbuzin", origin: "کره جنوبی", about: "سرم‌ها و ماسک‌های نوآورانه کره‌ای برای درخشندگی پوست." },
  { slug: "ogx", name: "او جی ایکس", nameEn: "OGX", origin: "آمریکا", about: "مراقبت از مو با فرمول‌های غنی و رایحه‌های ماندگار." },
  { slug: "cerita", name: "سریتا", nameEn: "Cerita", origin: "کره جنوبی", about: "مراقبت تخصصی مو و پوست سر با ترکیبات گیاهی." },
  { slug: "moms-bath-recipe", name: "مامز بس رسیپی", nameEn: "Mom's Bath Recipe", origin: "کره جنوبی", about: "محصولات لایه‌بردار و مراقبت بدن با فرمول‌های ملایم." },
];

export const categories: CategoryNode[] = [
  {
    slug: "cosmetic",
    title: "محصولات آرایشی",
    href: "/cosmetic",
    image: "/img/banners/cat-makeup.jpg",
    tint: "#ffe9ea",
    children: [
      {
        slug: "face-makeup",
        title: "آرایش صورت",
        href: "/cosmetic/face-makeup",
        children: [
          { slug: "blush", title: "رژگونه", href: "/cosmetic/face-makeup/blush" },
          { slug: "concealer", title: "کانسیلر", href: "/cosmetic/face-makeup/concealer" },
          { slug: "foundation", title: "کرم پودر", href: "/cosmetic/face-makeup/foundation" },
          { slug: "powder", title: "پودر صورت", href: "/cosmetic/face-makeup/powder" },
        ],
      },
      {
        slug: "eye-makeup",
        title: "آرایش چشم",
        href: "/cosmetic/eye-makeup",
        children: [
          { slug: "mascara", title: "ریمل", href: "/cosmetic/eye-makeup/mascara" },
          { slug: "eyeliner", title: "خط چشم", href: "/cosmetic/eye-makeup/eyeliner" },
          { slug: "shadow-palette", title: "پالت سایه", href: "/cosmetic/eye-makeup/shadow-palette" },
        ],
      },
      {
        slug: "lip-makeup",
        title: "آرایش لب",
        href: "/cosmetic/lip-makeup",
        children: [
          { slug: "lipstick", title: "رژ لب", href: "/cosmetic/lip-makeup/lipstick" },
          { slug: "lip-gloss", title: "لیپ گلاس", href: "/cosmetic/lip-makeup/lip-gloss" },
        ],
      },
      {
        slug: "eyebrow-makeup",
        title: "آرایش ابرو",
        href: "/cosmetic/eyebrow-makeup",
        children: [
          { slug: "pencil", title: "مداد ابرو", href: "/cosmetic/eyebrow-makeup/pencil" },
          { slug: "soap-and-gel", title: "صابون و ژل ابرو", href: "/cosmetic/eyebrow-makeup/soap-and-gel" },
        ],
      },
    ],
  },
  {
    slug: "body",
    title: "محصولات بهداشتی بدن",
    href: "/body",
    image: "/img/banners/cat-body.jpg",
    tint: "#eaf0ff",
    children: [
      { slug: "body-scrub", title: "لایه بردار بدن", href: "/body/body-scrub" },
      { slug: "deodorant", title: "دئودرانت و مام رول", href: "/body/deodorant" },
      { slug: "body-wash", title: "شامپو بدن", href: "/body/body-wash" },
      { slug: "hand-cream", title: "کرم دست", href: "/body/hand-cream" },
    ],
  },
  {
    slug: "skin",
    title: "محصولات مراقبت از پوست",
    href: "/skin",
    image: "/img/banners/cat-skin.jpg",
    tint: "#e6f7f1",
    children: [
      {
        slug: "cleanser",
        title: "پاک‌کننده پوست",
        href: "/skin/cleanser",
        children: [
          { slug: "toner", title: "تونر", href: "/skin/cleanser/toner" },
          { slug: "face-wash", title: "شوینده صورت", href: "/skin/cleanser/face-wash" },
        ],
      },
      {
        slug: "skin-care",
        title: "مراقبت پوست",
        href: "/skin/skin-care",
        children: [
          { slug: "skin-serum", title: "سرم پوستی", href: "/skin/skin-care/skin-serum" },
          { slug: "moisturizing-and-hydrating", title: "مرطوب‌کننده و آبرسان", href: "/skin/skin-care/moisturizing-and-hydrating" },
          { slug: "eye-cream", title: "کرم دور چشم", href: "/skin/skin-care/eye-cream" },
          { slug: "sunscreen", title: "ضد آفتاب", href: "/skin/skin-care/sunscreen" },
          { slug: "anti-swelling", title: "ضد جوش", href: "/skin/skin-care/anti-swelling" },
        ],
      },
      { slug: "mask", title: "ماسک صورت", href: "/skin/mask" },
    ],
  },
  {
    slug: "hair",
    title: "محصولات مراقبت از مو",
    href: "/hair",
    image: "/img/banners/cat-hair.jpg",
    tint: "#fff3e6",
    children: [
      { slug: "shampoo", title: "شامپو", href: "/hair/shampoo" },
      { slug: "hair-accessories", title: "ابزار جانبی مو", href: "/hair/hair-accessories" },
      { slug: "strengthening-eyelashes", title: "تقویت مژه و ابرو", href: "/hair/strengthening-eyelashes" },
      { slug: "hair-oil", title: "روغن و سرم مو", href: "/hair/hair-oil" },
    ],
  },
];

const P = "/img/products";

export const products: Product[] = [
  {
    slug: "cosrx-aha7-whitehead-power-liquid",
    name: "تونر لایه بردار جوش سرسفید AHA7 کوزارکس",
    nameEn: "Cosrx AHA7 Whitehead Power Liquid",
    brand: "cosrx",
    category: "تونر",
    categoryHref: "/skin/cleanser/toner",
    root: "skin",
    price: 1390000,
    oldPrice: 3340000,
    rating: 4,
    reviews: 1,
    image: `${P}/cosrx-aha7.jpg`,
    images: [
      `${P}/cosrx-aha7.jpg`,
      `${P}/cosrx-aha7-2.jpg`,
      `${P}/cosrx-aha7-3.jpg`,
      `${P}/cosrx-aha7-4.jpg`,
      `${P}/cosrx-aha7-5.jpg`,
      `${P}/cosrx-aha7-6.jpg`,
    ],
    expiring: true,
    volume: "۱۰۰ میلی‌لیتر",
    origin: "کره جنوبی",
    stock: 7,
    summary:
      "محلول لایه‌بردار ملایم با ۷٪ آلفا هیدروکسی اسید برای پاک‌سازی منافذ، کاهش جوش‌های سرسفید و شفافیت پوست.",
    specs: [
      { label: "برند", value: "Cosrx" },
      { label: "حجم", value: "۱۰۰ میلی‌لیتر" },
      { label: "نوع پوست", value: "چرب، مختلط و مستعد جوش" },
      { label: "کشور سازنده", value: "کره جنوبی" },
      { label: "تاریخ انقضا", value: "اردیبهشت ۱۴۰۶" },
    ],
  },
  {
    slug: "beauty-of-joseon-calming-serum-green-tea-panthenol",
    name: "سرم ضد التهاب بیوتی آف جوسان حاوی چای سبز و پنتنول",
    nameEn: "Beauty of Joseon Calming Serum Green Tea + Panthenol",
    brand: "beauty-of-joseon",
    category: "سرم پوستی",
    categoryHref: "/skin/skin-care/skin-serum",
    root: "skin",
    price: 1580000,
    oldPrice: 3550000,
    rating: 5,
    reviews: 18,
    image: `${P}/boj-green-tea.jpg`,
    expiring: true,
    volume: "۳۰ میلی‌لیتر",
    origin: "کره جنوبی",
    stock: 12,
    summary: "سرم آرام‌بخش با ۷۶٪ عصاره چای سبز و پنتنول برای کاهش قرمزی و التهاب پوست.",
    specs: [
      { label: "برند", value: "Beauty of Joseon" },
      { label: "حجم", value: "۳۰ میلی‌لیتر" },
      { label: "نوع پوست", value: "همه انواع پوست، حساس" },
      { label: "کشور سازنده", value: "کره جنوبی" },
    ],
  },
  {
    slug: "mams-bath-recipe-body-peeling-pad",
    name: "پد لایه بردار بدن مامز بس رسیپی",
    nameEn: "Mom's Bath Recipe Body Peeling Pad",
    brand: "moms-bath-recipe",
    category: "لایه بردار بدن",
    categoryHref: "/body/body-scrub",
    root: "body",
    price: 290000,
    oldPrice: 630000,
    rating: 4.5,
    reviews: 9,
    image: `${P}/mams-peeling-pad.jpg`,
    stock: 24,
    summary: "پد لایه‌بردار بدن با بافت نرم برای حذف سلول‌های مرده و نرمی پوست.",
    specs: [
      { label: "برند", value: "Mam's Bath Recipe" },
      { label: "تعداد", value: "۶۰ پد" },
      { label: "کشور سازنده", value: "کره جنوبی" },
    ],
  },
  {
    slug: "sheglam-set-me-up-brow-hold",
    name: "صابون ابروی شیگلم",
    nameEn: "Sheglam Set Me Up Brow Hold",
    brand: "sheglam",
    category: "صابون و ژل ابرو",
    categoryHref: "/cosmetic/eyebrow-makeup/soap-and-gel",
    root: "cosmetic",
    price: 890000,
    oldPrice: 1910000,
    rating: 4.2,
    reviews: 33,
    image: `${P}/sheglam-brow-wax.jpg`,
    stock: 31,
    summary: "ژل صابونی فرم‌دهنده ابرو با ماندگاری بالا و ظاهر طبیعی.",
    specs: [
      { label: "برند", value: "Sheglam" },
      { label: "حجم", value: "۱۰ گرم" },
      { label: "کشور سازنده", value: "چین" },
    ],
  },
  {
    slug: "beaulis-mini-shadow-pallete-day-dream",
    name: "پلت سایه مینی بیولیس مدل Day Dream",
    nameEn: "Beaulis Mini Shadow Palette Day Dream",
    brand: "beaulis",
    category: "پالت سایه",
    categoryHref: "/cosmetic/eye-makeup/shadow-palette",
    root: "cosmetic",
    price: 430000,
    oldPrice: 900000,
    rating: 4.6,
    reviews: 21,
    image: `${P}/beaulis-shadow.jpg`,
    stock: 17,
    summary: "پالت سایه مینی با رنگ‌های خاکی و پیگمنت بالا برای آرایش روزانه.",
    specs: [
      { label: "برند", value: "Beaulis" },
      { label: "تعداد رنگ", value: "۶ رنگ" },
      { label: "کشور سازنده", value: "آلمان" },
    ],
  },
  {
    slug: "beauty-of-joseon-revive-serum-ginseng-snail",
    name: "سرم ترمیم‌کننده بیوتی آف جوسان حاوی عصاره جینسینگ و حلزون",
    nameEn: "Beauty of Joseon Revive Serum Ginseng + Snail Mucin",
    brand: "beauty-of-joseon",
    category: "سرم پوستی",
    categoryHref: "/skin/skin-care/skin-serum",
    root: "skin",
    price: 1800000,
    oldPrice: 3550000,
    rating: 4.8,
    reviews: 41,
    image: `${P}/boj-snail.jpg`,
    stock: 14,
    summary: "سرم ترمیم‌کننده با ۶۳٪ موکوس حلزون و عصاره جینسینگ برای بازسازی پوست.",
    specs: [
      { label: "برند", value: "Beauty of Joseon" },
      { label: "حجم", value: "۳۰ میلی‌لیتر" },
      { label: "کشور سازنده", value: "کره جنوبی" },
    ],
  },
  {
    slug: "kiko-smart-colour-blush",
    name: "رژگونه پودری کیکو مدل Smart Colour",
    nameEn: "Kiko Milano Smart Colour Blush",
    brand: "kiko-milano",
    category: "رژگونه",
    categoryHref: "/cosmetic/face-makeup/blush",
    root: "cosmetic",
    price: 3570000,
    oldPrice: 6750000,
    rating: 3,
    reviews: 4,
    image: `${P}/kiko-blush.jpg`,
    colors: ["#e28b7f", "#d96b7f", "#c98c74", "#b45f6a", "#e0a08d", "#a94f58"],
    stock: 8,
    summary: "رژگونه پودری با بافت نرم و پیگمنت بالا برای رنگ‌دهی یکدست.",
    specs: [
      { label: "برند", value: "Kiko Milano" },
      { label: "وزن", value: "۵ گرم" },
      { label: "کشور سازنده", value: "ایتالیا" },
    ],
  },
  {
    slug: "axis-y-spot-the-difference-blemish-treatment",
    name: "سرم ضد جوش و جای جوش اکسیس وای",
    nameEn: "Axis-Y Spot The Difference Blemish Treatment",
    brand: "axis-y",
    category: "ضد جوش",
    categoryHref: "/skin/skin-care/anti-swelling",
    root: "skin",
    price: 1980000,
    oldPrice: 3660000,
    rating: 4.4,
    reviews: 16,
    image: `${P}/axis-y-spot.jpg`,
    expiring: true,
    stock: 10,
    summary: "سرم موضعی ضد جوش با ۷۰٪ عصاره گیاهی برای calm کردن سریع جوش‌ها.",
    specs: [
      { label: "برند", value: "Axis-Y" },
      { label: "حجم", value: "۱۵ میلی‌لیتر" },
      { label: "کشور سازنده", value: "کره جنوبی" },
    ],
  },
  {
    slug: "medicube-pdrn-rose-deodorant-coconut-rose",
    name: "دئودرانت استیکی مدی کیوب با رایحه نارگیل و گل رز",
    nameEn: "Medicube PDRN Rose Deodorant Coconut Rose",
    brand: "medicube",
    category: "دئودرانت و مام رول",
    categoryHref: "/body/deodorant",
    root: "body",
    price: 6110000,
    oldPrice: 7130000,
    isNew: true,
    image: `${P}/medicube-deodorant.jpg`,
    stock: 13,
    summary: "دئودرانت استیکی با PDRN و رایحه نارگیل و گل رز، ضدتعریق و مرطوب‌کننده.",
    specs: [
      { label: "برند", value: "Medicube" },
      { label: "حجم", value: "۵۰ گرم" },
      { label: "کشور سازنده", value: "کره جنوبی" },
    ],
  },
  {
    slug: "dr-althea-lash-boost-serum",
    name: "سرم تقویت مژه دکتر آلتیا مدل Lash Boost",
    nameEn: "Dr Althea Lash Boost Serum",
    brand: "dr-althea",
    category: "تقویت مژه و ابرو",
    categoryHref: "/hair/strengthening-eyelashes",
    root: "hair",
    price: 4270000,
    isNew: true,
    rating: 4.6,
    reviews: 11,
    image: `${P}/althea-lash.jpg`,
    stock: 9,
    summary: "سرم تقویت‌کننده مژه و ابرو با پپتیدها برای رشد و تراکم بیشتر.",
    specs: [
      { label: "برند", value: "Dr Althea" },
      { label: "حجم", value: "۹ میلی‌لیتر" },
      { label: "کشور سازنده", value: "کره جنوبی" },
    ],
  },
  {
    slug: "dr-althea-aqua-marine-watery-cream",
    name: "کرم آبرسان آکوا مارین دکتر آلتیا مدل Aqua Marine",
    nameEn: "Dr Althea Aqua Marine Watery Cream",
    brand: "dr-althea",
    category: "مرطوب‌کننده و آبرسان",
    categoryHref: "/skin/skin-care/moisturizing-and-hydrating",
    root: "skin",
    price: 3570000,
    isNew: true,
    rating: 4.7,
    reviews: 8,
    image: `${P}/althea-cream.jpg`,
    stock: 16,
    summary: "کرم آبرسان سبک با بافت آبی برای آبرسانی عمیق و بدون چربی.",
    specs: [
      { label: "برند", value: "Dr Althea" },
      { label: "حجم", value: "۵۰ میلی‌لیتر" },
      { label: "کشور سازنده", value: "کره جنوبی" },
    ],
  },
  {
    slug: "dr-althea-retinol-flat-iron-eye-roller",
    name: "دور چشم ضدچروک و جوان‌ساز رولری دکتر آلتیا مدل Retinol Flat Iron",
    nameEn: "Dr Althea Retinol Flat Iron Eye Roller",
    brand: "dr-althea",
    category: "کرم دور چشم",
    categoryHref: "/skin/skin-care/eye-cream",
    root: "skin",
    price: 4860000,
    isNew: true,
    rating: 4.5,
    reviews: 6,
    image: `${P}/althea-eye.jpg`,
    stock: 11,
    summary: "کرم دور چشم رولری با رتینول برای کاهش چین‌وچروک و پف زیر چشم.",
    specs: [
      { label: "برند", value: "Dr Althea" },
      { label: "حجم", value: "۱۵ میلی‌لیتر" },
      { label: "کشور سازنده", value: "کره جنوبی" },
    ],
  },
  {
    slug: "sheglam-blowout-bliss-triple-threat-hair-dryer",
    name: "سشوار حرفه‌ای ۳ کاره شیگلم مدل Blowout Bliss Triple Threat",
    nameEn: "Sheglam Blowout Bliss Triple Threat Hair Dryer",
    brand: "sheglam",
    category: "ابزار جانبی مو",
    categoryHref: "/hair/hair-accessories",
    root: "hair",
    price: 22210000,
    isNew: true,
    image: `${P}/sheglam-dryer.jpg`,
    stock: 5,
    summary: "سشوار سه‌کاره حرفه‌ای با سه سری مختلف برای خشک‌کردن، حجم‌دهی و صاف‌کردن مو.",
    specs: [
      { label: "برند", value: "Sheglam" },
      { label: "توان", value: "۱۸۰۰ وات" },
      { label: "تعداد سری", value: "۳ عدد" },
    ],
  },
  {
    slug: "sheglam-hydra-shot-steam-blowout-brush-pro",
    name: "برس حرارتی بخاردار حجم‌دهنده مو شیگلم مدل Hydra Shot",
    nameEn: "Sheglam Hydra Shot Steam Blowout Brush Pro",
    brand: "sheglam",
    category: "ابزار جانبی مو",
    categoryHref: "/hair/hair-accessories",
    root: "hair",
    price: 25490000,
    isNew: true,
    image: `${P}/sheglam-brush.jpg`,
    stock: 4,
    summary: "برس حرارتی بخاردار با پوشش سرامیکی برای حجم‌دهی و براقی مو.",
    specs: [
      { label: "برند", value: "Sheglam" },
      { label: "توان", value: "۱۲۰۰ وات" },
      { label: "فناوری", value: "بخار آبی" },
    ],
  },
  {
    slug: "sheglam-hydra-shot-steam-straightening-brush-pro",
    name: "برس حرارتی بخاردار صاف‌کننده مو شیگلم مدل Hydra Shot",
    nameEn: "Sheglam Hydra Shot Steam Straightening Brush Pro",
    brand: "sheglam",
    category: "ابزار جانبی مو",
    categoryHref: "/hair/hair-accessories",
    root: "hair",
    price: 25490000,
    isNew: true,
    image: `${P}/sheglam-straight.jpg`,
    stock: 6,
    summary: "برس صاف‌کننده بخاردار با تنظیم دما برای صافی و درخشندگی مو.",
    specs: [
      { label: "برند", value: "Sheglam" },
      { label: "توان", value: "۱۲۰۰ وات" },
      { label: "فناوری", value: "بخار آبی" },
    ],
  },
  {
    slug: "beaulis-mini-lip-gloss-kit-617-luminous",
    name: "ست رژ لب مینی و براق بیولیس مدل ۶۱۷",
    nameEn: "Beaulis Mini Lip Gloss Kit 617 Luminous",
    brand: "beaulis",
    category: "لیپ گلاس",
    categoryHref: "/cosmetic/lip-makeup/lip-gloss",
    root: "cosmetic",
    price: 740000,
    rating: 4.3,
    reviews: 14,
    image: `${P}/beaulis-lipgloss.jpg`,
    stock: 22,
    summary: "ست لیپ گلاس مینی براق با ترکیب رنگ‌های شفاف و درخشان.",
    specs: [
      { label: "برند", value: "Beaulis" },
      { label: "تعداد", value: "۳ عدد" },
      { label: "کشور سازنده", value: "آلمان" },
    ],
  },
  {
    slug: "shigelam-liquid-blush",
    name: "رژگونه مایع شیگلم",
    nameEn: "Sheglam Liquid Blush",
    brand: "sheglam",
    category: "رژگونه",
    categoryHref: "/cosmetic/face-makeup/blush",
    root: "cosmetic",
    price: 1190000,
    oldPrice: 1610000,
    rating: 4.2,
    reviews: 57,
    image: `${P}/sheglam-blush.jpg`,
    colors: ["#e79a8e", "#d97c86", "#c96b5f", "#b85b78", "#e7b1a4", "#d48f79", "#ca7466", "#b9675f", "#e3a39a", "#dd8d92"],
    bestseller: true,
    stock: 28,
    summary: "رژگونه مایع با پوشش سبک و قابل لایه‌بندی برای ظاهر طبیعی و ماندگار.",
    specs: [
      { label: "برند", value: "Sheglam" },
      { label: "حجم", value: "۵ میلی‌لیتر" },
      { label: "کشور سازنده", value: "چین" },
    ],
  },
  {
    slug: "the-ordinary-niacinamide",
    name: "سرم نیاسینامید + زینک اوردینری",
    nameEn: "The Ordinary Niacinamide 10% + Zinc 1%",
    brand: "the-ordinary",
    category: "سرم پوستی",
    categoryHref: "/skin/skin-care/skin-serum",
    root: "skin",
    price: 2690000,
    rating: 4.3,
    reviews: 96,
    image: `${P}/ordinary-niacinamide.jpg`,
    bestseller: true,
    volume: "۳۰ میلی‌لیتر",
    origin: "کانادا",
    stock: 35,
    summary: "سرم کنترل چربی و کاهش منافذ با ۱۰٪ نیاسینامید و ۱٪ زینک.",
    specs: [
      { label: "برند", value: "The Ordinary" },
      { label: "حجم", value: "۳۰ میلی‌لیتر" },
      { label: "کشور سازنده", value: "کانادا" },
    ],
  },
  {
    slug: "maybelline-instant-anti-age-eraser-concealer",
    name: "کانسیلر میبلین مدل آنتی ایج",
    nameEn: "Maybelline Instant Anti-Age Eraser Concealer",
    brand: "maybelline",
    category: "کانسیلر",
    categoryHref: "/cosmetic/face-makeup/concealer",
    root: "cosmetic",
    price: 2940000,
    rating: 5,
    reviews: 44,
    image: `${P}/maybelline-concealer.jpg`,
    colors: ["#f1d3bf", "#e7bfa6", "#d9a98d", "#c68f74"],
    bestseller: true,
    stock: 19,
    summary: "کانسیلر مایع با اپلیکاتور اسفنجی برای پوشش تیرگی دور چشم و لک.",
    specs: [
      { label: "برند", value: "Maybelline" },
      { label: "حجم", value: "۶.۸ میلی‌لیتر" },
      { label: "کشور سازنده", value: "آمریکا" },
    ],
  },
  {
    slug: "maybelline-lash-sensational-sky-high-mascara",
    name: "ریمل حجم‌دهنده و بلندکننده میبلین مدل Sky High",
    nameEn: "Maybelline Lash Sensational Sky High Mascara",
    brand: "maybelline",
    category: "ریمل",
    categoryHref: "/cosmetic/eye-makeup/mascara",
    root: "cosmetic",
    price: 2940000,
    rating: 5,
    reviews: 120,
    image: `${P}/maybelline-mascara.jpg`,
    bestseller: true,
    stock: 42,
    summary: "ریمل محبوب با برس انعطاف‌پذیر برای حجم و بلندی فوق‌العاده مژه‌ها.",
    specs: [
      { label: "برند", value: "Maybelline" },
      { label: "حجم", value: "۷.۲ میلی‌لیتر" },
      { label: "کشور سازنده", value: "آمریکا" },
    ],
  },
  {
    slug: "sheglam-lip-plumper",
    name: "رژ لب حجم‌دهنده شیگلم",
    nameEn: "Sheglam Lip Plumper",
    brand: "sheglam",
    category: "لیپ گلاس",
    categoryHref: "/cosmetic/lip-makeup/lip-gloss",
    root: "cosmetic",
    price: 1940000,
    rating: 5,
    reviews: 73,
    image: `${P}/sheglam-liplumper.jpg`,
    colors: ["#e8b4ae", "#d99a95", "#c9807e", "#b96a6a", "#e2a3a8", "#cf8f92", "#d7a69c"],
    bestseller: true,
    stock: 26,
    summary: "رژ لب براق با فرمول حجم‌دهنده و ترکیبات مرطوب‌کننده لب.",
    specs: [
      { label: "برند", value: "Sheglam" },
      { label: "حجم", value: "۴ میلی‌لیتر" },
      { label: "کشور سازنده", value: "چین" },
    ],
  },
  {
    slug: "isdin-fusion-water-colored-sunscreen",
    name: "ضد آفتاب فیوژن واتر رنگی ایزدین مدل Magic",
    nameEn: "Isdin Fusion Water Magic Color",
    brand: "isdin",
    category: "ضد آفتاب",
    categoryHref: "/skin/skin-care/sunscreen",
    root: "skin",
    price: 6190000,
    rating: 4,
    reviews: 29,
    image: `${P}/isdin-magic.jpg`,
    bestseller: true,
    stock: 15,
    summary: "ضد آفتاب رنگی با SPF 50 و بافت سبک، مناسب استفاده روزانه.",
    specs: [
      { label: "برند", value: "Isdin" },
      { label: "SPF", value: "۵۰" },
      { label: "حجم", value: "۵۰ میلی‌لیتر" },
      { label: "کشور سازنده", value: "اسپانیا" },
    ],
  },
  {
    slug: "concealer-revolution-revolution",
    name: "کانسیلر رولوشن Revolution",
    nameEn: "Revolution Conceal & Define Concealer",
    brand: "revolution",
    category: "کانسیلر",
    categoryHref: "/cosmetic/face-makeup/concealer",
    root: "cosmetic",
    price: 2310000,
    oldPrice: 2720000,
    image: `${P}/revolution-1.jpg`,
    images: [
      `${P}/revolution-1.jpg`,
      `${P}/revolution-2.jpg`,
      `${P}/revolution-3.jpg`,
      `${P}/revolution-4.jpg`,
      `${P}/revolution-5.jpg`,
      `${P}/revolution-6.jpg`,
    ],
    colors: ["#8d6248", "#b98b6e", "#e5c1a6", "#a97c65", "#c18f74", "#d7a890", "#e8c3ae", "#f3d8c7"],
    soldOutColors: [3, 4, 5, 6, 7],
    bestseller: true,
    stock: 21,
    summary: "کانسیلر با پوشش بالا و ماندگاری طولانی برای پنهان‌کردن تیرگی و لک.",
    specs: [
      { label: "برند", value: "Revolution" },
      { label: "حجم", value: "۶ میلی‌لیتر" },
      { label: "نوع پوست", value: "همه انواع پوست" },
      { label: "کشور سازنده", value: "انگلستان" },
    ],
  },
  {
    slug: "sheglam-brows-on-demand-2-in-1-brow-pencil",
    name: "مداد ابرو دو سر شیگلم",
    nameEn: "Sheglam Brows On Demand 2-in-1 Brow Pencil",
    brand: "sheglam",
    category: "مداد ابرو",
    categoryHref: "/cosmetic/eyebrow-makeup/pencil",
    root: "cosmetic",
    price: 1850000,
    rating: 4,
    reviews: 37,
    image: `${P}/sheglam-brow-pencil.jpg`,
    colors: ["#6b4f3a", "#7d5c43", "#8e6a4d", "#a37b58"],
    stock: 33,
    summary: "مداد ابرو دو سر با مغزی نرم و برس برای فرم‌دهی و پرکردن ابرو.",
    specs: [
      { label: "برند", value: "Sheglam" },
      { label: "نوع", value: "دو سر با برس" },
      { label: "کشور سازنده", value: "چین" },
    ],
  },
];

export const posts: Post[] = [
  {
    slug: "original-and-fake-cosmetics-guide",
    title: "راهنمای تشخیص اصل و تقلبی لوازم آرایشی؛ نشانه‌های مشترک و راهنمای هر برند",
    category: "آرایشی و زیبایی",
    categoryHref: "/category/آرایشی-و-زیبایی",
    author: "شبنم حاتمی",
    date: "سه‌شنبه، ۱۰ آذر ۱۴۰۵",
    readTime: 19,
    cover: "/img/blog/fake-cosmetics.webp",
    excerpt:
      "تشخیص محصول اصل از تقلبی یکی از مهم‌ترین دغدغه‌های خریداران لوازم آرایشی است. در این راهنما نشانه‌های مشترک و نکات هر برند را مرور می‌کنیم.",
    body: `<h2>چرا تشخیص اصل از تقلبی مهم است؟</h2><p>استفاده از محصولات تقلبی نه‌تنها نتیجه‌ی مطلوبی ندارد، بلکه می‌تواند باعث حساسیت، التهاب و آسیب جدی به پوست شود. بسته‌بندی، بارکد، بافت و رایحه از مهم‌ترین نشانه‌هایی هستند که باید بررسی شوند.</p><h2>نشانه‌های مشترک محصول اصل</h2><ul><li>چاپ واضح و بدون غلط املایی روی بسته‌بندی</li><li>وجود بارکد و کد رهگیری قابل استعلام</li><li>کیفیت درب، پمپ و اتصالات بسته‌بندی</li><li>تاریخ تولید و انقضای خوانا و استاندارد</li></ul><h2>برند به برند بررسی کنید</h2><p>هر برند نشانه‌های اختصاصی خود را دارد؛ از فونت و رنگ لوگو تا شکل قالب و شماره‌های سریال. در لومینا تمام محصولات با ضمانت اصالت کالا عرضه می‌شوند تا با خیال راحت خرید کنید.</p><blockquote>قبل از خرید، عکس بسته‌بندی و کد سریال محصول را با نمونه‌های رسمی برند مقایسه کنید.</blockquote><h2>جمع‌بندی</h2><p>خرید از فروشگاه‌های معتبر، بررسی بسته‌بندی و نگه‌داشتن فاکتور، سه گام ساده اما مؤثر برای جلوگیری از خرید محصول تقلبی است.</p>`,
  },
  {
    slug: "how-to-use-cosrx-pimple-patch",
    title: "طرز استفاده از پچ جوش کوزارکس؛ روی کدام جوش و چند ساعت",
    category: "مراقبت از پوست",
    categoryHref: "/category/مراقبت-از-پوست",
    author: "شبنم حاتمی",
    date: "سه‌شنبه، ۱۰ آذر ۱۴۰۵",
    readTime: 12,
    cover: "/img/blog/cosrx-patch.webp",
    excerpt:
      "پچ جوش کوزارکس یکی از محبوب‌ترین راهکارهای خانگی برای جوش‌های سرسفید است. اما روی چه جوشی باید استفاده شود و چند ساعت بماند؟",
    body: `<h2>پچ جوش چگونه کار می‌کند؟</h2><p>پچ هیدروکلوئید با جذب ترشحات و محافظت از ناحیه‌ی جوش، روند التیام را سریع‌تر می‌کند و از دست‌زدن و تحریک جلوگیری می‌کند.</p><h2>روی کدام جوش استفاده شود؟</h2><ul><li>جوش‌های سرسفید و چرکی</li><li>جوش‌هایی که پوست روی آن‌ها باز شده است</li><li>جوش‌های التهابی بدون سر باز (با احتیاط)</li></ul><p>برای جوش‌های زیرپوستی و کیستیک، پچ تنها نقش محافظتی دارد و باید با سرم ضد جوش ترکیب شود.</p><h2>چند ساعت بماند؟</h2><p>بهترین حالت ۶ تا ۸ ساعت است؛ معمولاً شب قبل از خواب بهترین زمان استفاده است. اگر پچ سفید و متورم شد، زمان تعویض آن رسیده است.</p><blockquote>پوست را قبل از چسباندن کاملاً خشک کنید تا پچ به خوبی بچسبد.</blockquote><h2>جمع‌بندی</h2><p>استفاده‌ی درست از پچ جوش می‌تواند روند بهبود را کوتاه‌تر کند، اما جایگزین درمان اصولی پوست چرب و مستعد جوش نیست.</p>`,
  },
  {
    slug: "cliven-original-and-fake",
    title: "کلیون اصل و تقلبی؛ نشانه‌ها برای کرم چندمنظوره و دئودورانت کرمی",
    category: "محصولات بهداشتی",
    categoryHref: "/category/health",
    author: "شبنم حاتمی",
    date: "دوشنبه، ۹ آذر ۱۴۰۵",
    readTime: 11,
    cover: "/img/banners/cat-body.jpg",
    excerpt:
      "کلیون یکی از پرفروش‌ترین برندهای بهداشتی است. در این مقاله نشانه‌های اصل و تقلبی کرم چندمنظوره و دئودورانت کرمی را بررسی می‌کنیم.",
    body: `<h2>کرم چندمنظوره کلیون</h2><p>بافت کرم، رنگ درب و کیفیت چاپ روی قوطی از مهم‌ترین نشانه‌ها هستند. محصول اصل بافتی یکدست و رایحه‌ای ملایم دارد.</p><h2>دئودورانت کرمی</h2><ul><li>یکنواختی بافت و نبود دانه‌های اضافی</li><li>درج تاریخ تولید و انقضا با چاپ برجسته</li><li>بارکد معتبر و کد رهگیری</li></ul><h2>نکات خرید</h2><p>همیشه از فروشگاه‌های شناخته‌شده خرید کنید و در صورت شک، کد محصول را با پشتیبانی برند استعلام کنید.</p>`,
  },
  {
    slug: "bourjois-foundation-original-and-fake",
    title: "کرم پودر بورژوا اصل و تقلبی؛ ایرمت و هلثی میکس را چطور بشناسیم",
    category: "آرایشی و زیبایی",
    categoryHref: "/category/آرایشی-و-زیبایی",
    author: "شبنم حاتمی",
    date: "شنبه، ۷ آذر ۱۴۰۵",
    readTime: 12,
    cover: "/img/banners/kiko.jpg",
    excerpt:
      "کرم پودرهای ایرمت و هلثی میکس بورژوا جزو محبوب‌ترین محصولات این برند هستند. با نشانه‌های اصالت آن‌ها آشنا شوید.",
    body: `<h2>بسته‌بندی و شیشه</h2><p>شیشه‌ی محصول اصل شفافیت و ضخامت یکدستی دارد و پمپ آن با فشار ملایم کار می‌کند.</p><h2>بافت و پوشش</h2><p>بافت کرم پودر اصل سبک و قابل پخش است و بعد از خشک‌شدن تغییر رنگ محسوسی ندارد.</p><h2>شماره رنگ و بارکد</h2><p>شماره رنگ باید با جدول رسمی برند مطابقت داشته باشد. بارکد و سریال را حتماً بررسی کنید.</p>`,
  },
  {
    slug: "how-to-use-bb-cream",
    title: "طرز استفاده از بی‌بی کرم؛ با مرطوب‌کننده یا بدون آن، و انتخاب رنگ",
    category: "آرایشی و زیبایی",
    categoryHref: "/category/آرایشی-و-زیبایی",
    author: "شبنم حاتمی",
    date: "جمعه، ۶ آذر ۱۴۰۵",
    readTime: 14,
    cover: "/img/banners/cat-makeup.jpg",
    excerpt:
      "بی‌بی کرم می‌تواند سبک‌ترین و طبیعی‌ترین پوشش روزانه باشد، به شرطی که درست استفاده شود. در این مقاله همه نکات را مرور می‌کنیم.",
    body: `<h2>قبل از بی‌بی کرم چه بزنیم؟</h2><p>پوست باید تمیز و مرطوب باشد. برای پوست خشک، یک مرطوب‌کننده سبک و برای پوست چرب، ژل آبرسان مناسب است.</p><h2>روش صحیح زدن</h2><ul><li>مقدار به اندازه‌ی یک نخود روی پشت دست</li><li>پخش با برس یا انگشت از مرکز صورت به بیرون</li><li>لایه‌گذاری سبک روی نواحی نیازمند پوشش</li></ul><h2>انتخاب رنگ</h2><p>رنگ را روی خط فک تست کنید و در نور طبیعی بررسی کنید. بین دو رنگ، همیشه رنگ نزدیک‌تر به گردن را انتخاب کنید.</p>`,
  },
  {
    slug: "winter-acne",
    title: "جوش زمستانی؛ چرا پوست خشک‌شده در سرما هم جوش می‌زند و چه کنیم",
    category: "مراقبت از پوست",
    categoryHref: "/category/مراقبت-از-پوست",
    author: "شبنم حاتمی",
    date: "پنجشنبه، ۵ آذر ۱۴۰۵",
    readTime: 15,
    cover: "/img/banners/cat-skin.jpg",
    excerpt:
      "خشکی پوست در زمستان می‌تواند تولید چربی را افزایش دهد و زمینه‌ی جوش شود. راهکارهای مراقبتی زمستانی را بشناسید.",
    body: `<h2>چرا پوست خشک جوش می‌زند؟</h2><p>وقتی سد دفاعی پوست ضعیف می‌شود، تولید سبوم برای جبران خشکی افزایش می‌یابد و منافذ مسدود می‌شوند.</p><h2>روتین پیشنهادی</h2><ul><li>شوینده ملایم بدون سولفات</li><li>آبرسان با هیالورونیک اسید</li><li>مرطوب‌کننده حاوی سرامید</li><li>ضد آفتاب حتی در روزهای ابری</li></ul><h2>چه کارهایی نکنیم؟</h2><p>استفاده‌ی زیاد از لایه‌بردارهای قوی و شست‌وشوی مکرر با آب گرم، خشکی و التهاب را تشدید می‌کند.</p>`,
  },
];

export const homeBanners = [
  { href: "/brand/cosrx", image: "/img/banners/brand-cosrx.png", alt: "کوزارکس" },
  { href: "/brand/maybelline", image: "/img/banners/maybelline-sky.jpg", alt: "میبلین" },
  { href: "/brand/clinique", image: "/img/banners/brand-clinique.png", alt: "کلینیک" },
  { href: "/brand/ogx", image: "/img/banners/brand-ogx.png", alt: "OGX" },
];

export const promoBanners = [
  { href: "/brand/sheglam", image: "/img/banners/sheglam.png", alt: "شیگلم" },
  { href: "/brand/cerita", image: "/img/banners/cerita.png", alt: "سریتا" },
  { href: "/brand/anua", image: "/img/banners/anua.png", alt: "آنوا" },
];

export const categoryChips = [
  { title: "آرایش صورت", href: "/cosmetic/face-makeup", image: "/img/products/kiko-blush.jpg" },
  { title: "آرایش چشم", href: "/cosmetic/eye-makeup", image: "/img/products/beaulis-shadow.jpg" },
  { title: "آرایش لب", href: "/cosmetic/lip-makeup", image: "/img/products/beaulis-lipgloss.jpg" },
  { title: "مراقبت پوست", href: "/skin", image: "/img/banners/cat-skin.jpg" },
  { title: "مراقبت مو", href: "/hair", image: "/img/banners/cat-hair.jpg" },
  { title: "بهداشت بدن", href: "/body", image: "/img/banners/cat-body.jpg" },
  { title: "ضد آفتاب", href: "/skin/skin-care/sunscreen", image: "/img/products/isdin-magic.jpg" },
  { title: "سرم پوستی", href: "/skin/skin-care/skin-serum", image: "/img/products/boj-green-tea.jpg" },
  { title: "ریمل", href: "/cosmetic/eye-makeup/mascara", image: "/img/products/maybelline-mascara.jpg" },
  { title: "رژگونه", href: "/cosmetic/face-makeup/blush", image: "/img/products/sheglam-blush.jpg" },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
export function getBrand(slug: string) {
  return brands.find((b) => b.slug === slug);
}
export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
export function discountOf(p: Product) {
  if (!p.oldPrice || p.oldPrice <= p.price) return 0;
  return Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
}
export function productsByBrand(slug: string) {
  return products.filter((p) => p.brand === slug);
}
export function relatedProducts(p: Product, count = 6) {
  return products
    .filter((x) => x.slug !== p.slug && (x.root === p.root || x.brand === p.brand))
    .slice(0, count);
}
