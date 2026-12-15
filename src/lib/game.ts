export type Operation = "add" | "subtract" | "multiply" | "divide";

export interface Question {
  op: Operation;
  text: string;
  answer: number;
}

export const ROUND_SECONDS = 120;

const randInt = (min: number, max: number, rng: () => number) =>
  Math.floor(rng() * (max - min + 1)) + min;

const OPS: Operation[] = ["add", "subtract", "multiply", "divide"];

/**
 * Zetamac default ranges:
 *  - addition: (2-100) + (2-100)
 *  - subtraction: the addition problems in reverse
 *  - multiplication: (2-12) x (2-100)
 *  - division: the multiplication problems in reverse
 */
export function makeQuestion(rng: () => number = Math.random, op?: Operation): Question {
  const chosen = op ?? OPS[randInt(0, OPS.length - 1, rng)] ?? "add";
  if (chosen === "add" || chosen === "subtract") {
    const a = randInt(2, 100, rng);
    const b = randInt(2, 100, rng);
    return chosen === "add"
      ? { op: chosen, text: `${a} + ${b}`, answer: a + b }
      : { op: chosen, text: `${a + b} - ${a}`, answer: b };
  }
  const a = randInt(2, 12, rng);
  const b = randInt(2, 100, rng);
  return chosen === "multiply"
    ? { op: chosen, text: `${a} × ${b}`, answer: a * b }
    : { op: chosen, text: `${a * b} ÷ ${a}`, answer: b };
}

export interface StoreItem {
  emoji: string;
  name: string;
  price: number;
}

export interface Department {
  name: string;
  wall: string;
  trim: string;
  items: StoreItem[];
}

const it = (emoji: string, name: string, price: number): StoreItem => ({ emoji, name, price });

export const ITEMS_PER_DEPARTMENT = 5;

