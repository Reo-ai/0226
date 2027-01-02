// ブラウザ版を、外部データを読み込まない1ファイルにまとめる（claude.ai のページ用）
// 使い方: node scripts/build-artifact.mjs 出力先.html
import { readFileSync, writeFileSync } from "node:fs";
const read = (f) => readFileSync(new URL(`../web/${f}`, import.meta.url), "utf8");
const json = (f) => read(f).replaceAll("</", "<\\/");
const html = read("index.html");
const from = html.indexOf("const COURSES_URL = "), to = html.indexOf("const PLATFORMS = ");
if (from < 0 || to < from) throw new Error("データ読み込み部分が見つかりません");
const out = `${html.slice(0, from)}COURSES = ${json("courses.json")};\nconst KN = ${json("knowledge.json")}, knError = false, coursesError = false;\n${html.slice(to)}`
  .replace("<title>", '<meta name="claude:viewport-fit-sides" content="cover">\n<title>')
  .replace("</title>", '</title>\n<meta name="claude:search" content="アフィリエイト初心者向けの学習と管理のアプリ。26ジャンルの報酬の目安と収入の推定、やり方、投稿作りのためのAIへの指示文、講座、案件管理、成果の記録ができる。">');
writeFileSync(process.argv[2], out);
console.log(out.length);
