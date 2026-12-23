import { OllamaEmbeddingProvider } from "@parallax/llm";

import {
  loadTextDocument,
  chunkDocumentByParagraphs,
  embedChunks,
} from "@parallax/ingestion";

import { rankChunks, searchBM25, reciprocalRankFusion } from "./src/index.js";

const document = await loadTextDocument("evaluation/datasets/ai-gateway.md");

const chunks = chunkDocumentByParagraphs(document, {
  chunkSize: 150,
  chunkOverlap: 30,
});

const provider = new OllamaEmbeddingProvider({
  baseUrl: "http://localhost:11434",
  model: "embeddinggemma",
});

// Generate document embeddings once.
const embeddedChunks = await embedChunks(chunks, provider);

const queries = [
  "What responsibilities does an AI Gateway have?",
  "How does an application avoid depending on individual model providers?",
  "How does an AI Gateway handle authentication and rate limiting?",
];

// Embed all queries in one batch.
const queryEmbeddings = await provider.embed({
  input: queries,
});

for (const [index, query] of queries.entries()) {
  const semanticResults = rankChunks(
    queryEmbeddings.embeddings[index],
    embeddedChunks,
    3
  );

  const keywordResults = searchBM25(query, chunks, 3);

  const hybridResults = reciprocalRankFusion(
    [semanticResults, keywordResults],
    3
  );

  console.log("\n==================================");
  console.log("Query:", query);

  console.log("\nSemantic Search:");
  for (const result of semanticResults) {
    console.log(
      `Chunk ${result.chunk.index} | Score: ${result.score.toFixed(4)}`
    );
  }

  console.log("\nBM25 Search:");
  for (const result of keywordResults) {
    console.log(
      `Chunk ${result.chunk.index} | Score: ${result.score.toFixed(4)}`
    );
  }

  console.log("\nHybrid Search (RRF):");
  for (const result of hybridResults) {
    console.log(
      `Chunk ${result.chunk.index} | RRF Score: ${result.score.toFixed(6)}`
    );
    console.log("Content:", result.chunk.content);
  }
}
