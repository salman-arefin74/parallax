import { OllamaEmbeddingProvider } from "@parallax/llm";

import {
  loadTextDocument,
  chunkDocumentByParagraphs,
  embedChunks,
} from "@parallax/ingestion";

import { rankChunks } from "./src/index.js";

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

// Generate document embeddings.
const embeddedChunks = await embedChunks(chunks, provider);

// Embed the user's query.
const query = "How does an AI Gateway handle authentication and rate limiting?";

const queryResult = await provider.embed({
  input: query,
});

// Retrieve the most relevant chunks.
const results = rankChunks(
  queryResult.embeddings[0],
  embeddedChunks,
  3,
);

console.log("Query:", query);
console.log("\nSearch results:");

for (const result of results) {
  console.log("\n------------------------------");
  console.log("Chunk index:", result.chunk.index);
  console.log("Similarity:", result.score.toFixed(4));
  console.log("Content:", result.chunk.content);
}