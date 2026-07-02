import Link from "next/link";
import { serverGet } from "@/lib/server-api";

type RankingRow = {
  accountName: string;
  turnCount: number;
  durationSeconds: number;
  createdAt: string;
};

const SIZES = [4, 6, 8] as const;

function parseSize(sizeParam: string | undefined): (typeof SIZES)[number] {
  const size = Number(sizeParam);
  return (SIZES as readonly number[]).includes(size)
    ? (size as (typeof SIZES)[number])
    : 4;
}

export default async function RankingPage({
  searchParams,
}: {
  searchParams: Promise<{ size?: string }>;
}) {
  const { size: sizeParam } = await searchParams;
  const size = parseSize(sizeParam);

  const res = await serverGet<{ ranking: RankingRow[] }>(`/scores?size=${size}`);
  const ranking = res?.ranking ?? [];

  return (
    <main className="flex flex-1 flex-col items-center gap-6 p-8">
      <h1 className="text-2xl font-bold tracking-tight">ランキング</h1>

      <div className="flex gap-2">
        {SIZES.map((s) => (
          <Link
            key={s}
            href={`/ranking?size=${s}`}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-opacity hover:opacity-90 ${
              s === size
                ? "bg-foreground text-background"
                : "border border-black/15 dark:border-white/20"
            }`}
          >
            {s}×{s}
          </Link>
        ))}
      </div>

      {ranking.length === 0 ? (
        <p className="text-sm text-black/60 dark:text-white/60">
          まだ記録がありません。
        </p>
      ) : (
        <ol className="flex w-full max-w-md flex-col gap-2">
          {ranking.map((row, i) => (
            <li
              key={i}
              className="flex items-center justify-between rounded-lg border border-black/10 px-4 py-3 dark:border-white/10"
            >
              <span className="w-6 text-sm font-semibold text-black/60 dark:text-white/60">
                {i + 1}
              </span>
              <span className="flex-1 font-medium">{row.accountName}</span>
              <span className="text-sm text-black/60 dark:text-white/60">
                {row.turnCount}手 / {row.durationSeconds}秒
              </span>
            </li>
          ))}
        </ol>
      )}
    </main>
  );
}
