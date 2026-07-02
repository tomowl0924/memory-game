import type { FastifyReply, FastifyRequest } from "fastify";
import { scoreService } from "../services/score.js";

type RankingQuery = {
  size: number;
};

export const scoreController = {
  async ranking(request: FastifyRequest, reply: FastifyReply) {
    const { size } = request.query as RankingQuery;

    const ranking = await scoreService.getRanking(size);
    return reply.code(200).send({ ranking });
  },
};
