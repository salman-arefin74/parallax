import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { basename, extname } from "node:path";

import type { Document } from "@parallax/core";

const SUPPORTED_TYPES: Record<string, string> = {
  ".txt": "text/plain",
  ".md": "text/markdown",
};

export async function loadTextDocument(filePath: string): Promise<Document> {
  const extension = extname(filePath).toLowerCase();
  const mimeType = SUPPORTED_TYPES[extension];

  if (!mimeType) {
    throw new Error(`Unsupported document type: ${extension}`);
  }

  const rawContent = await readFile(filePath, "utf8");

  const content = rawContent.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");

  if (!content.trim()) {
    throw new Error("Document is empty.");
  }

  return {
    id: randomUUID(),
    source: filePath,
    filename: basename(filePath),
    content,
    mimeType,
    createdAt: new Date().toISOString(),
  };
}
