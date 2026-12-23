import type { Chunk } from "@parallax/core";

export interface RankedResult {
  chunk: Chunk;
  score: number;
}

export interface RRFResult {
  chunk: Chunk;
  score: number;
}

export function reciprocalRankFusion(
  rankings: RankedResult[][],
  topK = 5,
  k = 60
): RRFResult[] {
  if (!Number.isInteger(topK) || topK <= 0) {
    throw new Error("topK must be a positive integer.");
  }

  if (!Number.isFinite(k) || k <= 0) {
    throw new Error("k must be a positive number.");
  }

  const scores = new Map<string, RRFResult>();

  for (const ranking of rankings) {
    const seen = new Set<string>();

    ranking.forEach((result, index) => {
      const chunkId = result.chunk.id;

      if (seen.has(chunkId)) {
        return;
      }

      seen.add(chunkId);

      const rank = index + 1;
      const rrfScore = 1 / (k + rank);

      const existing = scores.get(chunkId);

      if (existing) {
        existing.score += rrfScore;
      } else {
        scores.set(chunkId, {
          chunk: result.chunk,
          score: rrfScore,
        });
      }
    });
  }

  return [...scores.values()].sort((a, b) => b.score - a.score).slice(0, topK);
}
