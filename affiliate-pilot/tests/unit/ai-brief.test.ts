import { describe, expect, it } from "vitest";
import { externalPrompt, ideaPreset } from "@/lib/ai-brief";
import { CONTENT_TYPES } from "@/lib/constants";
import { GENRE_LIST } from "@/lib/knowledge";
import { contentInputsSchema } from "@/lib/schemas";

describe("ai-brief", () => {
  it("どのジャンルのネタからも、作れる種類と内容が決まる", () => {
    for (const g of GENRE_LIST.filter((x) => x.id)) {
      const p = ideaPreset(g.id, "0")!;
      expect(p.topic).toBe(g.ideas![0]);
      expect(CONTENT_TYPES.some((c) => c.id === p.contentType), g.name).toBe(true);
    }
    expect(ideaPreset("unknown", "0")).toBeNull();
    expect(ideaPreset("meal", "99")!.topic).toBe("");
  });
  it("空欄は「なし」と伝え、捏造を禁じ、ジャンルの注意を入れる", () => {
    const t = externalPrompt("blog_draft", contentInputsSchema.parse({ topic: "7食を食べた感想", genre: "宅食・冷凍弁当" }), null);
    expect(t).toContain("テーマ：7食を食べた感想");
    expect(t).toContain("体験と確認した事実：（なし）");
    expect(t).toContain("【要確認");
    expect(t).toContain("このジャンルの注意：健康やダイエット");
  });
});
