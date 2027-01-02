import { z } from "zod";
import { prisma } from "./db";
import { KNOWLEDGE } from "./knowledge";
import { parseJson } from "./schemas";

/** 最初の1本を出すコース。内容はブラウザ版と同じファイルを使う */
export const STARTER = KNOWLEDGE.starter;
const KEY = "starter_course";

/** 完了したステップのID */
export async function starterDone(): Promise<Set<string>> {
  const row = await prisma.setting.findUnique({ where: { key: KEY } });
  const ids = row ? parseJson(z.array(z.string()), row.value, []) : [];
  return new Set(ids.filter((id) => STARTER.some((s) => s.id === id)));
}

export async function setStarterDone(id: string, on: boolean) {
  if (!STARTER.some((s) => s.id === id)) return;
  const done = await starterDone();
  if (on) done.add(id); else done.delete(id);
  const value = JSON.stringify([...done]);
  await prisma.setting.upsert({ where: { key: KEY }, create: { key: KEY, value }, update: { value } });
}
