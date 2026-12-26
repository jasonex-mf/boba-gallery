import type { ShopSlug } from "@/lib/shops";

export type DrinkCategory =
  | "Milk Tea"
  | "Latte"
  | "Fruit Tea"
  | "Pure Tea"
  | "Matcha"
  | "Specialty";

/** Discontinued drinks stay in the data but are hidden from visitors. */
export type DrinkStatus = "current" | "seasonal" | "discontinued";

export interface BobaDrink {
  id: string;
  name: string;
  categories: DrinkCategory[];
  description: string;
  /** URL of a photo of the drink. */
  imageUrl: string;
  /** What's actually in the cup. */
  ingredients: string[];
  /** Short flavor tags shown as chips on the card. */
  tags: string[];
  /** Whether the shop's US menu currently offers it. */
  status: DrinkStatus;
  /** Shop that sells this drink, from lib/shops.ts. */
  shopSlug: ShopSlug;
  /** Link to the menu page that lists this drink. */
  menuUrl: string;
}

export const DRINKS: BobaDrink[] = [
  {
    id: "molly-premium-jasmine-milk-tea",
    name: "Premium Jasmine Milk Tea",
    categories: ["Milk Tea"],
    description:
      "Freshly picked double-petal jasmine tea, blended with premium milk for a floral, fragrant cup.",
    imageUrl:
      "https://usa.mollytea.com/wp-content/uploads/2025/07/Premium-Jasmine-Milk-Tea.png",
    ingredients: ["Jasmine tea", "Sugar"],
    tags: ["floral", "fragrant"],
    status: "current",
    shopSlug: "molly-tea",
    menuUrl:"https://usa.mollytea.com/product-categories/",
  },
  {
    id: "molly-osmanthus-milk-tea",
    name: "Osmanthus Milk Tea",
    categories: ["Milk Tea"],
    description: "Longjing tea paired with golden osmanthus, finished with milk.",
    imageUrl:
      "https://usa.mollytea.com/wp-content/uploads/2025/07/Osmanthus-Milk-Tea-1.png",
    ingredients: ["Longjing green tea", "Osmanthus flower"],
    tags: ["floral", "honeyed"],
    status: "current",
    shopSlug: "molly-tea",
    menuUrl:"https://usa.mollytea.com/product-categories/",
  },
  {
    id: "molly-white-champaca-milk-tea",
    name: "White Champaca Milk Tea",
    categories: ["Milk Tea"],
    description: "Mengding high mountain tea with a delicate orchid aroma, and milk.",
    imageUrl:
      "https://usa.mollytea.com/wp-content/uploads/2025/07/White-Champaca-Milk-Tea.png",
    ingredients: ["Mengding mountain tea", "White champaca flower"],
    tags: ["floral", "mountain tea"],
    status: "current",
    shopSlug: "molly-tea",
    menuUrl:"https://usa.mollytea.com/product-categories/",
  },
  {
    id: "molly-gardenia-milk-tea",
    name: "Gardenia Milk Tea",
    categories: ["Milk Tea"],
    description:
      "High-altitude Sichuan green tea infused with mountain gardenia, and milk.",
    imageUrl:
      "https://usa.mollytea.com/wp-content/uploads/2025/07/Gardenia-Milk-Tea.png",
    ingredients: ["Sichuan green tea", "Gardenia flower"],
    tags: ["floral", "high-altitude"],
    status: "current",
    shopSlug: "molly-tea",
    menuUrl:"https://usa.mollytea.com/product-categories/",
  },
  {
    id: "molly-snowy-dancong",
    name: "Snowy DanCong",
    categories: ["Milk Tea"],
    description: "Dan Cong oolong tea topped with a layer of snowy whipped cream.",
    imageUrl: "https://usa.mollytea.com/wp-content/uploads/2025/07/Snowy-DanCong.png",
    ingredients: ["Dan Cong oolong tea", "Snowy whipped cream"],
    tags: ["oolong", "whipped cream"],
    status: "current",
    shopSlug: "molly-tea",
    menuUrl:"https://usa.mollytea.com/product-categories/",
  },
  {
    id: "molly-snowy-gardenia",
    name: "Snowy Gardenia",
    categories: ["Milk Tea"],
    description: "Gardenia-infused tea topped with a layer of snowy whipped cream.",
    imageUrl: "https://usa.mollytea.com/wp-content/uploads/2025/07/Snowy-Gardenia.png",
    ingredients: ["Gardenia-infused tea", "Snowy whipped cream"],
    tags: ["floral", "whipped cream"],
    status: "current",
    shopSlug: "molly-tea",
    menuUrl:"https://usa.mollytea.com/product-categories/",
  },
  {
    id: "molly-snowy-jasmine",
    name: "Snowy Jasmine",
    categories: ["Milk Tea"],
    description: "Jasmine tea topped with a layer of snowy whipped cream.",
    imageUrl: "https://usa.mollytea.com/wp-content/uploads/2025/07/Snowy-Jasmine.png",
    ingredients: ["Jasmine tea", "Snowy whipped cream"],
    tags: ["floral", "whipped cream"],
    status: "current",
    shopSlug: "molly-tea",
    menuUrl:"https://usa.mollytea.com/product-categories/",
  },
  {
    id: "molly-snowy-peach-oolong",
    name: "Snowy Peach Oolong",
    categories: ["Milk Tea"],
    description: "Peach oolong tea topped with a layer of snowy whipped cream.",
    imageUrl:
      "https://usa.mollytea.com/wp-content/uploads/2025/07/Snowy-Peach-Oolong-1.png",
    ingredients: ["Peach oolong tea", "Snowy whipped cream"],
    tags: ["peach", "whipped cream"],
    status: "current",
    shopSlug: "molly-tea",
    menuUrl:"https://usa.mollytea.com/product-categories/",
  },
  {
    id: "molly-white-champaca-matcha",
    name: "White Champaca Matcha",
    categories: ["Matcha", "Milk Tea"],
    description: "Matcha blended with white champaca tea, topped with snowy whipped cream.",
    imageUrl:
      "https://usa.mollytea.com/wp-content/uploads/2025/07/White-Champaca-Matcha.webp",
    ingredients: ["Matcha", "White champaca tea", "Snowy whipped cream"],
    tags: ["matcha", "whipped cream"],
    status: "current",
    shopSlug: "molly-tea",
    menuUrl:"https://usa.mollytea.com/product-categories/",
  },
  {
    id: "molly-premium-jasmine-matcha",
    name: "Premium Jasmine Matcha",
    categories: ["Matcha", "Milk Tea"],
    description: "Matcha blended with premium jasmine tea, topped with snowy whipped cream.",
    imageUrl:
      "https://usa.mollytea.com/wp-content/uploads/2025/07/Premium-Jasmine-Matcha.webp",
    ingredients: ["Matcha", "Jasmine tea", "Snowy whipped cream"],
    tags: ["matcha", "whipped cream"],
    status: "current",
    shopSlug: "molly-tea",
    menuUrl:"https://usa.mollytea.com/product-categories/",
  },
  {
    id: "molly-pistachio-jasmine-coconut",
    name: "Pistachio Jasmine Coconut",
    categories: ["Milk Tea"],
    description: "Jasmine tea with pistachio and coconut, topped with snowy whipped cream.",
    imageUrl:
      "https://usa.mollytea.com/wp-content/uploads/2025/07/Pistachio-Jasmine-Coconut.webp",
    ingredients: ["Jasmine tea", "Pistachio", "Coconut", "Snowy whipped cream"],
    tags: ["nutty", "coconut"],
    status: "current",
    shopSlug: "molly-tea",
    menuUrl:"https://usa.mollytea.com/product-categories/",
  },
  {
    id: "molly-pistachio-white-champaca-coconut",
    name: "Pistachio White Champaca Coconut",
    categories: ["Milk Tea"],
    description:
      "White champaca tea with pistachio and coconut, topped with snowy whipped cream.",
    imageUrl:
      "https://usa.mollytea.com/wp-content/uploads/2025/07/Pistachio-White-Champaca-Coconut.webp",
    ingredients: ["White champaca tea", "Pistachio", "Coconut", "Snowy whipped cream"],
    tags: ["nutty", "coconut"],
    status: "current",
    shopSlug: "molly-tea",
    menuUrl:"https://usa.mollytea.com/product-categories/",
  },
  {
    id: "molly-gardenia-iced-tea",
    name: "Gardenia Iced Tea",
    categories: ["Pure Tea"],
    description: "Gardenia-infused tea served over ice, no milk.",
    imageUrl: "https://usa.mollytea.com/wp-content/uploads/2025/07/Gardenia-Iced-Tea.webp",
    ingredients: ["Gardenia-infused tea", "Ice"],
    tags: ["floral", "no dairy"],
    status: "current",
    shopSlug: "molly-tea",
    menuUrl:"https://usa.mollytea.com/product-categories/",
  },
  {
    id: "molly-premium-jasmine-iced-tea",
    name: "Premium Jasmine Iced Tea",
    categories: ["Pure Tea"],
    description: "Premium jasmine tea served over ice, no milk.",
    imageUrl:
      "https://usa.mollytea.com/wp-content/uploads/2025/07/Premium-Jasmine-Iced-Tea.webp",
    ingredients: ["Jasmine tea", "Ice"],
    tags: ["floral", "no dairy"],
    status: "current",
    shopSlug: "molly-tea",
    menuUrl:"https://usa.mollytea.com/product-categories/",
  },
  {
    id: "molly-jasmine-mango-smoothie",
    name: "Jasmine Mango Smoothie",
    categories: ["Fruit Tea"],
    description: "Jasmine tea blended with mango into a smoothie.",
    imageUrl:
      "https://usa.mollytea.com/wp-content/uploads/2025/08/Jasmine-Mango-Smoothie-3.webp",
    ingredients: ["Jasmine tea", "Mango", "Ice"],
    tags: ["fruity", "smoothie"],
    status: "current",
    shopSlug: "molly-tea",
    menuUrl:"https://usa.mollytea.com/product-categories/",
  },
  {
    id: "heytea-king-jasmine-guava",
    name: "King Jasmine Guava",
    categories: ["Fruit Tea", "Milk Tea"],
    description:
      "Our first teamix. Nine-scented spring jasmine tea, crafted with over 5,000 fresh jasmine blossoms for every 500g of tea, with no artificial flavor. Blended with red guava and real milk, topped with our handcrafted in-house guava cloud.",
    imageUrl:
      "https://www-test-cos-cdn.test.heytea.com/images/2026/06/4d2ea5cf-e5e0-487f-a2c2-77bdb1fac8f5.png",
    ingredients: ["Jasmine tea", "Red guava", "Guava cloud"],
    tags: ["jasmine", "guava"],
    status: "current",
    shopSlug: "heytea",
    menuUrl:"https://www.heytea.com/products",
  },
  {
    id: "heytea-golden-oolong-yuzu",
    name: "Golden Oolong Yuzu",
    categories: ["Fruit Tea"],
    description:
      "A refreshing teamix. Golden oolong tea brings delicate orchid notes, balanced by the bright sweetness of yuzu. A touch of dried lemon adds a fragrant finish.",
    imageUrl:
      "https://www-test-cos-cdn.test.heytea.com/images/2026/06/fce25e65-c92e-4d70-be35-80fe731cd3f1.png",
    ingredients: ["Golden oolong tea", "Yuzu", "Dried lemon"],
    tags: ["oolong", "citrus"],
    status: "current",
    shopSlug: "heytea",
    menuUrl:"https://www.heytea.com/products",
  },
  {
    id: "heytea-longjing-cheese-milk-tea",
    name: "Longjing Cheese Milk Tea",
    categories: ["Milk Tea"],
    description:
      "Hand-picked fresh Longjing tea buds blended with roasted buckwheat, paired with salted cheese cream and a light cheese cloud. Nutty, savory, and refreshingly bright.",
    imageUrl:
      "https://www-test-cos-cdn.test.heytea.com/images/2026/07/853b8ed2-0aa8-4251-857e-3f7f6226bfa8.png",
    ingredients: ["Longjing tea", "Roasted buckwheat", "Salted cheese cream", "Cheese cloud"],
    tags: ["nutty", "savory"],
    status: "current",
    shopSlug: "heytea",
    menuUrl:"https://www.heytea.com/products",
  },
  {
    id: "heytea-yingde-cheese-milk-tea",
    name: "Yingde Cheese Milk Tea",
    categories: ["Milk Tea"],
    description:
      "Crafted with whole-leaf Yingde black tea from Guangdong, one of the world's renowned black tea origins. Paired with our handcrafted in-house salted cheese cream and topped with our original cheese cloud.",
    imageUrl:
      "https://www-test-cos-cdn.test.heytea.com/images/2026/06/803c4774-9508-4c70-aac8-d881b2debbbd.png",
    ingredients: ["Yingde black tea", "Salted cheese cream", "Cheese cloud"],
    tags: ["black tea", "cheese cloud"],
    status: "current",
    shopSlug: "heytea",
    menuUrl:"https://www.heytea.com/products",
  },
  {
    id: "heytea-mochi-yingde-black-milk-tea",
    name: "Mochi Yingde Black Milk Tea",
    categories: ["Milk Tea"],
    description:
      "From Yingde, Guangdong — the \"hometown of black tea.\" Brewed with large whole-leaf black tea for floral honeyed notes, layered with hand-made cheese mochi and glutinous rice.",
    imageUrl:
      "https://www-test-cos-cdn.test.heytea.com/images/2026/06/f00abbe6-a0d1-42b1-83e7-7bb72288cd3f.png",
    ingredients: ["Yingde black tea", "Cheese mochi", "Glutinous rice"],
    tags: ["mochi", "black tea"],
    status: "current",
    shopSlug: "heytea",
    menuUrl:"https://www.heytea.com/products",
  },
  {
    id: "heytea-jasmine-milk-tea",
    name: "Jasmine Milk Tea",
    categories: ["Milk Tea"],
    description:
      "A customised jasmine tea base, scented with 3,000 jasmine flowers per 500g, blended with real milk, no artificial creamer. Naturally floral with a light, refreshing taste.",
    imageUrl:
      "https://www-test-cos-cdn.test.heytea.com/images/2026/06/08f654c1-2d26-4a08-a448-bbe8ea755cf8.png",
    ingredients: ["Jasmine tea"],
    tags: ["floral", "light"],
    status: "current",
    shopSlug: "heytea",
    menuUrl:"https://www.heytea.com/products",
  },
  {
    id: "heytea-kale-boost-tea",
    name: "Kale Boost Tea",
    categories: ["Fruit Tea"],
    description:
      "The \"super food\" kale is 100% freshly pressed, with no added concentrate. Enhanced with chia seeds for a light, refreshing experience.",
    imageUrl:
      "https://www-test-cos-cdn.test.heytea.com/images/2026/06/9e06051b-d01b-4e32-83f6-e5d59b40d4d9.png",
    ingredients: ["Kale juice", "Chia seeds"],
    tags: ["healthy", "green"],
    status: "current",
    shopSlug: "heytea",
    menuUrl:"https://www.heytea.com/products",
  },
  {
    id: "heytea-triple-supreme-matcha-latte",
    name: "Triple Supreme Matcha Latte",
    categories: ["Matcha"],
    description:
      "1000 mesh+ matcha is blended into our original cheese cloud to create the matcha cloud, layered over freshly hand-whipped matcha mochi and handcrafted matcha jelly.",
    imageUrl:
      "https://www-test-cos-cdn.test.heytea.com/images/2026/06/953e9288-dbe8-4a47-bc60-2bb266407540.png",
    ingredients: ["Matcha", "Cheese cloud", "Matcha mochi", "Matcha jelly"],
    tags: ["matcha", "mochi"],
    status: "current",
    shopSlug: "heytea",
    menuUrl:"https://www.heytea.com/products",
  },
  {
    id: "heytea-coconut-mango-boom",
    name: "Coconut Mango Boom",
    categories: ["Fruit Tea"],
    description:
      "Freshly cut mango blended with coconut milk, complemented by freshly cooked handcrafted sago and coconut milk jelly.",
    imageUrl:
      "https://www-test-cos-cdn.test.heytea.com/images/2026/06/a65901c6-d676-42a9-aaef-14e781fa5755.png",
    ingredients: ["Mango", "Coconut milk", "Sago", "Coconut milk jelly"],
    tags: ["tropical", "mango"],
    status: "current",
    shopSlug: "heytea",
    menuUrl:"https://www.heytea.com/products",
  },
  {
    id: "heytea-crisp-grape-boom",
    name: "Crisp Grape Boom",
    categories: ["Fruit Tea"],
    description:
      "Fresh grapes, gently crushed to release their juice, are paired with a jasmine tea base.",
    imageUrl:
      "https://www-test-cos-cdn.test.heytea.com/images/2026/06/c9b0935c-d84e-4a57-b6d4-7d331c88887e.png",
    ingredients: ["Fresh grapes", "Jasmine tea"],
    tags: ["grape", "jasmine"],
    status: "current",
    shopSlug: "heytea",
    menuUrl:"https://www.heytea.com/products",
  },
  {
    id: "heytea-supreme-brown-sugar-bobo-milk-tea",
    name: "Supreme Brown Sugar Bobo Milk Tea",
    categories: ["Milk Tea"],
    description:
      "Made from tapioca naturally aged for 270 days, the brown sugar bobo is handcrafted and slow-cooked for 65 minutes daily, then paired with our classic black tea latte.",
    imageUrl:
      "https://www-test-cos-cdn.test.heytea.com/images/2026/06/a516729b-d0e0-43bc-a900-311f697ea5d4.png",
    ingredients: ["Aged tapioca", "Brown sugar", "Black tea latte"],
    tags: ["brown sugar", "bobo"],
    status: "current",
    shopSlug: "heytea",
    menuUrl:"https://www.heytea.com/products",
  },
  {
    id: "chagee-boya-tea-latte-jasmine-green",
    name: "BOYA Tea Latte (Jasmine Green)",
    categories: ["Latte"],
    description:
      "CHAGEE's iconic global bestseller, loved for its delicate floral aroma and smooth, silky finish. The fragrant jasmine tea perfectly blends with milk, creating a refreshing yet indulgent balance of light florals and rich, velvety texture.",
    imageUrl:
      "https://prod-us-web.s3.us-west-1.amazonaws.com/uploads/20251214/46854f77-5e6f-458b-a286-ca2863608e45.jpg",
    ingredients: ["Jasmine green tea"],
    tags: ["jasmine", "bestseller"],
    status: "current",
    shopSlug: "chagee",
    menuUrl:"https://www.chagee.us/product/Tea%20Lattes?autoscroll=lists",
  },
  {
    id: "chagee-peach-oolong-tea-latte",
    name: "Peach Oolong Tea Latte",
    categories: ["Latte"],
    description:
      "A smooth and aromatic fusion of floral oolong and juicy white peach, complemented by a rich, smooth finish. The fruity peach notes brighten the tea's roasted depth, creating a perfectly balanced, refreshing, and slightly indulgent latte.",
    imageUrl:
      "https://prod-us-web.s3.us-west-1.amazonaws.com/uploads/20251204/744ffb65-dba4-4a86-862e-a50607f818bd.jpg",
    ingredients: ["Oolong tea", "White peach"],
    tags: ["peach", "oolong"],
    status: "current",
    shopSlug: "chagee",
    menuUrl:"https://www.chagee.us/product/Tea%20Lattes?autoscroll=lists",
  },
  {
    id: "chagee-amber-oolong-tea-latte",
    name: "Amber Oolong Tea Latte",
    categories: ["Latte"],
    description:
      "Toasty and rich, this latte highlights the deep caramel and nutty flavors of roasted oolong, while adding a light creamy finish. The tea has a subtle earthiness, making it a cozy and satisfying choice for those who love bold, unique, yet smooth flavors.",
    imageUrl:
      "https://prod-us-web.s3.us-west-1.amazonaws.com/uploads/20260317/bc5225b8-fd62-470c-972c-7a32e032e4fb.jpg",
    ingredients: ["Roasted oolong tea"],
    tags: ["roasted", "caramel"],
    status: "current",
    shopSlug: "chagee",
    menuUrl:"https://www.chagee.us/product/Tea%20Lattes?autoscroll=lists",
  },
  {
    id: "chagee-roasted-black-tea-latte",
    name: "Roasted Black Tea Latte",
    categories: ["Latte"],
    description:
      "Smoky and full-bodied, this latte brings out the deep roasted and chocolatey notes of our black tea. The rich and smoky aroma is softened by milk, creating a strong yet silky-smooth and satisfying experience.",
    imageUrl:
      "https://prod-us-web.s3.us-west-1.amazonaws.com/uploads/20260317/5a61cb39-6354-4a35-97ed-c819b97dcaa9.jpg",
    ingredients: ["Roasted black tea"],
    tags: ["smoky", "bold"],
    status: "current",
    shopSlug: "chagee",
    menuUrl:"https://www.chagee.us/product/Tea%20Lattes?autoscroll=lists",
  },
  {
    id: "chagee-ceylon-black-tea-latte",
    name: "Ceylon Black Tea Latte",
    categories: ["Latte"],
    description:
      "Crafted with Ceylon black tea grown in Sri Lanka, this latte highlights the tea's subtle citrus notes, fruity undertones, and a touch of honeyed sweetness.",
    imageUrl:
      "https://prod-us-web.s3.us-west-1.amazonaws.com/uploads/20251204/a5e77741-6f45-48d3-a3d3-c4d195a94d06.jpg",
    ingredients: ["Ceylon black tea"],
    tags: ["citrus", "honeyed"],
    status: "current",
    shopSlug: "chagee",
    menuUrl:"https://www.chagee.us/product/Tea%20Lattes?autoscroll=lists",
  },
  {
    id: "chagee-jasmine-green-pure-tea",
    name: "Jasmine Green Pure Tea",
    categories: ["Pure Tea"],
    description:
      "Fragrant and refreshing, our green tea is delicately infused with jasmine blossoms for a light floral aroma, brewed to ensure a smooth, balanced finish.",
    imageUrl:
      "https://prod-us-web.s3.us-west-1.amazonaws.com/uploads/20251204/d9df46eb-716d-4411-a6a1-f4d7f6c581e9.jpg",
    ingredients: ["Jasmine green tea"],
    tags: ["jasmine", "no dairy"],
    status: "current",
    shopSlug: "chagee",
    menuUrl:"https://www.chagee.us/product/Pure%20Teas?autoscroll=lists",
  },
  {
    id: "chagee-peach-oolong-pure-tea",
    name: "Peach Oolong Pure Tea",
    categories: ["Pure Tea"],
    description:
      "Light amber in color, this tea captures the fresh, natural taste of white peach in perfect harmony with the floral, roasted depth of oolong. The fruity aroma enhances the oolong tea's rich, caramel undertones.",
    imageUrl:
      "https://prod-us-web.s3.us-west-1.amazonaws.com/uploads/20251204/26b8c321-10bb-4cc9-9cbd-6aa93ee25ca7.jpg",
    ingredients: ["Oolong tea", "White peach"],
    tags: ["peach", "no dairy"],
    status: "current",
    shopSlug: "chagee",
    menuUrl:"https://www.chagee.us/product/Pure%20Teas?autoscroll=lists",
  },
  {
    id: "chagee-amber-oolong-pure-tea",
    name: "Amber Oolong Pure Tea",
    categories: ["Pure Tea"],
    description:
      "Made with premium Da Hong Pao Oolong, our Roasted Oolong is grown on steep cliffs where the balance of mist and sunlight naturally develops its rich, earthy aroma, while the roasting process brings out toasty, caramel notes.",
    imageUrl:
      "https://prod-us-web.s3.us-west-1.amazonaws.com/uploads/20251204/5942e006-c537-42c0-9085-fc43798efcd1.jpg",
    ingredients: ["Da Hong Pao oolong tea"],
    tags: ["roasted", "no dairy"],
    status: "current",
    shopSlug: "chagee",
    menuUrl:"https://www.chagee.us/product/Pure%20Teas?autoscroll=lists",
  },
  {
    id: "chagee-roasted-black-pure-tea",
    name: "Roasted Black Pure Tea",
    categories: ["Pure Tea"],
    description:
      "Known as the 'forefather of black tea,' our Roasted Black features tea leaves dried over pinewood fires, creating a bold, smoky aroma and smooth, chocolatey undertones for a rich and energizing experience.",
    imageUrl:
      "https://prod-us-web.s3.us-west-1.amazonaws.com/uploads/20251204/78eedb6e-254f-4d2f-996c-eaf843d6fc31.jpg",
    ingredients: ["Pinewood-smoked black tea"],
    tags: ["smoky", "no dairy"],
    status: "current",
    shopSlug: "chagee",
    menuUrl:"https://www.chagee.us/product/Pure%20Teas?autoscroll=lists",
  },
  {
    id: "chagee-ceylon-black-pure-tea",
    name: "Ceylon Black Pure Tea",
    categories: ["Pure Tea"],
    description:
      "Crafted with Ceylon Black Tea grown in Sri Lanka's lush highlands, this black tea features subtle citrus notes, fruity undertones, and a touch of honey-like sweetness for a smooth yet refreshing experience.",
    imageUrl:
      "https://prod-us-web.s3.us-west-1.amazonaws.com/uploads/20251204/a1bef8f1-8206-4174-8272-80f0cc20dd4c.jpg",
    ingredients: ["Ceylon black tea"],
    tags: ["citrus", "no dairy"],
    status: "current",
    shopSlug: "chagee",
    menuUrl:"https://www.chagee.us/product/Pure%20Teas?autoscroll=lists",
  },
  {
    id: "chagee-matcha-latte",
    name: "Matcha Latte",
    categories: ["Matcha"],
    description:
      "CHAGEE's signature matcha blend comes with your choice of whole or oat milk for a smooth, creamy and perfectly balanced drink experience.",
    imageUrl:
      "https://prod-us-web.s3.us-west-1.amazonaws.com/uploads/20260722/95ae5acc-a028-4c34-a468-47d29c8a21ac.webp",
    ingredients: ["Matcha"],
    tags: ["matcha", "creamy"],
    status: "current",
    shopSlug: "chagee",
    menuUrl:"https://www.chagee.us/product/Matcha?autoscroll=lists",
  },
  {
    id: "chagee-jasmine-green-matcha-latte",
    name: "Jasmine Green Matcha Latte",
    categories: ["Matcha"],
    description:
      "Vibrant matcha and fragrant jasmine green tea blend with milk for a smooth, delicately floral latte. Served with whole or oat milk.",
    imageUrl:
      "https://prod-us-web.s3.us-west-1.amazonaws.com/uploads/20260722/2653b300-9d27-443b-a203-3d1fc8ff3c89.webp",
    ingredients: ["Matcha", "Jasmine green tea"],
    tags: ["matcha", "jasmine"],
    status: "current",
    shopSlug: "chagee",
    menuUrl:"https://www.chagee.us/product/Matcha?autoscroll=lists",
  },
  {
    id: "chagee-peach-oolong-matcha-latte",
    name: "Peach Oolong Matcha Latte",
    categories: ["Matcha"],
    description:
      "Our matcha blend and Peach Oolong Tea comes with your choice of whole or oat milk for a smooth latte with bright peach notes and balanced tea depth.",
    imageUrl:
      "https://prod-us-web.s3.us-west-1.amazonaws.com/uploads/20260722/71b2977c-92bc-4a7a-b58d-a7589adb5642.webp",
    ingredients: ["Matcha", "Peach oolong tea"],
    tags: ["matcha", "peach"],
    status: "current",
    shopSlug: "chagee",
    menuUrl:"https://www.chagee.us/product/Matcha?autoscroll=lists",
  },
  {
    id: "chagee-jasmine-green-citrus-teafresher",
    name: "Jasmine Green Citrus Teafresher",
    categories: ["Fruit Tea"],
    description:
      "Fragrant jasmine green tea blends with fresh lemon and lime for a bright, floral, and refreshing citrus twist.",
    imageUrl:
      "https://prod-us-web.s3.us-west-1.amazonaws.com/uploads/20251204/445c3cca-3ab1-434d-84b1-4ab079e4f8ae.jpg",
    ingredients: ["Jasmine green tea", "Lemon", "Lime"],
    tags: ["citrus", "jasmine"],
    status: "current",
    shopSlug: "chagee",
    menuUrl:"https://www.chagee.us/product/Citrus%20Teafresher?autoscroll=lists",
  },
  {
    id: "chagee-matcha-citrus-teafresher",
    name: "Matcha Citrus Teafresher",
    categories: ["Matcha", "Fruit Tea"],
    description:
      "CHAGEE'S Matcha Citrus Teafresher combines vibrant matcha with fresh lemon and lime for a smooth, bright, and refreshing sip.",
    imageUrl:
      "https://prod-us-web.s3.us-west-1.amazonaws.com/uploads/20260722/bb5fbaa2-3de5-4669-8196-6f2bffae9fe8.webp",
    ingredients: ["Matcha", "Lemon", "Lime"],
    tags: ["citrus", "matcha"],
    status: "current",
    shopSlug: "chagee",
    menuUrl:"https://www.chagee.us/product/Citrus%20Teafresher?autoscroll=lists",
  },
  {
    id: "chagee-peach-oolong-citrus-teafresher",
    name: "Peach Oolong Citrus Teafresher",
    categories: ["Fruit Tea"],
    description:
      "Fruity white peach and floral oolong tea flavors pair with fresh lemon and lime, blending fruity sweetness with a crisp citrus kick.",
    imageUrl:
      "https://prod-us-web.s3.us-west-1.amazonaws.com/uploads/20251204/eb53db75-42f9-40dd-9c74-f6f831bbfeeb.jpg",
    ingredients: ["Oolong tea", "White peach", "Lemon", "Lime"],
    tags: ["citrus", "peach"],
    status: "current",
    shopSlug: "chagee",
    menuUrl:"https://www.chagee.us/product/Citrus%20Teafresher?autoscroll=lists",
  },
  {
    id: "chagee-roasted-black-citrus-teafresher",
    name: "Roasted Black Citrus Teafresher",
    categories: ["Fruit Tea"],
    description:
      "Bold Roasted Black Tea meets freshly squeezed lemon and lime, creating a strong yet refreshing balance of deep tea flavors and bright, refreshing citrus.",
    imageUrl:
      "https://prod-us-web.s3.us-west-1.amazonaws.com/uploads/20251204/232102c4-f821-4ffc-b39f-9b4a52e31c82.jpg",
    ingredients: ["Roasted black tea", "Lemon", "Lime"],
    tags: ["citrus", "bold"],
    status: "current",
    shopSlug: "chagee",
    menuUrl:"https://www.chagee.us/product/Citrus%20Teafresher?autoscroll=lists",
  },
  {
    id: "chagee-daydream",
    name: "CHAGEE Daydream",
    categories: ["Specialty"],
    description:
      "A rich and creamy blend of our Roasted Oolong, caramel, and ice, perfectly balancing the tea's deep, toasty notes with smooth, buttery sweetness. Finished with our house-made whipped cream and a drizzle of caramel for a decadent treat.",
    imageUrl:
      "https://prod-us-web.s3.us-west-1.amazonaws.com/uploads/20251204/d012aa71-e9c0-4a1d-a256-32fd2188d491.jpg",
    ingredients: ["Roasted oolong tea", "Caramel", "Ice", "Whipped cream"],
    tags: ["caramel", "blended"],
    status: "current",
    shopSlug: "chagee",
    menuUrl:"https://www.chagee.us/product/Blended%20Teas?autoscroll=lists",
  },
];

export const CATEGORIES: DrinkCategory[] = [
  "Milk Tea",
  "Latte",
  "Fruit Tea",
  "Pure Tea",
  "Matcha",
  "Specialty",
];

/** The drinks visitors should see: everything except discontinued ones. */
export function getVisibleDrinks(drinks: BobaDrink[]): BobaDrink[] {
  return drinks.filter((drink) => drink.status !== "discontinued");
}
