import { describe, expect, it } from "vitest";
import { COURSES } from "@/lib/academy";
import { STARTER } from "@/lib/starter";

describe("最初の1本を出すコース", () => {
  it("約2時間に収まり、IDが重複しない", () => {
    expect(STARTER.reduce((n, s) => n + s.min, 0)).toBe(120);
    expect(new Set(STARTER.map((s) => s.id)).size).toBe(STARTER.length);
  });
  it("参考レッスンが実在する", () => {
    const ids = new Set(COURSES.flatMap((c) => c.lessons.map((l) => l.id)));
    for (const s of STARTER) for (const l of s.lessons) expect(ids.has(l), l).toBe(true);
  });
});
