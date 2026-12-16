import { describe, expect, it } from "vitest";
import {
  DEPARTMENTS,
  FLOORS_PER_DEPARTMENT,
  addToHistory,
  averageMs,
  departmentForFloor,
  formatMs,
  haulFor,
  itemForFloor,
  makeQuestion,
  makeStock,
  parseHistory,
  type Operation,
} from "@/lib/game";

const nums = (text: string) => text.split(/ [^\d] /).map(Number) as [number, number];

function sample(op: Operation) {
  return Array.from({ length: 3000 }, () => makeQuestion(Math.random, op));
}

describe("question ranges match Zetamac defaults", () => {
  it("addition is (2-100) + (2-100)", () => {
    const seen = new Set<number>();
    for (const q of sample("add")) {
      const [a, b] = nums(q.text);
      expect(a).toBeGreaterThanOrEqual(2);
      expect(a).toBeLessThanOrEqual(100);
      expect(b).toBeGreaterThanOrEqual(2);
      expect(b).toBeLessThanOrEqual(100);
      expect(q.answer).toBe(a + b);
      seen.add(a);
    }
    expect(seen.has(2)).toBe(true);
    expect(seen.has(100)).toBe(true);
  });

  it("subtraction is addition in reverse", () => {
    for (const q of sample("subtract")) {
      const [sum, a] = nums(q.text);
      expect(a).toBeGreaterThanOrEqual(2);
      expect(a).toBeLessThanOrEqual(100);
      expect(q.answer).toBe(sum - a);
      expect(q.answer).toBeGreaterThanOrEqual(2);
      expect(q.answer).toBeLessThanOrEqual(100);
    }
  });

  it("multiplication is (2-12) x (2-100)", () => {
    for (const q of sample("multiply")) {
      const [a, b] = nums(q.text);
      expect(a).toBeGreaterThanOrEqual(2);
      expect(a).toBeLessThanOrEqual(12);
      expect(b).toBeGreaterThanOrEqual(2);
      expect(b).toBeLessThanOrEqual(100);
      expect(q.answer).toBe(a * b);
    }
  });

  it("division is multiplication in reverse", () => {
    for (const q of sample("divide")) {
      const [product, a] = nums(q.text);
      expect(a).toBeGreaterThanOrEqual(2);
      expect(a).toBeLessThanOrEqual(12);
      expect(q.answer * a).toBe(product);
      expect(q.answer).toBeGreaterThanOrEqual(2);
      expect(q.answer).toBeLessThanOrEqual(100);
    }
  });
});

const seeded = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

describe("store", () => {
  it("departments run from the gift shop up to fine jewellery, ten floors each", () => {
    expect(DEPARTMENTS.map((d) => d.name)).toEqual([
      "Gift Shop",
      "Food Hall",
      "Beauty & Perfume",
      "Shoes",
      "Ready-to-Wear",
      "Bags",
      "Watches",
      "Fine Jewellery",
    ]);
    expect(FLOORS_PER_DEPARTMENT).toBe(10);
    expect(departmentForFloor(1).name).toBe("Gift Shop");
    expect(departmentForFloor(10).name).toBe("Gift Shop");
    expect(departmentForFloor(11).name).toBe("Food Hall");
    expect(departmentForFloor(80).name).toBe("Fine Jewellery");
  });

  it("each department is pricier on average than the one below", () => {
    const avg = DEPARTMENTS.map((d) => d.items.reduce((s, i) => s + i.price, 0) / d.items.length);
    avg.forEach((a, i) => {
      if (i > 0) expect(a).toBeGreaterThan(avg[i - 1] ?? 0);
    });
  });

  it("a round stocks ten different items per department, taken from that department", () => {
    const stock = makeStock(seeded(7));
    expect(stock).toHaveLength(80);
    DEPARTMENTS.forEach((d, i) => {
      const shelf = stock.slice(i * 10, i * 10 + 10);
      expect(new Set(shelf).size).toBe(10);
      for (const item of shelf) expect(d.items).toContain(item);
      expect(d.items.length).toBeGreaterThan(10);
    });
  });

  it("items and their order change from one round to the next", () => {
    const a = makeStock(seeded(1)).map((i) => i.name);
    const b = makeStock(seeded(2)).map((i) => i.name);
    expect(a).not.toEqual(b);
    expect(new Set(a.slice(0, 10))).not.toEqual(new Set(b.slice(0, 10)));
  });

  it("every floor above the entrance has an item, even past the top department", () => {
    const stock = makeStock(seeded(3));
    expect(itemForFloor(stock, 0)).toBeNull();
    expect(itemForFloor(stock, 1)).toBe(stock[0]);
    expect(itemForFloor(stock, 500)).not.toBeNull();
    expect(haulFor(stock, 2)).toBe((stock[0]?.price ?? 0) + (stock[1]?.price ?? 0));
  });
});

describe("past visits", () => {
  it("shows answer times in seconds and milliseconds", () => {
    expect(formatMs(1234)).toBe("1.234s");
    expect(formatMs(45)).toBe("0.045s");
    expect(
      averageMs([
        { text: "1 + 1", ms: 1000, item: "a" },
        { text: "1 + 1", ms: 2001, item: "b" },
      ]),
    ).toBe(1501);
  });

  it("keeps visits newest first and survives a round trip through storage", () => {
    const visit = (floor: number) => ({ playedAt: floor, floor, haul: 0, answers: [] });
    const history = addToHistory(addToHistory([], visit(3)), visit(9));
    expect(history.map((r) => r.floor)).toEqual([9, 3]);
    expect(parseHistory(JSON.stringify(history))).toEqual(history);
    expect(parseHistory("not json")).toEqual([]);
    expect(parseHistory(null)).toEqual([]);
  });
});
