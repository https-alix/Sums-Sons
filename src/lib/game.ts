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
  /** Degrees to shift the emoji's colours, so one emoji can stand for several items. */
  hue?: number;
}

export interface Department {
  name: string;
  wall: string;
  trim: string;
  /** Everything the department might stock; each round displays a random selection. */
  items: StoreItem[];
}

const it = (emoji: string, name: string, price: number, hue?: number): StoreItem =>
  hue === undefined ? { emoji, name, price } : { emoji, name, price, hue };

export const FLOORS_PER_DEPARTMENT = 10;

/** Bottom of the store first: the order never changes, only the items on display. */
export const DEPARTMENTS: Department[] = [
  {
    name: "Gift Shop",
    wall: "oklch(0.91 0.045 155)",
    trim: "oklch(0.55 0.09 160)",
    items: [
      it("🧸", "Signature teddy bear", 35),
      it("🐻", "Doorman bear", 42),
      it("🛍️", "Green tote bag", 25),
      it("☂️", "Crested umbrella", 48),
      it("🔑", "Doorman keyring", 9),
      it("💌", "Postcard set", 5),
      it("📓", "Gold-edged notebook", 18),
      it("✏️", "Monogram pencils", 8),
      it("🔮", "Snow globe", 22),
      it("🍪", "Shortbread tin", 14),
      it("☕", "Crest mug", 16),
      it("🎁", "Ribboned gift box", 12),
      it("🕯️", "Store candle", 30),
      it("🃏", "Gilt playing cards", 10),
      it("🧦", "Monogram socks", 15),
    ],
  },
  {
    name: "Food Hall",
    wall: "oklch(0.94 0.05 88)",
    trim: "oklch(0.62 0.1 65)",
    items: [
      it("🍫", "Champagne truffles", 28),
      it("🍵", "Tin of Earl Grey", 22),
      it("🍯", "Heather honey", 16),
      it("🧀", "Whole Stilton", 45),
      it("🥐", "Butter croissants", 8),
      it("🍓", "Strawberries and cream", 12),
      it("🍰", "Victoria sponge", 35),
      it("🥧", "Game pie", 18),
      it("🍷", "Bottle of claret", 65),
      it("🍾", "Vintage champagne", 180),
      it("🧺", "Picnic hamper", 250),
      it("🦞", "Scottish lobster", 90),
      it("🥃", "Single malt whisky", 140),
      it("🫖", "Afternoon tea for two", 75),
      it("🧁", "Rosewater cupcakes", 15),
      it("🐟", "Side of smoked salmon", 55),
    ],
  },
  {
    name: "Beauty & Perfume",
    wall: "oklch(0.93 0.04 10)",
    trim: "oklch(0.65 0.11 10)",
    items: [
      it("💄", "Signature red lipstick", 38),
      it("💅", "Nail lacquer", 26),
      it("🧴", "Silk body lotion", 48),
      it("🧼", "Rose soap", 20),
      it("🪞", "Gilded hand mirror", 120),
      it("🌹", "Rose eau de parfum", 165),
      it("🕯️", "Fig leaf candle", 68),
      it("🖌️", "Make-up brush set", 95),
      it("🛁", "Lavender bath oil", 60),
      it("🌸", "Cherry blossom perfume", 140),
      it("💐", "Bouquet cologne", 210),
      it("✨", "Pearl highlighter", 44),
      it("🧪", "Midnight serum", 280),
      it("🍋", "Citrus cologne", 110),
      it("💎", "Diamond face cream", 450),
    ],
  },
  {
    name: "Shoes",
    wall: "oklch(0.92 0.035 300)",
    trim: "oklch(0.58 0.1 300)",
    items: [
      it("👟", "White leather trainers", 280),
      it("👟", "Runway trainers", 680, 140),
      it("👞", "Suede loafers", 520),
      it("👞", "Oxford brogues", 640, 330),
      it("👠", "Red-soled heels", 750),
      it("👠", "Gold stilettos", 890, 50),
      it("👠", "Crystal heels", 1500, 200),
      it("👢", "Riding boots", 1100),
      it("👢", "Chelsea boots", 780, 180),
      it("🥿", "Ballet flats", 420),
      it("🥿", "Velvet slippers", 390, 120),
      it("🩰", "Satin ballet slippers", 350),
      it("👡", "Strappy sandals", 610),
      it("🥾", "Alpine walking boots", 460),
      it("🩴", "Poolside slides", 240),
    ],
  },
  {
    name: "Ready-to-Wear",
    wall: "oklch(0.92 0.035 235)",
    trim: "oklch(0.55 0.09 245)",
    items: [
      it("👗", "Evening dress", 2400),
      it("👗", "Cocktail dress", 1800, 120),
      it("👚", "Silk blouse", 480),
      it("👔", "Shirt and tie", 390),
      it("👖", "Tailored trousers", 560),
      it("🧥", "Camel coat", 2900),
      it("🧥", "Trench coat", 2100, 60),
      it("🥼", "Linen jacket", 1200),
      it("👘", "Silk robe", 1500),
      it("🧣", "Cashmere scarf", 320),
      it("🧤", "Leather gloves", 300),
      it("👕", "Logo tee", 340),
      it("🥻", "Embroidered gown", 4200),
      it("🎩", "Top hat", 450),
      it("👒", "Sun hat", 380),
      it("🧶", "Cashmere jumper", 720),
    ],
  },
  {
    name: "Bags",
    wall: "oklch(0.93 0.045 55)",
    trim: "oklch(0.62 0.11 45)",
    items: [
      it("👜", "Leather handbag", 2800),
      it("👜", "Quilted flap bag", 7500, 200),
      it("👜", "Top-handle bag", 5200, 90),
      it("👜", "Crocodile bag", 24000, 300),
      it("👛", "Coin purse", 900),
      it("👛", "Leather wallet", 1100, 150),
      it("👝", "Evening clutch", 1900),
      it("👝", "Satin pouch", 1400, 220),
      it("🎒", "Leather backpack", 2300),
      it("🎒", "Bucket bag", 1700, 100),
      it("💼", "Briefcase", 3400),
      it("💼", "Weekend holdall", 4100, 160),
      it("🧳", "Monogram suitcase", 6800),
      it("🧳", "Steamer trunk", 30000, 250),
    ],
  },
  {
    name: "Watches",
    wall: "oklch(0.93 0.025 200)",
    trim: "oklch(0.5 0.06 215)",
    items: [
      it("⌚", "Steel sports watch", 6500),
      it("⌚", "Gold dress watch", 18000, 60),
      it("⌚", "Diver's watch", 9000, 200),
      it("⌚", "Skeleton watch", 45000, 120),
      it("⌚", "Diamond-set watch", 95000, 280),
      it("⏱️", "Racing chronograph", 14000),
      it("⏱️", "Gold pocket watch", 12000, 40),
      it("🕰️", "Carriage clock", 8000),
      it("⏰", "Travel alarm clock", 3000),
      it("🌓", "Moonphase watch", 32000),
      it("🌍", "World timer", 38000),
      it("🔔", "Minute repeater", 400000),
      it("⏳", "Platinum tourbillon", 180000),
      it("📅", "Perpetual calendar", 120000),
    ],
  },
  {
    name: "Fine Jewellery",
    wall: "oklch(0.95 0.04 95)",
    trim: "oklch(0.7 0.12 85)",
    items: [
      it("💍", "Diamond solitaire", 45000),
      it("💍", "Emerald ring", 80000, 120),
      it("📿", "Pearl necklace", 60000),
      it("💎", "Flawless diamond", 900000),
      it("💎", "Pink diamond", 2500000, 120),
      it("💎", "Pigeon-blood ruby", 400000, 160),
      it("👑", "Diamond tiara", 1200000),
      it("👑", "Jewelled crown", 5000000, 300),
      it("⭐", "Star sapphire brooch", 150000),
      it("🦋", "Butterfly brooch", 35000),
      it("🌸", "Blossom earrings", 28000),
      it("🐆", "Panther bracelet", 220000),
      it("🐍", "Serpent necklace", 310000),
      it("🍀", "Clover pendant", 15000),
      it("❤️", "Ruby heart pendant", 95000),
    ],
  },
];

