import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { KNOWLEDGE as K } from "@/lib/knowledge";
import { requireProfile } from "@/lib/profile";
import { GenreExplorer, SourceLinks } from "./genre-explorer";

export const metadata: Metadata = { title: "稼げるジャンル" };

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <Card><CardHeader><CardTitle>{title}</CardTitle></CardHeader><CardContent className="text-sm leading-relaxed">{children}</CardContent></Card>;
}

export default async function KnowledgePage() {
  await requireProfile();
  return (
    <>
      <PageHeader title="稼げるジャンル" description={K.headline} />
      <GenreExplorer>
        <Section title="実際の収入の分布">
          <ul className="flex flex-col gap-2">
            {(K.income as [string, number][]).map(([l, v]) => (
              <li key={l} className="flex items-center gap-3"><span className="w-40 shrink-0">{l}</span><span className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted"><span className="block h-full bg-primary" style={{ width: `${(v / 30) * 100}%` }} /></span><span className="tabular w-12 text-right">{v.toFixed(1)}%</span></li>
            ))}
          </ul>
          <p className="mt-3">{K.incomeNote}</p><SourceLinks ids={K.incomeSources} />
        </Section>
        <Section title="市場の動き"><ul className="list-disc pl-5">{K.market.map((x) => <li key={x}>{x}</li>)}</ul><SourceLinks ids={K.marketSources} /></Section>
        <Section title="媒体ごとの特徴">
          <div className="flex flex-col gap-4">{K.media.map((m) => <div key={m.name}><h3 className="font-bold">{m.name}</h3><p>{m.fit}。{m.rule}</p><p className="text-muted-foreground">報酬：{m.pay}</p><SourceLinks ids={m.sources} /></div>)}</div>
        </Section>
        <Section title="物販の料率">
          <div className="overflow-x-auto"><table className="w-full"><thead><tr className="border-b text-left text-muted-foreground"><th className="py-2">商品</th><th className="py-2 text-right">Amazon</th><th className="py-2 text-right">楽天</th></tr></thead><tbody>{K.rates.map((r) => <tr key={r[0]} className="border-b"><td className="py-2">{r[0]}</td><td className="tabular py-2 text-right">{r[1]}</td><td className="tabular py-2 text-right">{r[2]}</td></tr>)}</tbody></table></div>
          <p className="mt-3">{K.ratesNote}</p><SourceLinks ids={K.ratesSources} />
        </Section>
        <Section title="YouTubeの解説動画">
          <p className="rounded-md bg-muted p-3">{K.video.note}</p>
          <ul className="mt-3 flex flex-col gap-3">{K.video.items.map((v) => <li key={v[2]}><a href={v[2]} target="_blank" rel="noreferrer" className="font-medium text-primary underline">{v[1]}</a><p className="text-xs text-muted-foreground">{v[0]}</p><p>{v[3]}</p></li>)}</ul>
        </Section>
        <Section title="守るルール">
          <div className="flex flex-col gap-4">{(K.rules as [string, string, string[]][]).map(([t, b, s]) => <div key={t}><h3 className="font-bold">{t}</h3><p>{b}</p><SourceLinks ids={s} /></div>)}</div>
        </Section>
        <Section title="月5万円までの進め方"><ol className="flex list-decimal flex-col gap-2 pl-5">{K.steps.map((s) => <li key={s[0]}><strong>{s[0]}：{s[1]}</strong><br />{s[2]}</li>)}</ol><p className="mt-3 text-xs text-muted-foreground">{K.stepsNote}</p></Section>
        <Section title="このデータの限界"><ul className="list-disc pl-5">{K.caveats.map((x) => <li key={x}>{x}</li>)}</ul><p className="mt-3 text-xs text-muted-foreground">確認日：{K.checkedAt}</p></Section>
      </GenreExplorer>
    </>
  );
}
