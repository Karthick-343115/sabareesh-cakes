export type Category = {
  id: string;
  name: string;
  description: string;
  image: string;
};

export type Addon = { name: string; price: number };
export type SizeOption = { name: string; price: number | string };

export type Product = {
  id: string;
  name: string;
  category: string;
  basePrice: number;
  image: string;
  description: string;
  tags?: string[];
  sizes?: SizeOption[];
  flavours?: string[];
  addons?: Addon[];
  customizable?: boolean;
};

export const categories: Category[] = [
  {
    id: "birthday",
    name: "Birthday Cakes",
    description: "Make every birthday unforgettable",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=2400&q=90",
  },
  {
    id: "anniversary",
    name: "Anniversary Cakes",
    description: "Celebrate love, sweetly",
    image:
      "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=2400&q=90",
  },
  {
    id: "wedding",
    name: "Wedding Cakes",
    description: "Tiered elegance for your big day",
    image:
      "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=2400&q=90",
  },
  {
    id: "custom",
    name: "Custom Cakes",
    description: "Designed exactly your way",
    image:
      "https://images.unsplash.com/photo-1557925923-cd4648e211a0?auto=format&fit=crop&w=2400&q=90",
  },
  {
    id: "pastries",
    name: "Pastries & Snacks",
    description: "Little treats, big smiles",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=2400&q=90",
  },
  {
    id: "others",
    name: "Others",
    description: "Breads, Sandwiches, Pizza, Fries & Burgers",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=2400&q=90",
  },
];

const defaultSizes: SizeOption[] = [
  { name: "Half Kg", price: 0 },
  { name: "1 Kg", price: 400 },
  { name: "2 Kg", price: 1000 },
  { name: "others", price: "Contact us for custom sizes" },
];

const defaultFlavours = ["Chocolate", "Vanilla", "Strawberry", "Butterscotch"];

const defaultAddons: Addon[] = [
  { name: "Extra cheese", price: 80 },
  { name: "Chocolate topping", price: 100 },
  { name: "Cream layer", price: 120 },
  { name: "Fruit toppings", price: 150 },
];

