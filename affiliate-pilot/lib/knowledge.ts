import data from "@/web/knowledge.json";

/** ジャンル調査データ。ブラウザ版（web/）と同じファイルを使う */
export type Genre = {
  name: string; tier: "start" | "exp" | "avoid"; min: number | null; max: number | null; condition: string; why: string; how: string; note: string; sources: string[];
  id?: string; bestMedia?: string; steps?: string[]; ideas?: string[]; picks?: string[][]; estimate?: { unit: number; cvr: number[]; approval: number };
};
export const KNOWLEDGE = data;
export const GENRE_LIST = data.genres as Genre[];
export const SOURCES = data.sources as Record<string, { title: string; url: string }>;

/** 月の見込み収入（円）。割合はすべて % で渡す */
export function estimateIncome(views: number, ctr: number, cvr: number, approval: number, unit: number) {
  return Math.round(views * (ctr / 100) * (cvr / 100) * (approval / 100) * unit);
}

/** 目標額に必要な月の表示回数（100回単位で切り上げ）。計算できないときは null */
export function viewsNeeded(goal: number, ctr: number, cvr: number, approval: number, unit: number) {
  const per = (ctr / 100) * (cvr / 100) * (approval / 100) * unit;
  return per > 0 ? Math.ceil(goal / per / 100) * 100 : null;
}
