import type { Chunk, EmbeddedChunk } from "@parallax/core";
import type { Embedding } from "@parallax/llm";

import { cosineSimilarity } from "./similarity.js";

export interface RankedChunk {
  chunk: Chunk;
  score: number;
}

export function rankChunks(
  queryEmbedding: Embedding,
  embeddedChunks: EmbeddedChunk[],
  topK = 5
): RankedChunk[] {
  if (!Number.isInteger(topK) || topK <= 0) {
    throw new Error("topK must be a positive integer.");
  }

  const rankedChunks = embeddedChunks.map(({ chunk, embedding }) => ({
    chunk,
    score: cosineSimilarity(queryEmbedding, embedding),
  }));

  return rankedChunks.sort((a, b) => b.score - a.score).slice(0, topK);
}
