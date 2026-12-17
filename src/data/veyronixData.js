import shirt1Img from "../assets/shirt/shirt.png";
import shirt2Img from "../assets/shirt/shirt2.png";
import shirt3Img from "../assets/shirt/shirt3.png";
import women1Img from "../assets/women/women.png";
import women2Img from "../assets/women/women2.jpg";
import women3Img from "../assets/women/women3.jpg";
import women4Img from "../assets/women/women4.jpg";
import shoppingImg from "../assets/hero/shopping.png";
import menModelsSlideImg from "../assets/hero/men-editorial-hd.jpg";
import womenModelSlideImg from "../assets/hero/women-editorial-hd.jpg";
import camelCoatImg from "../assets/fashion/camel-coat-real.jpg";
import menOliveCoatImg from "../assets/fashion/men-olive-coat-real.jpg";
import menHoodieImg from "../assets/fashion/men-hoodie-real.jpg";
import menPufferImg from "../assets/fashion/men-puffer-real.jpg";
import cashmereScarfImg from "../assets/fashion/cashmere-scarf-real.jpg";
import leatherToteImg from "../assets/fashion/leather-tote-real.jpg";
import sunglassesImg from "../assets/fashion/acetate-sunglasses-real.jpg";

export const FALLBACK_IMG_BY_GENDER = {
  Men: camelCoatImg,
  Women: womenModelSlideImg,
  Accessories: leatherToteImg,
};

// All external human portraits use 4:5 Imgix face-centered crops (?auto=format&fit=crop&crop=faces&w=640&h=800&q=85)
// so every model sits centered horizontally & vertically inside aspect-[4/5] cards.
const MEN_WINTER_PHOTOS = [
  camelCoatImg,
  menPufferImg,
  menOliveCoatImg,
  menHoodieImg,
  "https://images.unsplash.com/photo-1552578264-c4071606fd14?auto=format&fit=crop&crop=faces&w=640&h=800&q=85",
  "https://images.unsplash.com/photo-1520367745676-56196632073f?auto=format&fit=crop&crop=faces&w=640&h=800&q=85",
  "https://images.unsplash.com/photo-1560665748-d8cbd8563e4e?auto=format&fit=crop&crop=faces&w=640&h=800&q=85",
  "https://images.unsplash.com/photo-1530141828036-d9048b0c2f3b?auto=format&fit=crop&crop=faces&w=640&h=800&q=85",
  "https://images.unsplash.com/photo-1517375256232-4b3b292ed63b?auto=format&fit=crop&crop=faces&w=640&h=800&q=85",
  "https://images.unsplash.com/photo-1513901086246-3250dcb8173b?auto=format&fit=crop&crop=faces&w=640&h=800&q=85",
];

const MEN_SUMMER_PHOTOS = [
  shirt1Img,
  shirt2Img,
  "https://images.unsplash.com/photo-1618498390344-445c804f2ac5?auto=format&fit=crop&crop=faces&w=640&h=800&q=85",
  "https://images.unsplash.com/photo-1576558656222-ba66febe3dec?auto=format&fit=crop&crop=faces&w=640&h=800&q=85",
  "https://images.unsplash.com/photo-1563826693565-15b453e9554a?auto=format&fit=crop&crop=faces&w=640&h=800&q=85",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&crop=faces&w=640&h=800&q=85",
];

// Strictly Women only — Zero Men photos, all centered in 4:5 portrait framing
const WOMEN_WINTER_PHOTOS = [
  womenModelSlideImg,
  women4Img,
  "https://images.unsplash.com/photo-1610765431356-746b93fb77bd?auto=format&fit=crop&crop=faces&w=640&h=800&q=85",
  "https://images.unsplash.com/photo-1631473352507-8264912737bf?auto=format&fit=crop&crop=faces&w=640&h=800&q=85",
  "https://images.unsplash.com/photo-1615349719958-8e6381dd2f3e?auto=format&fit=crop&crop=faces&w=640&h=800&q=85",
  "https://images.unsplash.com/photo-1576558345433-58e777a5e423?auto=format&fit=crop&crop=faces&w=640&h=800&q=85",
  "https://images.unsplash.com/photo-1553037855-86cc562c9dc4?auto=format&fit=crop&crop=faces&w=640&h=800&q=85",
  "https://images.unsplash.com/photo-1743082218018-ca4dbf95d24e?auto=format&fit=crop&crop=faces&w=640&h=800&q=85",
];

