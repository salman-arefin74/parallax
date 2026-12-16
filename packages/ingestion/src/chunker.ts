import { randomUUID } from "node:crypto";

import type { Chunk, Document } from "@parallax/core";

export interface ChunkingOptions {
  chunkSize: number;
  chunkOverlap: number;
}

export function chunkDocument(
  document: Document,
  options: ChunkingOptions
): Chunk[] {
  const { chunkSize, chunkOverlap } = options;

  if (chunkSize <= 0 || !Number.isInteger(chunkSize)) {
    throw new Error("Chunk size must be a positive integer.");
  }

  if (
    chunkOverlap < 0 ||
    !Number.isInteger(chunkOverlap) ||
    chunkOverlap >= chunkSize
  ) {
    throw new Error(
      "Chunk overlap must be a non-negative integer smaller than chunk size."
    );
  }

  const chunks: Chunk[] = [];
  const step = chunkSize - chunkOverlap;

  for (
    let startChar = 0;
    startChar < document.content.length;
    startChar += step
  ) {
    const endChar = Math.min(startChar + chunkSize, document.content.length);

    const content = document.content.slice(startChar, endChar);

    if (content.trim()) {
      chunks.push({
        id: randomUUID(),
        documentId: document.id,
        content,
        index: chunks.length,
        startChar,
        endChar,
      });
    }

    if (endChar === document.content.length) {
      break;
    }
  }

  return chunks;
}