export const DEPARTMENTS: Department[] = [
  {
    name: "Food Hall",
    wall: "oklch(0.86 0.06 85)",
    trim: "oklch(0.55 0.1 60)",
    items: [
      it("🍎", "Apple", 1),
      it("🥐", "Croissant", 3),
      it("🧀", "Cheddar wedge", 8),
      it("🍫", "Box of chocolates", 15),
      it("🍵", "Tin of fine tea", 22),
    ],
  },
  {
    name: "Stationery",
    wall: "oklch(0.84 0.06 230)",
    trim: "oklch(0.45 0.1 250)",
    items: [
      it("✏️", "Pencil", 2),
      it("📒", "Notebook", 12),
      it("🖌️", "Sable paintbrush", 20),
      it("📚", "Clothbound book set", 45),
      it("🖋️", "Fountain pen", 90),
    ],
  },
  {
    name: "Toys",
    wall: "oklch(0.85 0.1 20)",
    trim: "oklch(0.5 0.17 25)",
    items: [
      it("🪀", "Yo-yo", 6),
      it("🧩", "Jigsaw puzzle", 18),
      it("🪁", "Kite", 30),
      it("🧸", "Teddy bear", 65),
      it("🚂", "Model steam train", 140),
    ],
  },
  {
    name: "Home",
    wall: "oklch(0.84 0.07 150)",
    trim: "oklch(0.42 0.09 155)",
    items: [
      it("🕯️", "Scented candle", 28),
      it("☕", "Bone china cup", 40),
      it("🧺", "Wicker hamper", 85),
      it("🪴", "Potted palm", 120),
      it("🏺", "Porcelain vase", 260),
    ],
  },
  {
    name: "Beauty",
    wall: "oklch(0.87 0.07 350)",
    trim: "oklch(0.5 0.15 355)",
    items: [
      it("🧼", "Rose soap", 18),
      it("💅", "Nail lacquer", 32),
      it("💄", "Lipstick", 48),
      it("🪞", "Gilded hand mirror", 190),
      it("🧴", "Eau de parfum", 320),
    ],
  },
  {
    name: "Accessories",
    wall: "oklch(0.82 0.06 290)",
    trim: "oklch(0.42 0.12 290)",
    items: [
      it("🧦", "Cashmere socks", 45),
      it("🧤", "Leather gloves", 120),
      it("🧣", "Silk scarf", 280),
      it("🎩", "Top hat", 390),
      it("🕶️", "Designer sunglasses", 450),
    ],
  },
  {
    name: "Fashion",
    wall: "oklch(0.83 0.05 200)",
    trim: "oklch(0.4 0.08 215)",
    items: [
      it("👕", "Cotton tee", 80),
      it("👖", "Tailored trousers", 240),
      it("👔", "Silk shirt and tie", 420),
      it("👗", "Evening dress", 1200),
      it("🧥", "Wool overcoat", 1800),
    ],
  },
  {
    name: "Shoes & Bags",
    wall: "oklch(0.8 0.07 55)",
    trim: "oklch(0.4 0.09 50)",
    items: [
      it("👟", "Trainers", 180),
      it("👞", "Oxford brogues", 520),
      it("👠", "Red-soled heels", 750),
      it("👢", "Riding boots", 1100),
      it("👜", "Leather handbag", 3200),
    ],
  },
  {
    name: "Technology",
    wall: "oklch(0.78 0.03 250)",
    trim: "oklch(0.35 0.05 255)",
    items: [
      it("🎧", "Headphones", 350),
      it("📷", "Camera", 1400),
      it("📱", "Smartphone", 1600),
      it("💻", "Laptop", 2900),
      it("📺", "Cinema screen", 5500),
    ],
  },
  {
    name: "Music & Art",
    wall: "oklch(0.76 0.08 320)",
    trim: "oklch(0.36 0.12 320)",
    items: [
      it("🎷", "Saxophone", 2400),
      it("🎸", "Vintage guitar", 6000),
      it("🎻", "Concert violin", 18000),
      it("🖼️", "Old master painting", 45000),
      it("🎹", "Grand piano", 90000),
    ],
  },
  {
    name: "Fine Jewellery",
    wall: "oklch(0.3 0.06 265)",
    trim: "oklch(0.8 0.13 85)",
    items: [
      it("⌚", "Gold watch", 28000),
      it("📿", "Pearl necklace", 40000),
      it("💍", "Diamond ring", 75000),
      it("💎", "Flawless diamond", 250000),
      it("👑", "Jewelled crown", 900000),
    ],
  },
  {
    name: "The Penthouse",
    wall: "oklch(0.22 0.04 160)",
    trim: "oklch(0.85 0.14 90)",
    items: [
      it("🍾", "Rare vintage champagne", 30000),
      it("🏎️", "Sports car", 320000),
      it("🛥️", "Super yacht", 4000000),
      it("🚁", "Helicopter", 6500000),
      it("🚀", "Private rocket", 60000000),
    ],
  },
];

const ENTRANCE: Department = {
  name: "Entrance",
  wall: "oklch(0.8 0.03 90)",
  trim: "oklch(0.4 0.05 150)",
  items: [],
};

const VAULT: Department = {
  name: "The Vault",
  wall: "oklch(0.18 0.02 280)",
  trim: "oklch(0.88 0.15 95)",
  items: [],
};

export const CATALOGUE_SIZE = DEPARTMENTS.length * ITEMS_PER_DEPARTMENT;

/** Floor 0 is the entrance; every floor above holds exactly one item. */
export function departmentForFloor(floor: number): Department {
  if (floor <= 0) return ENTRANCE;
  return DEPARTMENTS[Math.floor((floor - 1) / ITEMS_PER_DEPARTMENT)] ?? VAULT;
}

export function itemForFloor(floor: number): StoreItem | null {
  if (floor <= 0) return null;
  const dept = DEPARTMENTS[Math.floor((floor - 1) / ITEMS_PER_DEPARTMENT)];
  const item = dept?.items[(floor - 1) % ITEMS_PER_DEPARTMENT];
  if (item) return item;
  const extra = floor - CATALOGUE_SIZE;
  return { emoji: "💎", name: `Vault diamond No. ${extra}`, price: 100000000 * extra };
}

export function formatPrice(pounds: number): string {
  return `£${pounds.toLocaleString("en-GB")}`;
}
