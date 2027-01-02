// 講座の出典と確認日を、ブラウザ版の courses.json に写す。使い方: npx tsx scripts/sync-course-sources.ts
import { readFileSync, writeFileSync } from "node:fs";
import { COURSES } from "../lib/academy";

const file = new URL("../web/courses.json", import.meta.url);
const raw = readFileSync(file, "utf8");
const web = JSON.parse(raw) as { lessons: { id: string; sources?: [string, string, string | null][] }[] }[];
const lessons = new Map(COURSES.flatMap((c) => c.lessons.map((l) => [l.id, l] as const)));
for (const l of web.flatMap((c) => c.lessons)) l.sources = lessons.get(l.id)!.sources.map((s) => [s.title, s.url, s.verifiedAt]);
writeFileSync(file, JSON.stringify(web, null, raw.startsWith("[\n") ? 1 : undefined) + (raw.endsWith("\n") ? "\n" : ""));