const WOMEN_SUMMER_PHOTOS = [
  shirt3Img,
  women3Img,
  women2Img,
  women1Img,
  "https://images.unsplash.com/photo-1581963765745-769185072249?auto=format&fit=crop&crop=faces&w=640&h=800&q=85",
];

const ACCESSORY_WINTER_PHOTOS = [
  cashmereScarfImg,
  leatherToteImg,
  "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&crop=center&w=640&h=800&q=85",
];

const ACCESSORY_SUMMER_PHOTOS = [
  sunglassesImg,
  "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&crop=center&w=640&h=800&q=85",
  "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&crop=center&w=640&h=800&q=85",
  leatherToteImg,
];

export const HERO_MEDIA = {
  menModelsSlide: menModelsSlideImg,
  womenModelSlide: womenModelSlideImg,
  womenEditorial: women1Img,
  womenStreet: women4Img,
  womenChic: women3Img,
  womenCasual: women2Img,
  coupleShopping: shoppingImg,
  camelCoat: camelCoatImg,
  menOliveCoat: menOliveCoatImg,
  menPuffer: menPufferImg,
  menHoodie: menHoodieImg,
  shirtBlue: shirt1Img,
  shirtStripe: shirt2Img,
  shirtCheck: shirt3Img,
  leatherTote: leatherToteImg,
  sunglasses: sunglassesImg,
  scarf: cashmereScarfImg,
};

