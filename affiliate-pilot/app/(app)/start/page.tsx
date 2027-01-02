import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { SubmitButton } from "@/components/submit-button";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { COURSES } from "@/lib/academy";
import { toggleStarterStep } from "@/lib/actions/starter";
import { requireProfile } from "@/lib/profile";
import { STARTER, starterDone } from "@/lib/starter";

export const metadata: Metadata = { title: "最初の1本を出すコース" };

export default async function StartPage() {
  await requireProfile();
  const done = await starterDone();
  const next = STARTER.find((s) => !done.has(s.id));
  const left = STARTER.filter((s) => !done.has(s.id)).reduce((n, s) => n + s.min, 0);
  const lessons = COURSES.flatMap((c) => c.lessons.map((l) => ({ id: l.id, title: l.title, href: `/academy/${c.id}/${l.id}` })));
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="最初の1本を出すコース" description="講座を全部見なくても、投稿を1本出せるように絞った7ステップです。" />
      <Card className="mb-4">
        <CardContent className="pt-5">
          <div className="flex justify-between text-sm"><strong>{done.size}/{STARTER.length} 完了</strong><span className="text-muted-foreground">{next ? `残りの目安 ${left}分` : "全部終わりました"}</span></div>
          <Progress className="mt-2" value={(done.size / STARTER.length) * 100} aria-label="コースの進み具合" />
          {!next && (
            <div className="mt-4 flex flex-col items-start gap-3">
              <p><strong>最初の1本、おつかれさまでした。</strong>次は、同じジャンルの別のネタで10本を目安に続けます。</p>
              <Link href="/content" className={buttonVariants()}>次の投稿を作る</Link>
            </div>
          )}
        </CardContent>
      </Card>
      <div className="flex flex-col gap-3">
        {STARTER.map((s, i) => {
          const ok = done.has(s.id);
          const refs = lessons.filter((l) => s.lessons.includes(l.id));
          return (
            <details key={`${s.id}-${s === next}`} open={s === next} className="rounded-xl border bg-card p-4 shadow-card">
              <summary className="flex cursor-pointer list-none items-center gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent text-sm font-bold">{ok ? "✓" : i + 1}</span>
                <strong className="flex-1">{s.title}</strong>
                <span className="text-sm text-muted-foreground">{s.min}分</span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">{s.why}</p>
              <ol className="my-3 list-decimal pl-5 leading-7">{s.do.map((x) => <li key={x}>{x}</li>)}</ol>
              <p className="mb-3"><strong>ここまでできたら完了：</strong>{s.done}</p>
              <div className="flex flex-wrap gap-2">
                <Link href={s.href} className={buttonVariants({ variant: ok ? "outline" : "default" })}>{s.label}</Link>
                <form action={toggleStarterStep}>
                  <input type="hidden" name="id" value={s.id} /><input type="hidden" name="on" value={ok ? "0" : "1"} />
                  <SubmitButton variant="outline">{ok ? "未完了に戻す" : "完了にする"}</SubmitButton>
                </form>
              </div>
              {refs.length > 0 && <div className="mt-4 text-sm"><p className="text-muted-foreground">分からないときだけ読む</p><ul className="mt-1 flex flex-col gap-1">{refs.map((l) => <li key={l.id}><Link href={l.href} className="text-primary hover:underline">{l.title}</Link></li>)}</ul></div>}
            </details>
          );
        })}
      </div>
    </div>
  );
}
