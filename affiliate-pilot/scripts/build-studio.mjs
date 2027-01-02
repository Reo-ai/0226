// 「SNS運用・案件獲得ツール」に組み込む1ファイル版を作る（色と「入口に戻る」だけが違う）
// 使い方: node scripts/build-studio.mjs
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const at = (f) => fileURLToPath(new URL(f, import.meta.url));
const out = at("../web/studio/index.html");
execFileSync(process.execPath, [at("build-artifact.mjs"), out]);
const css = `<style>
/* SNS運用・案件獲得ツールに合わせた色 */
:root, :root[data-theme="light"] { --bg:#f3f6fd; --fg:#101a36; --muted:#56617d; --line:#d6dff0; --soft:#e9eefb; --accent:#1f55e6; --accent-ink:#fff; --accent-soft:#e4ecff; --side:#1a3a9e; --side-fg:#d6e0ff; --c2:#a77a12; }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { --bg:#070e1f; --card:#0f1a33; --fg:#e6ebfa; --muted:#a3afcc; --line:#22314f; --soft:#14213f; --accent:#3f6bff; --accent-soft:#172650; --side:#0b1226; --side-fg:#b9c6ea; --c2:#e0b64f; } }
.to-entry { display:inline-flex; align-items:center; min-height:44px; margin-bottom:6px; font-weight:700; text-decoration:none; }
</style>`;
let html = readFileSync(out, "utf8");
const swap = (a, b) => { if (html.split(a).length !== 2) throw new Error("置き換える場所が1つに決まりません: " + a); html = html.replace(a, () => b); };
const end = html.lastIndexOf("</style>") + 8;
html = html.slice(0, end) + "\n" + css + html.slice(end);
swap('<div class="wrap" id="view">', '<a class="to-entry" href="/navi">← 入口に戻る</a><div class="wrap" id="view">');
swap("<small>かんたん版・ブラウザで動く</small>", "<small>アフィリエイト</small>");
writeFileSync(out, html);