// First 12 Men, first 12 Women, and Accessories each use distinct centered photos
const CORE_PRODUCTS = [
  {
    id: "men-camel-overcoat",
    title: "Norven Tailored Wool Overcoat",
    gender: "Men",
    season: "Winter",
    category: "Outerwear",
    badge: "WINTER TRENDING",
    price: 245,
    originalPrice: 320,
    rating: 4.9,
    reviews: 142,
    colors: ["Camel", "Olive", "Espresso", "Charcoal"],
    sizes: ["S", "M", "L", "XL"],
    isNewArrival: true,
    isTrending: true,
    img: MEN_WINTER_PHOTOS[0],
    description:
      "Double-faced Italian wool blend overcoat with structured lapels and breathable satin lining.",
  },
  {
    id: "women-trench-ensemble",
    title: "Novare Belted Wool Trench Ensemble",
    gender: "Women",
    season: "Winter",
    category: "Outerwear",
    badge: "WINTER TRENDING",
    price: 225,
    originalPrice: 295,
    rating: 5.0,
    reviews: 176,
    colors: ["Terracotta", "Espresso", "Camel"],
    sizes: ["XS", "S", "M", "L"],
    isNewArrival: true,
    isTrending: true,
    img: WOMEN_WINTER_PHOTOS[0],
    description:
      "Architectural winter wool trench layered over pleated tailored trousers for effortless seasonal polish.",
  },
  {
    id: "men-puffer-jacket",
    title: "Alpine Insulated Puffer Jacket",
    gender: "Men",
    season: "Winter",
    category: "Outerwear",
    badge: "WINTER TRENDING",
    price: 195,
    originalPrice: 260,
    rating: 4.9,
    reviews: 158,
    colors: ["Glacier Gray", "Obsidian", "Olive"],
    sizes: ["S", "M", "L", "XL"],
    isNewArrival: true,
    isTrending: true,
    img: MEN_WINTER_PHOTOS[1],
    description:
      "High-loft recycled down winter puffer engineered for crisp cold mornings with windproof stand collar.",
  },
  {
    id: "women-noir-tailored-coat",
    title: "Milano Noir Double-Breasted Coat",
    gender: "Women",
    season: "Winter",
    category: "Outerwear",
    badge: "WINTER TRENDING",
    price: 248,
    originalPrice: 315,
    rating: 4.9,
    reviews: 149,
    colors: ["Noir Black", "Espresso", "Sand"],
    sizes: ["XS", "S", "M", "L"],
    isNewArrival: true,
    isTrending: true,
    img: WOMEN_WINTER_PHOTOS[2],
    description:
      "Tailored winter wool coat in deep noir with sculpted collar and brushed cashmere hand-feel.",
  },
  {
    id: "men-olive-overcoat",
    title: "Milano Olive Merino Overcoat",
    gender: "Men",
    season: "Winter",
    category: "Outerwear",
    badge: "WINTER",
    price: 255,
    originalPrice: 330,
    rating: 4.9,
    reviews: 124,
    colors: ["Deep Olive", "Charcoal", "Espresso"],
    sizes: ["S", "M", "L", "XL"],
    isNewArrival: true,
    isTrending: false,
    img: MEN_WINTER_PHOTOS[2],
    description:
      "Tailored deep-olive wool overcoat paired cleanly over dark winter knitwear.",
  },
  {
    id: "women-slate-blazer-knit",
    title: "Nordic Charcoal Blazer & Turtleneck",
    gender: "Women",
    season: "Winter",
    category: "Knitwear & Hoodies",
    badge: "WINTER",
    price: 178,
    originalPrice: 230,
    rating: 4.8,
    reviews: 132,
    colors: ["Charcoal Gray", "Espresso"],
    sizes: ["XS", "S", "M", "L"],
    isNewArrival: true,
    isTrending: false,
    img: WOMEN_WINTER_PHOTOS[4],
    description:
      "Structured wool-blend blazer layered over a fine-gauge ribbed merino turtleneck.",
  },
  {
    id: "men-heavyweight-hoodie",
    title: "Midnight Heavyweight Fleece Hoodie",
    gender: "Men",
    season: "Winter",
    category: "Knitwear & Hoodies",
    badge: "WINTER",
    price: 96,
    originalPrice: 128,
    rating: 4.8,
    reviews: 204,
    colors: ["Midnight Navy", "Charcoal", "Espresso"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    isNewArrival: true,
    isTrending: false,
    img: MEN_WINTER_PHOTOS[3],
    description:
      "480gsm organic French terry winter hoodie with structured double-lined hood and tailored ribbed cuffs.",
  },
  {
    id: "women-obsidian-longline-coat",
    title: "Obsidian Longline Cashmere Coat",
    gender: "Women",
    season: "Winter",
    category: "Outerwear",
    badge: "WINTER",
    price: 265,
    originalPrice: 340,
    rating: 4.9,
    reviews: 162,
    colors: ["Noir Black", "Espresso"],
    sizes: ["XS", "S", "M", "L"],
    isNewArrival: true,
    isTrending: false,
    img: WOMEN_WINTER_PHOTOS[3],
    description:
      "Full-length winter wool-cashmere coat with clean minimalist lapels and satin lining.",
  },
  {
    id: "men-autumn-layered-coat",
    title: "Soho Layered Flannel & Coat Set",
    gender: "Men",
    season: "Winter",
    category: "Outerwear",
    badge: "WINTER",
    price: 215,
    originalPrice: 280,
    rating: 4.8,
    reviews: 111,
    colors: ["Olive / Navy", "Espresso"],
    sizes: ["S", "M", "L", "XL"],
    isNewArrival: false,
    isTrending: false,
    img: MEN_WINTER_PHOTOS[4],
    description:
      "Effortless cold-weather layering combining a tailored coat over brushed cotton shirting.",
  },
  {
    id: "women-colorblock-windbreaker",
    title: "Zeron Retro Thermal Track Jacket",
    gender: "Women",
    season: "Winter",
    category: "Outerwear",
    badge: "WINTER",
    price: 118,
    originalPrice: 160,
    rating: 4.8,
    reviews: 115,
    colors: ["Teal / Berry", "Obsidian"],
    sizes: ["XS", "S", "M", "L"],
    isNewArrival: false,
    isTrending: false,
    img: WOMEN_WINTER_PHOTOS[1],
    description:
      "Lined water-repellent winter shell jacket with relaxed street proportions and high funnel collar.",
  },
  {
    id: "men-waffle-shirt",
    title: "Waffle Knit Camp Collar Shirt",
    gender: "Men",
    season: "Summer",
    category: "Shirts & Tops",
    badge: "SUMMER",
    price: 68,
    originalPrice: 95,
    rating: 4.8,
    reviews: 218,
    colors: ["Slate Blue", "Ivory", "Espresso"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    isNewArrival: true,
    isTrending: false,
    img: MEN_SUMMER_PHOTOS[0],
    description:
      "Breathable cotton-waffle camp shirt tailored with a relaxed drape for sunny days and warm nights.",
  },
  {
    id: "women-windowpane-blouse",
    title: "Windowpane Tie-Front Linen Shirt",
    gender: "Women",
    season: "Summer",
    category: "Shirts & Tops",
    badge: "SUMMER",
    price: 74,
    originalPrice: 98,
    rating: 4.7,
    reviews: 129,
    colors: ["Crisp White", "Sand", "Charcoal"],
    sizes: ["XS", "S", "M", "L", "XL"],
    isNewArrival: true,
    isTrending: false,
    img: WOMEN_SUMMER_PHOTOS[0],
    description:
      "Breezy woven cotton-linen blouse featuring roll-tab sleeves and a flattering tie-waist silhouette.",
  },
  {
    id: "men-stripe-resort-shirt",
    title: "Riviera Striped Poplin Shirt",
    gender: "Men",
    season: "Summer",
    category: "Shirts & Tops",
    badge: "SUMMER",
    price: 64,
    originalPrice: 88,
    rating: 4.8,
    reviews: 163,
    colors: ["Navy Stripe", "Espresso Stripe"],
    sizes: ["S", "M", "L", "XL"],
    isNewArrival: false,
    isTrending: false,
    img: MEN_SUMMER_PHOTOS[1],
    description:
      "Crisp vertical-stripe cotton poplin button-down crafted for sharp summer and resort looks.",
  },
  {
    id: "women-flutter-dress",
    title: "Blush Flutter-Sleeve Midi Dress",
    gender: "Women",
    season: "Summer",
    category: "Dresses & Sets",
    badge: "SUMMER",
    price: 148,
    originalPrice: 195,
    rating: 4.9,
    reviews: 97,
    colors: ["Blush Pink", "Ivory", "Noir"],
    sizes: ["XS", "S", "M", "L"],
    isNewArrival: false,
    isTrending: false,
    img: WOMEN_SUMMER_PHOTOS[1],
    description:
      "Tailored midi silhouette with sculpted flutter sleeves for summer evenings and garden occasions.",
  },
  {
    id: "men-suede-bomber",
    title: "Vanguard Brown Suede Jacket",
    gender: "Men",
    season: "Winter",
    category: "Outerwear",
    badge: "WINTER",
    price: 229,
    originalPrice: 295,
    rating: 4.9,
    reviews: 88,
    colors: ["Chestnut Brown", "Espresso"],
    sizes: ["S", "M", "L", "XL"],
    isNewArrival: false,
    isTrending: false,
    img: MEN_WINTER_PHOTOS[9],
    description:
      "Supple brushed suede jacket with ribbed trim and insulated interior pocket lining.",
  },
  {
    id: "women-summer-stripe-dress",
    title: "Coastal Belted Linen Sundress",
    gender: "Women",
    season: "Summer",
    category: "Dresses & Sets",
    badge: "SUMMER",
    price: 89,
    originalPrice: 128,
    rating: 4.7,
    reviews: 108,
    colors: ["Striped Slate", "Sand"],
    sizes: ["XS", "S", "M", "L"],
    isNewArrival: false,
    isTrending: false,
    img: WOMEN_SUMMER_PHOTOS[2],
    description:
      "Lightweight striped linen-cotton dress finished with a braided waist cord and flared hem.",
  },
  {
    id: "acc-cashmere-scarf",
    title: "Espresso Fringed Cashmere Scarf",
    gender: "Accessories",
    season: "Winter",
    category: "Accessories",
    badge: "WINTER TRENDING",
    price: 78,
    originalPrice: 110,
    rating: 4.9,
    reviews: 176,
    colors: ["Espresso", "Camel", "Charcoal"],
    sizes: ["One Size"],
    isNewArrival: true,
    isTrending: true,
    img: ACCESSORY_WINTER_PHOTOS[0],
    description:
      "100% brushed Mongolian cashmere scarf with hand-twisted fringe for cold-weather warmth.",
  },
  {
    id: "acc-leather-tote",
    title: "Novare Calfskin Structured Tote",
    gender: "Accessories",
    season: "Winter",
    category: "Accessories",
    badge: "WINTER TRENDING",
    price: 215,
    originalPrice: 280,
    rating: 5.0,
    reviews: 89,
    colors: ["Dark Espresso", "Black", "Cognac"],
    sizes: ["One Size"],
    isNewArrival: true,
    isTrending: true,
    img: ACCESSORY_WINTER_PHOTOS[1],
    description:
      "Full-grain vegetable-tanned leather tote with brass clasp, suede interior, and 15-inch laptop sleeve.",
  },
  {
    id: "acc-acetate-sunglasses",
    title: "Veyronix Acetate Polarized Frames",
    gender: "Accessories",
    season: "Summer",
    category: "Accessories",
    badge: "SUMMER",
    price: 92,
    originalPrice: 125,
    rating: 4.8,
    reviews: 134,
    colors: ["Obsidian Gold", "Tortoise"],
    sizes: ["One Size"],
    isNewArrival: true,
    isTrending: false,
    img: ACCESSORY_SUMMER_PHOTOS[0],
    description:
      "Hand-finished Italian acetate frames fitted with UV400 polarized lenses and gold-plated hinges.",
  },
];

const EDITIONS = [
  "Milano",
  "Nordic",
  "Soho",
  "Vanguard",
  "Atelier",
  "Riviera",
  "Essential",
  "Heritage",
  "Signature",
  "Solstice",
  "Urban",
  "Monarch",
];

const FABRICS = [
  "Merino",
  "Cashmere-Blend",
  "Organic Cotton",
  "Belgian Linen",
  "Brushed Twill",
  "Technical Shell",
];

const COLOR_SETS = [
  ["Espresso", "Obsidian", "Sand"],
  ["Camel", "Ivory", "Charcoal"],
  ["Slate Blue", "White", "Navy"],
  ["Olive", "Stone", "Black"],
  ["Terracotta", "Cream", "Taupe"],
  ["Glacier Gray", "Midnight", "Burgundy"],
];

const MEN_WINTER_TEMPLATES = [
  { name: "Noir Moto Leather Jacket", cat: "Outerwear", img: MEN_WINTER_PHOTOS[5], base: 235 },
  { name: "Tailored Wool Overcoat", cat: "Outerwear", img: MEN_WINTER_PHOTOS[6], base: 258 },
  { name: "Formal Cashmere Longcoat", cat: "Outerwear", img: MEN_WINTER_PHOTOS[7], base: 279 },
  { name: "Stealth Padded Bomber", cat: "Outerwear", img: MEN_WINTER_PHOTOS[8], base: 185 },
  { name: "Double-Breasted Camel Coat", cat: "Outerwear", img: MEN_WINTER_PHOTOS[0], base: 245 },
  { name: "Insulated Down Puffer", cat: "Outerwear", img: MEN_WINTER_PHOTOS[1], base: 195 },
  { name: "Olive Merino Trench", cat: "Outerwear", img: MEN_WINTER_PHOTOS[2], base: 255 },
  { name: "Heavyweight Fleece Hoodie", cat: "Knitwear & Hoodies", img: MEN_WINTER_PHOTOS[3], base: 96 },
  { name: "Layered Flannel Coat", cat: "Outerwear", img: MEN_WINTER_PHOTOS[4], base: 215 },
  { name: "Suede Utility Jacket", cat: "Outerwear", img: MEN_WINTER_PHOTOS[9], base: 229 },
];

const MEN_SUMMER_TEMPLATES = [
  { name: "Azure Crewneck Knit Tee", cat: "Shirts & Tops", img: MEN_SUMMER_PHOTOS[2], base: 52 },
  { name: "Slate Tailored Blazer", cat: "Outerwear", img: MEN_SUMMER_PHOTOS[3], base: 175 },
  { name: "Indigo Washed Denim Jacket", cat: "Outerwear", img: MEN_SUMMER_PHOTOS[4], base: 138 },
  { name: "Structured Navy Blazer", cat: "Outerwear", img: MEN_SUMMER_PHOTOS[5], base: 194 },
  { name: "Waffle Knit Camp Shirt", cat: "Shirts & Tops", img: MEN_SUMMER_PHOTOS[0], base: 68 },
  { name: "Striped Resort Poplin Shirt", cat: "Shirts & Tops", img: MEN_SUMMER_PHOTOS[1], base: 64 },
];

const WOMEN_WINTER_TEMPLATES = [
  { name: "Ribbed Noir Knit Pullover", cat: "Knitwear & Hoodies", img: WOMEN_WINTER_PHOTOS[5], base: 118 },
  { name: "Camel Belted Wool Wrap Coat", cat: "Outerwear", img: WOMEN_WINTER_PHOTOS[6], base: 252 },
  { name: "Sandstone Turtleneck & Trench", cat: "Outerwear", img: WOMEN_WINTER_PHOTOS[7], base: 238 },
  { name: "Terracotta Wool Trench Set", cat: "Outerwear", img: WOMEN_WINTER_PHOTOS[0], base: 225 },
  { name: "Noir Double-Breasted Coat", cat: "Outerwear", img: WOMEN_WINTER_PHOTOS[2], base: 248 },
  { name: "Charcoal Blazer & Knit", cat: "Knitwear & Hoodies", img: WOMEN_WINTER_PHOTOS[4], base: 178 },
  { name: "Longline Cashmere Overcoat", cat: "Outerwear", img: WOMEN_WINTER_PHOTOS[3], base: 265 },
  { name: "Thermal Street Track Jacket", cat: "Outerwear", img: WOMEN_WINTER_PHOTOS[1], base: 124 },
];

const WOMEN_SUMMER_TEMPLATES = [
  { name: "Editorial Blazer & Silk Dress", cat: "Dresses & Sets", img: WOMEN_SUMMER_PHOTOS[4], base: 162 },
  { name: "Pleated Silk-Touch Ensemble", cat: "Shirts & Tops", img: WOMEN_SUMMER_PHOTOS[3], base: 94 },
  { name: "Tie-Front Linen Blouse", cat: "Shirts & Tops", img: WOMEN_SUMMER_PHOTOS[0], base: 72 },
  { name: "Flutter-Sleeve Midi Dress", cat: "Dresses & Sets", img: WOMEN_SUMMER_PHOTOS[1], base: 148 },
  { name: "Coastal Belted Sundress", cat: "Dresses & Sets", img: WOMEN_SUMMER_PHOTOS[2], base: 89 },
];

const WINTER_ACC_TEMPLATES = [
  { name: "Emerald Knit Cashmere Scarf", img: ACCESSORY_WINTER_PHOTOS[2], base: 72 },
  { name: "Fringed Mongolian Scarf", img: ACCESSORY_WINTER_PHOTOS[0], base: 78 },
  { name: "Calfskin Structured Tote", img: ACCESSORY_WINTER_PHOTOS[1], base: 215 },
];

const SUMMER_ACC_TEMPLATES = [
  { name: "Curated Bag & Sunglasses Set", img: ACCESSORY_SUMMER_PHOTOS[1], base: 165 },
  { name: "Noir Acetate Sunglasses", img: ACCESSORY_SUMMER_PHOTOS[2], base: 94 },
  { name: "Polarized Tortoise Frames", img: ACCESSORY_SUMMER_PHOTOS[0], base: 92 },
  { name: "Carryall Leather Tote", img: ACCESSORY_SUMMER_PHOTOS[3], base: 198 },
];

function generateCatalog() {
  const generated = [...CORE_PRODUCTS];
  let idx = 1;

  const pushBatch = (templates, gender, season, count) => {
    for (let i = 0; i < count; i++) {
      const tpl = templates[i % templates.length];
      const ed = EDITIONS[(i + idx) % EDITIONS.length];
      const fab = FABRICS[(i * 2 + idx) % FABRICS.length];
      const colors = COLOR_SETS[(i + idx) % COLOR_SETS.length];
      const price = tpl.base + ((i * 7) % 35);
      const originalPrice = Math.round(price * 1.32);
      const rating = Number((4.6 + ((i + idx) % 5) * 0.1).toFixed(1));
      const isAcc = gender === "Accessories";
      const sizes = isAcc
        ? ["One Size"]
        : gender === "Men"
        ? ["S", "M", "L", "XL", "XXL"]
        : ["XS", "S", "M", "L", "XL"];

      generated.push({
        id: `vrx-${gender.toLowerCase()}-${season.toLowerCase()}-${idx}`,
        title: `${ed} ${fab} ${tpl.name}`,
        gender,
        season,
        category: isAcc ? "Accessories" : tpl.cat,
        badge: season === "Winter" ? "WINTER EDIT" : "SUMMER EDIT",
        price,
        originalPrice,
        rating: Math.min(5.0, rating),
        reviews: 45 + ((i * 19 + idx * 7) % 210),
        colors,
        sizes,
        isNewArrival: i === 0,
        isTrending: false,
        img: tpl.img,
        description: `${ed} edition ${tpl.name.toLowerCase()} tailored in ${fab.toLowerCase()} for ${season.toLowerCase()} versatility and all-day comfort.`,
      });
      idx++;
    }
  };

  pushBatch(MEN_WINTER_TEMPLATES, "Men", "Winter", 36);
  pushBatch(WOMEN_WINTER_TEMPLATES, "Women", "Winter", 36);
  pushBatch(MEN_SUMMER_TEMPLATES, "Men", "Summer", 36);
  pushBatch(WOMEN_SUMMER_TEMPLATES, "Women", "Summer", 36);
  pushBatch(WINTER_ACC_TEMPLATES, "Accessories", "Winter", 20);
  pushBatch(SUMMER_ACC_TEMPLATES, "Accessories", "Summer", 20);

  return generated;
}

export const VEYRONIX_PRODUCTS = generateCatalog();

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Farabi Hasan",
    role: "Architect · Men's Winter Outerwear",
    text: "The Norven Wool Overcoat and Alpine Puffer feel like luxury tailoring. Dark mode on the store makes browsing effortless too.",
    rating: 5,
  },
  {
    id: 2,
    name: "Nadia Rahman",
    role: "Creative Director · Women's Edit",
    text: "The Belted Trench and Noir Double-Breasted Coat look effortlessly tailored. Delivery was fast and sizing was spot-on.",
    rating: 5,
  },
  {
    id: 3,
    name: "Asif Chowdhury",
    role: "Stylist · Summer Shirts & Sunglasses",
    text: "Grabbed the Waffle Camp Shirt and Polarized Acetate Frames with the 30% discount. Checkout took less than 30 seconds!",
    rating: 5,
  },
  {
    id: 4,
    name: "Raiat Reza",
    role: "Verified Buyer · Men & Women Collection",
    text: "Love having over 200 winter and summer styles across clothes and accessories in one clean, fast storefront.",
    rating: 5,
  },
];
