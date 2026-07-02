import { scoreRepository, type RankingRow } from "../infrastructure/repositories/score.js";

const RANKING_LIMIT = 20;

export const scoreService = {
  // size別ランキング上位を取得する
  async getRanking(size: number): Promise<RankingRow[]> {
    return scoreRepository.findRanking(size, RANKING_LIMIT);
  },
};
