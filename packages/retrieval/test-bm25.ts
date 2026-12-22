import {
  loadTextDocument,
  chunkDocumentByParagraphs,
} from "@parallax/ingestion";

import { searchBM25 } from "./src/index.js";

const document = await loadTextDocument("evaluation/datasets/ai-gateway.md");

const chunks = chunkDocumentByParagraphs(document, {
  chunkSize: 150,
  chunkOverlap: 30,
});

const queries = [
  "What responsibilities does an AI Gateway have?",
  "How does an application avoid depending on individual model providers?",
  "How does an AI Gateway handle authentication and rate limiting?",
];

for (const query of queries) {
  const results = searchBM25(query, chunks, 3);

  console.log("Query:", query);
  console.log("\nBM25 Search Results:");

  for (const result of results) {
    console.log("Chunk index:", result.chunk.index);
    console.log("BM25 score:", result.score.toFixed(4));
    console.log("Content:", result.chunk.content);
  }
}
