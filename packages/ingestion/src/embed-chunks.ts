import type { EmbeddedChunk, Chunk } from "@parallax/core";
import type { EmbeddingProvider } from "@parallax/llm";

export async function embedChunks(
  chunks: Chunk[],
  provider: EmbeddingProvider
): Promise<EmbeddedChunk[]> {
  if (chunks.length === 0) {
    return [];
  }

  const result = await provider.embed({
    input: chunks.map((chunk) => chunk.content),
  });

  if (result.embeddings.length !== chunks.length) {
    throw new Error("Embedding count does not match the number of chunks.");
  }

  return chunks.map((chunk, index) => ({
    chunk,
    embedding: result.embeddings[index],
  }));
}
