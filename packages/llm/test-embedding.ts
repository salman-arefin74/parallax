import {
  OllamaEmbeddingProvider,
} from "./src/index.js";

const provider = new OllamaEmbeddingProvider({
  baseUrl: "http://localhost:11434",
  model: "embeddinggemma",
});

const result = await provider.embed({
  input: "An AI Gateway routes requests to different language model providers.",
});

console.log("Model:", result.model);
console.log("Dimensions:", result.embeddings[0].length);
console.log("First 10 values:", result.embeddings[0].slice(0, 10));
console.log("Duration:", result.durationMs.toFixed(2), "ms");
