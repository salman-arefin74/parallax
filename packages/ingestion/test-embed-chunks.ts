import { OllamaEmbeddingProvider } from "@parallax/llm";

import {
  loadTextDocument,
  chunkDocumentByParagraphs,
  embedChunks,
} from "./src/index.js";

const document = await loadTextDocument(
  "evaluation/datasets/ai-gateway.md",
);

const chunks = chunkDocumentByParagraphs(document, {
  chunkSize: 150,
  chunkOverlap: 30,
});

const provider = new OllamaEmbeddingProvider({
  baseUrl: "http://localhost:11434",
  model: "embeddinggemma",
});

const embeddedChunks = await embedChunks(chunks, provider);

console.log("Document:", document.filename);
console.log("Chunks:", chunks.length);
console.log("Embedded chunks:", embeddedChunks.length);

for (const item of embeddedChunks) {
  console.log("\n------------------------------");
  console.log("Chunk index:", item.chunk.index);
  console.log("Chunk ID:", item.chunk.id);
  console.log("Text:", item.chunk.content);
  console.log("Vector dimensions:", item.embedding.length);
  console.log("First 5 vector values:", item.embedding.slice(0, 5));
}

console.log(
  "\nAll chunks embedded:",
  embeddedChunks.length === chunks.length,
);

console.log(
  "All vectors have 768 dimensions:",
  embeddedChunks.every((item) => item.embedding.length === 768),
);