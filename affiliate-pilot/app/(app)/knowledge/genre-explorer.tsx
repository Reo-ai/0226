"use client";
import Link from "next/link";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/label";
import { yen } from "@/lib/format";
import { estimateIncome, type Genre, GENRE_LIST, KNOWLEDGE, SOURCES, viewsNeeded } from "@/lib/knowledge";

const pay = (g: Genre) => (g.min === null ? "購入額の2〜8%" : `${yen(g.min)}〜${yen(g.max)}`);
const toNum = (v: string) => Math.max(0, Number(v) || 0);

export function SourceLinks({ ids }: { ids: string[] }) {
  return (
    <p className="mt-2 text-xs text-muted-foreground">
      出典：{ids.map((i, n) => <span key={i}>{n > 0 && "、"}<a href={SOURCES[i].url} target="_blank" rel="noreferrer" className="underline hover:text-primary">{SOURCES[i].title}</a></span>)}
    </p>
  );
}

function NumberField({ id, label, value, onChange, step }: { id: string; label: string; value: string; onChange: (v: string) => void; step: string }) {
  return <Field label={label} htmlFor={id}><Input id={id} type="number" min="0" step={step} value={value} onChange={(e) => onChange(e.target.value)} /></Field>;
}

function Detail({ g, views, ctr, setViews, setCtr, back }: { g: Genre; views: string; ctr: string; setViews: (v: string) => void; setCtr: (v: string) => void; back: () => void }) {
  const e = g.estimate!;
  const [cvr, setCvr] = useState(String(e.cvr[1]));
  const [approval, setApproval] = useState(String(e.approval));
  const [unit, setUnit] = useState(String(e.unit));
  const rest = [toNum(ctr), toNum(cvr), toNum(approval), toNum(unit)] as const;
  const need = viewsNeeded(50_000, ...rest);
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-xl font-bold">{g.name}</h2><Button variant="outline" onClick={back}>ジャンル一覧へ戻る</Button></div>
      <Card>
        <CardContent className="pt-5 text-sm">
          <p>{g.why}</p>
          <p className="mt-2"><strong>1件の報酬：</strong>{pay(g)}<br /><strong>成果の条件：</strong>{g.condition}<br /><strong>向く媒体：</strong>{g.bestMedia}</p>
          {g.note && <p className="mt-2 rounded-md bg-muted p-3">{g.note}</p>}
          <SourceLinks ids={g.sources} />
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>収入の推定</CardTitle></CardHeader>
        <CardContent>
          <p className="text-sm">月の見込み</p>
          <p className="tabular text-3xl font-bold" data-testid="estimate">{yen(estimateIncome(toNum(views), ...rest))}</p>
          <p className="mt-1 text-sm">月5万円に必要な表示回数：{need === null ? "計算できません" : `${need.toLocaleString("ja-JP")}回`}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <NumberField id="k-views" label="月の表示回数" value={views} onChange={setViews} step="1000" />
            <NumberField id="k-ctr" label="リンクを押す人の割合（%）" value={ctr} onChange={setCtr} step="0.1" />
            <NumberField id="k-cvr" label="押した人が申し込む割合（%）" value={cvr} onChange={setCvr} step="0.1" />
            <NumberField id="k-appr" label="承認される割合（%）" value={approval} onChange={setApproval} step="1" />
            <NumberField id="k-unit" label="1件の報酬（円）" value={unit} onChange={setUnit} step="100" />
          </div>
          <p className="mt-3 text-xs text-muted-foreground">{KNOWLEDGE.estimate.note}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>おすすめの案件</CardTitle><CardDescription>募集中かどうかと最新の報酬は、ASPで確認してください。</CardDescription></CardHeader>
        <CardContent><ol className="flex list-decimal flex-col gap-2 pl-5 text-sm">{g.picks!.map(([name, action, word]) => <li key={name}><strong>{name}</strong><br /><span className="text-muted-foreground">成果になる行動：{action}／探す言葉：{word}</span></li>)}</ol></CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>やり方</CardTitle><CardDescription>{g.how}</CardDescription></CardHeader>
        <CardContent><ol className="list-decimal pl-5 text-sm leading-7">{g.steps!.map((x) => <li key={x}>{x}</li>)}</ol></CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>最初の投稿ネタ</CardTitle></CardHeader>
        <CardContent>
          <p className="mb-2 text-sm text-muted-foreground">選ぶと、ジャンルと内容が入った状態で投稿作りに進みます。</p>
          <ul className="flex flex-col gap-2">{g.ideas!.map((x, i) => <li key={x}><Link href={`/content?genre=${g.id}&idea=${i}`} className="block rounded-lg border px-3 py-2 text-sm hover:border-primary">{x}</Link></li>)}</ul>
          <div className="mt-4 flex flex-wrap gap-2"><Link href="/offers" className={buttonVariants({ variant: "outline" })}>案件を登録する</Link></div>
        </CardContent>
      </Card>
    </div>
  );
}

export function GenreExplorer({ children }: { children: React.ReactNode }) {
  const [views, setViews] = useState(String(KNOWLEDGE.estimate.views));
  const [ctr, setCtr] = useState(String(KNOWLEDGE.estimate.ctr));
  const [id, setId] = useState<string | null>(null);
  const open = (v: string | null) => { setId(v); window.scrollTo(0, 0); };
  const g = GENRE_LIST.find((x) => x.id && x.id === id);
  if (g) return <Detail key={g.id} g={g} views={views} ctr={ctr} setViews={setViews} setCtr={setCtr} back={() => open(null)} />;
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader><CardTitle>収入を推定する</CardTitle><CardDescription>{KNOWLEDGE.estimate.note}</CardDescription></CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2">
          <NumberField id="k-views" label="月の表示回数（全投稿の合計）" value={views} onChange={setViews} step="1000" />
          <NumberField id="k-ctr" label="リンクを押す人の割合（%）" value={ctr} onChange={setCtr} step="0.1" />
        </CardContent>
      </Card>
      {(["start", "exp", "avoid"] as const).map((t) => (
        <section key={t}>
          <h2 className="text-lg font-bold">{KNOWLEDGE.tiers[t][0]}</h2>
          <p className="mb-3 text-sm text-muted-foreground">{KNOWLEDGE.tiers[t][1]}</p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {GENRE_LIST.filter((x) => x.tier === t).map((x) => {
              if (!x.id || !x.estimate) return <div key={x.name} className="rounded-xl border bg-card p-4"><strong>{x.name}</strong><p className="mt-1 text-sm text-muted-foreground">{x.why}</p></div>;
              const e = x.estimate, f = (c: number) => yen(estimateIncome(toNum(views), toNum(ctr), c, e.approval, e.unit));
              return (
                <button key={x.id} type="button" onClick={() => open(x.id!)} className="flex cursor-pointer flex-col rounded-xl border bg-card p-4 text-left shadow-card transition-colors hover:border-primary">
                  <strong>{x.name}</strong>
                  <span className="tabular text-lg font-bold">月 {f(e.cvr[0])}〜{f(e.cvr[2])}</span>
                  <span className="text-xs text-muted-foreground">1件 {pay(x)}・{x.condition}</span>
                  <span className="mt-1 text-sm text-primary">やり方を見る</span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
      {children}
    </div>
  );
}
