import type { FastifyInstance } from "fastify";
import { scoreController } from "../controllers/score.js";

// size は 4 / 6 / 8 のみ（DB の CHECK 制約と一致）
const rankingQuerySchema = {
  type: "object",
  required: ["size"],
  additionalProperties: false,
  properties: {
    size: { type: "integer", enum: [4, 6, 8] },
  },
} as const;

export async function scoreRoutes(app: FastifyInstance) {
  // 認証は呼び出し側のスコープ（app.ts の認証必須スコープ）で適用される

  // size別ランキング（上位20件、タイム昇順）
  app.get(
    "/scores",
    { schema: { querystring: rankingQuerySchema } },
    scoreController.ranking,
  );
}
