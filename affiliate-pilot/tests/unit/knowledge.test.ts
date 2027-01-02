import { describe, expect, it } from "vitest";
import { estimateIncome, GENRE_LIST, KNOWLEDGE, SOURCES, viewsNeeded } from "@/lib/knowledge";

describe("knowledge", () => {
  it("収入の推定と必要な表示回数を計算する", () => {
    expect(estimateIncome(5000, 2, 1, 50, 12_000)).toBe(6000);
    expect(viewsNeeded(50_000, 2, 1, 50, 12_000)).toBe(41_700);
    expect(estimateIncome(41_700, 2, 1, 50, 12_000)).toBeGreaterThanOrEqual(50_000);
    expect(viewsNeeded(50_000, 0, 1, 50, 12_000)).toBeNull();
  });
  it("勧めるジャンルには推定・手順・ネタ・出典がそろい、避けるジャンルには推定を出さない", () => {
    for (const g of GENRE_LIST) {
      expect(g.sources.every((s) => SOURCES[s]), g.name).toBe(true);
      if (g.tier === "avoid") { expect(g.estimate).toBeUndefined(); continue; }
      expect(g.id && g.estimate && g.steps?.length === 4 && g.ideas?.length === 3 && g.picks?.length === 3, g.name).toBe(true);
      if (g.min !== null) { expect(g.estimate!.unit).toBeGreaterThanOrEqual(g.min); expect(g.estimate!.unit).toBeLessThanOrEqual(g.max!); }
    }
    expect(new Set(GENRE_LIST.flatMap((g) => g.id ?? [])).size).toBe(21);
  });
  it("収入分布の合計が100%になる", () => {
    expect((KNOWLEDGE.income as [string, number][]).reduce((a, [, v]) => a + v, 0)).toBeCloseTo(100);
  });
});
