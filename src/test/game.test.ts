import { describe, expect, it } from "vitest";
import { DEPARTMENTS, itemForFloor, makeQuestion, type Operation } from "@/lib/game";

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

describe("store items", () => {
  it("each department is pricier than the one below, and items rise within it", () => {
    const totals = DEPARTMENTS.map((d) => d.items.reduce((s, i) => s + i.price, 0));
    totals.forEach((t, i) => {
      if (i > 0) expect(t).toBeGreaterThan(totals[i - 1] ?? 0);
    });
    for (const d of DEPARTMENTS) {
      d.items.forEach((item, i) => {
        if (i > 0) expect(item.price).toBeGreaterThan(d.items[i - 1]?.price ?? 0);
      });
    }
  });

  it("every floor above the entrance has an item, even past the top department", () => {
    expect(itemForFloor(0)).toBeNull();
    expect(itemForFloor(1)?.name).toBe("Apple");
    expect(itemForFloor(500)).not.toBeNull();
  });
});
