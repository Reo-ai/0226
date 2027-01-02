import { contentTypeLabel } from "./constants";
import { GENRE_LIST } from "./knowledge";
import type { ContentInputs } from "./schemas";

const MEDIA_TYPE: Record<string, string> = { Instagram: "instagram_post", X: "x_post", ブログ: "blog_draft", YouTube: "youtube_script", TikTok: "tiktok_script" };

/** 「稼げるジャンル」で選んだネタから、作成フォームの初期値を作る。知らないIDなら null */
export function ideaPreset(genreId?: string, ideaNo?: string) {
  const g = GENRE_LIST.find((x) => x.id && x.id === genreId);
  if (!g) return null;
  return { genre: g.name, topic: g.ideas?.[Number(ideaNo)] ?? "", contentType: MEDIA_TYPE[g.bestMedia?.split("・")[0] ?? ""] ?? "blog_draft" };
}

/** AIに接続していないときに、ClaudeやChatGPTへ貼る指示文。材料にないことを書かせない */
export function externalPrompt(contentType: string, i: ContentInputs, offer: { name: string; conversionConditions: string } | null): string {
  const note = GENRE_LIST.find((g) => g.name === i.genre)?.note;
  const line = (l: string, v: string | null | undefined) => `- ${l}：${v ? v.trim().replace(/\n+/g, " / ") : "（なし）"}`;
  return `日本のSNSとブログに詳しい編集者として、下の材料だけを使って「${contentTypeLabel(contentType)}」を書いてください。

# 条件
${line("テーマ", i.topic)}
${line("ジャンル", i.genre)}
${line("読む人", i.target)}
${line("紹介する商品", offer?.name || i.product)}
${line("広告の成果条件", offer?.conversionConditions)}
${line("キーワード", i.keywords)}
${line("文体", i.tone)}
${line("文字数の目安", i.length ? `${i.length}文字` : "")}

# 材料（本人が書いたもの）
${line("伝えたい特徴", i.appeal)}
${line("体験と確認した事実", i.evidence)}

# 守ること
1. 材料にない体験、数字、料金、効果、口コミを作らない。足りないところは【要確認：〇〇】と書く。
2. 体験が書かれていなければ、「使ってみた」「愛用中」などと書かない。
3. 広告リンクを入れる投稿なので、最初に「#PR」を入れ、広告だと分かるようにする。
4. 気になった点も隠さずに書く。
5. 「必ず」「絶対」「誰でも稼げる」「治る」「痩せる」など、結果を言い切る言葉を使わない。${note ? `\n6. このジャンルの注意：${note}` : ""}

前置きや解説は付けず、完成した文章だけを出してください。`;
}