const ENTRANCE: Department = {
  name: "Entrance",
  wall: "oklch(0.95 0.02 90)",
  trim: "oklch(0.5 0.07 160)",
  items: [],
};

const VAULT: Department = {
  name: "The Vault",
  wall: "oklch(0.92 0.07 95)",
  trim: "oklch(0.62 0.12 80)",
  items: [],
};

export const CATALOGUE_SIZE = DEPARTMENTS.length * FLOORS_PER_DEPARTMENT;

function shuffle<T>(items: readonly T[], rng: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = randInt(0, i, rng);
    const a = out[i] as T;
    out[i] = out[j] as T;
    out[j] = a;
  }
  return out;
}

/** One round's display: a fresh random pick, in random order, for each department. */
export function makeStock(rng: () => number = Math.random): StoreItem[] {
  return DEPARTMENTS.flatMap((d) => shuffle(d.items, rng).slice(0, FLOORS_PER_DEPARTMENT));
}

/** Floor 0 is the entrance; every floor above holds exactly one item. */
export function departmentForFloor(floor: number): Department {
  if (floor <= 0) return ENTRANCE;
  return DEPARTMENTS[Math.floor((floor - 1) / FLOORS_PER_DEPARTMENT)] ?? VAULT;
}

export function itemForFloor(stock: readonly StoreItem[], floor: number): StoreItem | null {
  if (floor <= 0) return null;
  const item = stock[floor - 1];
  if (item) return item;
  const extra = Math.max(1, floor - CATALOGUE_SIZE);
  return { emoji: "💎", name: `Vault diamond No. ${extra}`, price: 10000000 * extra };
}

export function haulFor(stock: readonly StoreItem[], floor: number): number {
  let sum = 0;
  for (let n = 1; n <= floor; n++) sum += itemForFloor(stock, n)?.price ?? 0;
  return sum;
}

export function formatPrice(pounds: number): string {
  return `£${pounds.toLocaleString("en-GB")}`;
}

/** One correct answer: the sum, how long it took, and what it earned. */
export interface Answer {
  text: string;
  ms: number;
  item: string;
}

export interface RoundResult {
  playedAt: number;
  floor: number;
  haul: number;
  answers: Answer[];
}

export const HISTORY_LIMIT = 30;

/** Seconds and milliseconds, e.g. 1.234s. */
export function formatMs(ms: number): string {
  return `${(ms / 1000).toFixed(3)}s`;
}

export function averageMs(answers: readonly Answer[]): number {
  if (answers.length === 0) return 0;
  return Math.round(answers.reduce((s, a) => s + a.ms, 0) / answers.length);
}

/** Newest visit first, keeping only the most recent ones. */
export function addToHistory(history: readonly RoundResult[], result: RoundResult): RoundResult[] {
  return [result, ...history].slice(0, HISTORY_LIMIT);
}

export function parseHistory(raw: string | null): RoundResult[] {
  if (!raw) return [];
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.filter(
      (r): r is RoundResult =>
        typeof r === "object" &&
        r !== null &&
        typeof (r as RoundResult).playedAt === "number" &&
        typeof (r as RoundResult).floor === "number" &&
        typeof (r as RoundResult).haul === "number" &&
        Array.isArray((r as RoundResult).answers),
    );
  } catch {
    return [];
  }
}
