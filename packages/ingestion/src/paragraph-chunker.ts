import { randomUUID } from "node:crypto";

import type { Chunk, Document } from "@parallax/core";

import type { ChunkingOptions } from "./chunker.js";

interface ParagraphSpan {
  content: string;
  start: number;
  end: number;
}

export function chunkDocumentByParagraphs(
  document: Document,
  options: ChunkingOptions
): Chunk[] {
  const { chunkSize, chunkOverlap } = options;

  if (!Number.isInteger(chunkSize) || chunkSize <= 0) {
    throw new Error("Chunk size must be a positive integer.");
  }

  if (
    !Number.isInteger(chunkOverlap) ||
    chunkOverlap < 0 ||
    chunkOverlap >= chunkSize
  ) {
    throw new Error(
      "Chunk overlap must be a non-negative integer smaller than chunk size."
    );
  }

  const paragraphs: ParagraphSpan[] = [
    ...document.content.matchAll(/\S[\s\S]*?(?=\n[ \t]*\n|$)/g),
  ].map((match) => {
    const raw = match[0];
    const content = raw.trim();
    const start = match.index + raw.indexOf(content);

    return {
      content,
      start,
      end: start + content.length,
    };
  });

  const chunks: Chunk[] = [];
  let current: ParagraphSpan[] = [];

  const addChunk = (start: number, end: number) => {
    chunks.push({
      id: randomUUID(),
      documentId: document.id,
      content: document.content.slice(start, end),
      index: chunks.length,
      startChar: start,
      endChar: end,
    });
  };

  const flush = () => {
    if (current.length === 0) return;

    addChunk(current[0].start, current[current.length - 1].end);
  };

  for (const paragraph of paragraphs) {
    if (paragraph.content.length > chunkSize) {
      flush();
      current = [];

      const step = chunkSize - chunkOverlap;

      for (let start = paragraph.start; start < paragraph.end; start += step) {
        const end = Math.min(start + chunkSize, paragraph.end);
        addChunk(start, end);

        if (end === paragraph.end) break;
      }

      continue;
    }

    if (current.length === 0) {
      current = [paragraph];
      continue;
    }

    const candidateLength = paragraph.end - current[0].start;

    if (candidateLength <= chunkSize) {
      current.push(paragraph);
      continue;
    }

    flush();

    const overlap: ParagraphSpan[] = [];

    for (let i = current.length - 1; i >= 0; i--) {
      const candidate = [current[i], ...overlap];
      const length = candidate[candidate.length - 1].end - candidate[0].start;

      if (length > chunkOverlap) break;

      overlap.unshift(current[i]);
    }

    current = [...overlap, paragraph];

    // Never allow overlap to push the new chunk over the limit.
    if (current[current.length - 1].end - current[0].start > chunkSize) {
      current = [paragraph];
    }
  }

  flush();

  return chunks.map((chunk, index) => ({
    ...chunk,
    index,
  }));
}