export const products: Product[] = [
  // Birthday
  {
    id: "b1",
    name: "Pink Rosette Birthday Cake",
    category: "birthday",
    basePrice: 699,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=2400&q=90",
    description: "Buttery sponge wrapped in pink rosettes.",
    tags: ["Bestseller", "Egg"],
    sizes: defaultSizes,
    flavours: defaultFlavours,
    addons: defaultAddons,
    customizable: true,
  },
  {
    id: "b2",
    name: "Chocolate Drip Birthday Cake",
    category: "birthday",
    basePrice: 749,
    image:
      "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=2400&q=90",
    description: "Rich chocolate ganache with drip finish.",
    tags: ["Egg"],
    sizes: defaultSizes,
    flavours: defaultFlavours,
    addons: defaultAddons,
    customizable: true,
  },
  {
    id: "b3",
    name: "Unicorn Fantasy Cake",
    category: "birthday",
    basePrice: 999,
    image:
      "https://images.unsplash.com/photo-1599785209707-a456fc1337f8?auto=format&fit=crop&w=2400&q=90",
    description: "Pastel magic for little dreamers.",
    tags: ["Eggless"],
    sizes: defaultSizes,
    flavours: defaultFlavours,
    addons: defaultAddons,
    customizable: true,
  },
  {
    id: "b4",
    name: "Confetti Vanilla Cake",
    category: "birthday",
    basePrice: 649,
    image:
      "https://images.unsplash.com/photo-1464195244916-405fa0a82545?auto=format&fit=crop&w=2400&q=90",
    description: "Light vanilla sponge with rainbow sprinkles.",
    tags: ["Eggless"],
    sizes: defaultSizes,
    flavours: defaultFlavours,
    addons: defaultAddons,
    customizable: true,
  },
  // Anniversary
  {
    id: "a1",
    name: "Heart Red Velvet Cake",
    category: "anniversary",
    basePrice: 899,
    image:
      "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=2400&q=90",
    description: "Heart-shaped red velvet with cream cheese.",
    tags: ["Bestseller", "Egg"],
    sizes: defaultSizes,
    flavours: defaultFlavours,
    addons: defaultAddons,
    customizable: true,
  },
  {
    id: "a2",
    name: "Rose Gold Anniversary Cake",
    category: "anniversary",
    basePrice: 1199,
    image:
      "https://images.unsplash.com/photo-1562777717-dc6984f65a63?auto=format&fit=crop&w=2400&q=90",
    description: "Elegant rose gold accents and edible pearls.",
    tags: ["Eggless"],
    sizes: defaultSizes,
    flavours: defaultFlavours,
    addons: defaultAddons,
    customizable: true,
  },
  {
    id: "a3",
    name: "Two-Tier Floral Cake",
    category: "anniversary",
    basePrice: 1599,
    image:
      "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=2400&q=90",
    description: "Two tiers crowned with sugar flowers.",
    tags: ["Egg"],
    sizes: defaultSizes,
    flavours: defaultFlavours,
    addons: defaultAddons,
    customizable: true,
  },
  // Wedding
  {
    id: "w1",
    name: "Classic Three-Tier Wedding Cake",
    category: "wedding",
    basePrice: 4999,
    image:
      "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=2400&q=90",
    description: "Timeless ivory tiers with delicate piping.",
    tags: ["Bestseller"],
    sizes: [
      { name: "2 Kg", price: 0 },
      { name: "4 Kg", price: 2500 },
      { name: "6 Kg", price: 5000 },
    ],
    flavours: defaultFlavours,
    addons: defaultAddons,
    customizable: true,
  },
  {
    id: "w2",
    name: "Floral Garden Wedding Cake",
    category: "wedding",
    basePrice: 5499,
    image:
      "https://images.unsplash.com/photo-1623428454614-abaf00244e52?auto=format&fit=crop&w=2400&q=90",
    description: "Fresh florals cascading down soft cream tiers.",
    sizes: [
      { name: "2 Kg", price: 0 },
      { name: "4 Kg", price: 2800 },
      { name: "6 Kg", price: 5500 },
    ],
    flavours: defaultFlavours,
    addons: defaultAddons,
    customizable: true,
  },
  // Custom
  {
    id: "c1",
    name: "Photo Print Cake",
    category: "custom",
    basePrice: 899,
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=2400&q=90",
    description: "Edible photo print on a buttercream canvas.",
    tags: ["Egg"],
    sizes: defaultSizes,
    flavours: defaultFlavours,
    addons: defaultAddons,
    customizable: true,
  },
  {
    id: "c2",
    name: "Theme Designer Cake",
    category: "custom",
    basePrice: 1299,
    image:
      "https://images.unsplash.com/photo-1557925923-cd4648e211a0?auto=format&fit=crop&w=2400&q=90",
    description: "Tell us your theme, we craft the magic.",
    tags: ["Eggless"],
    sizes: defaultSizes,
    flavours: defaultFlavours,
    addons: defaultAddons,
    customizable: true,
  },
  // Pastries
  {
    id: "p1",
    name: "Pink Macarons (Box of 6)",
    category: "pastries",
    basePrice: 349,
    image:
      "https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=2400&q=90",
    description: "Crisp shells, silky ganache filling.",
    tags: ["Bestseller", "Egg"],
    customizable: false,
  },
  {
    id: "p2",
    name: "Strawberry Cream Pastry",
    category: "pastries",
    basePrice: 89,
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=2400&q=90",
    description: "Fresh strawberries on whipped cream.",
    tags: ["Egg"],
    customizable: false,
  },
  {
    id: "p3",
    name: "Chocolate Truffle Slice",
    category: "pastries",
    basePrice: 99,
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=2400&q=90",
    description: "Decadent chocolate, smooth ganache.",
    tags: ["Eggless"],
    customizable: false,
  },
  {
    id: "p4",
    name: "Cinnamon Bun",
    category: "pastries",
    basePrice: 79,
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=2400&q=90",
    description: "Warm spice, soft swirls, sweet glaze.",
    customizable: false,
  },

  // Others Category
  {
    id: "o1",
    name: "Sweet Bread",
    category: "others",
    basePrice: 40,
    image:
      "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=2400&q=90",
    description: "Fresh baked sweet bread.",
    customizable: false,
  },
  {
    id: "o2",
    name: "Milk Bread",
    category: "others",
    basePrice: 45,
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=2400&q=90",
    description: "Soft milk bread.",
    customizable: false,
  },
  {
    id: "o3",
    name: "Wheat Bread",
    category: "others",
    basePrice: 55,
    image:
      "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=2400&q=90",
    description: "Healthy wheat bread.",
    customizable: false,
  },
  {
    id: "o4",
    name: "Nutella Sandwich",
    category: "others",
    basePrice: 57,
    image:
      "https://images.unsplash.com/photo-1528736235302-52922df5c122?auto=format&fit=crop&w=2400&q=90",
    description: "Nutella filled sandwich.",
    customizable: false,
  },
  {
    id: "o5",
    name: "White Truffle Oreo Sandwich",
    category: "others",
    basePrice: 48,
    image:
      "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=2400&q=90",
    description: "White truffle oreo sandwich.",
    customizable: false,
  },
  {
    id: "o6",
    name: "Korean Chicken Panini",
    category: "others",
    basePrice: 162,
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=2400&q=90",
    description: "Korean style chicken panini.",
    customizable: false,
  },
  {
    id: "o7",
    name: "Veg Pizza",
    category: "others",
    basePrice: 170,
    image:
      "https://images.unsplash.com/photo-1511689660979-10d2b1aada49?auto=format&fit=crop&w=2400&q=90",
    description: "Fresh veg pizza.",
    sizes: [
      { name: "7 Inch", price: 0 },
      { name: "10 Inch", price: 60 },
    ],
    customizable: false,
  },
  {
    id: "o8",
    name: "Non Veg Pizza",
    category: "others",
    basePrice: 275,
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=2400&q=90",
    description: "Chicken loaded pizza.",
    sizes: [
      { name: "7 Inch", price: 0 },
      { name: "10 Inch", price: 90 },
    ],
    customizable: false,
  },
  {
    id: "o9",
    name: "French Fries Salt & Pepper",
    category: "others",
    basePrice: 100,
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=2400&q=90",
    description: "Salt & pepper fries.",
    customizable: false,
  },
  {
    id: "o10",
    name: "French Peri Peri Fries",
    category: "others",
    basePrice: 80,
    image:
      "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=2400&q=90",
    description: "Peri peri fries.",
    customizable: false,
  },
  {
    id: "o11",
    name: "Veg Burger",
    category: "others",
    basePrice: 110,
    image:
      "https://images.unsplash.com/photo-1525059696034-4967a8e1dca2?auto=format&fit=crop&w=2400&q=90",
    description: "Veg burger.",
    customizable: false,
  },
  {
    id: "o12",
    name: "Paneer Burger",
    category: "others",
    basePrice: 125,
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=2400&q=90",
    description: "Paneer burger.",
    customizable: false,
  },
  {
    id: "o13",
    name: "Chicken Burger",
    category: "others",
    basePrice: 135,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=2400&q=90",
    description: "Chicken burger.",
    customizable: false,
  },
];

export const WHATSAPP_NUMBER = "917200036203"; // placeholder
