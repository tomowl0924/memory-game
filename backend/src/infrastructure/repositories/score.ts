import { asc, eq } from "drizzle-orm";
import { db } from "../db/index.js";
import { accounts, scores } from "../db/schema.js";

type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];
type Executor = typeof db | Transaction;

export type NewScore = {
  accountId: number;
  gameId: number;
  size: number;
  turnCount: number;
  durationSeconds: number;
};

export type RankingRow = {
  accountName: string;
  turnCount: number;
  durationSeconds: number;
  createdAt: Date;
};

// 純粋なデータアクセスのみ。
export const scoreRepository = {
  async create(data: NewScore, executor: Executor = db): Promise<void> {
    await executor.insert(scores).values(data);
  },

  // size別ランキング: duration昇順 → turnCount昇順 → createdAt昇順（決定的なタイブレーク）
  async findRanking(
    size: number,
    limit: number,
    executor: Executor = db,
  ): Promise<RankingRow[]> {
    return executor
      .select({
        accountName: accounts.name,
        turnCount: scores.turnCount,
        durationSeconds: scores.durationSeconds,
        createdAt: scores.createdAt,
      })
      .from(scores)
      .innerJoin(accounts, eq(scores.accountId, accounts.id))
      .where(eq(scores.size, size))
      .orderBy(asc(scores.durationSeconds), asc(scores.turnCount), asc(scores.createdAt))
      .limit(limit);
  },
};
