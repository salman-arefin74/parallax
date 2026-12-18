import { OllamaEmbeddingProvider } from "./src/index.js";

const provider = new OllamaEmbeddingProvider({
  baseUrl: "http://localhost:11434",
  model: "embeddinggemma",
});

const inputs = [
  "An AI Gateway routes requests to different language model providers.",
  "An API Gateway handles authentication, authorization, and rate limiting.",
  "Vector databases store numerical representations of text.",
];

const result = await provider.embed({
  input: inputs,
});

console.log("Model:", result.model);
console.log("Input count:", inputs.length);
console.log("Embedding count:", result.embeddings.length);
console.log(
  "Dimensions:",
  result.embeddings.map((embedding) => embedding.length)
);
console.log("Duration:", result.durationMs.toFixed(2), "ms");

console.log(
  "All vectors valid:",
  result.embeddings.every(
    (embedding) => embedding.length === 768 && embedding.every(Number.isFinite)
  )
);
