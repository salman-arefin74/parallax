import { OllamaEmbeddingProvider } from "@parallax/llm";

import { cosineSimilarity } from "./src/index.js";

const provider = new OllamaEmbeddingProvider({
  baseUrl: "http://localhost:11434",
  model: "embeddinggemma",
});

const sentences = [
  "An AI Gateway routes requests to different language model providers.",
  "A model gateway directs inference traffic to various providers.",
  "I enjoy eating pizza with my family.",
];

const result = await provider.embed({
  input: sentences,
});

const [gatewayA, gatewayB, pizza] = result.embeddings;

console.log("Model:", result.model);
console.log("Vector dimensions:", gatewayA.length);

console.log(
  "\nGateway sentence vs similar sentence:",
  cosineSimilarity(gatewayA, gatewayB).toFixed(4)
);

console.log(
  "Gateway sentence vs unrelated sentence:",
  cosineSimilarity(gatewayA, pizza).toFixed(4)
);

console.log(
  "Similar gateway sentence vs unrelated sentence:",
  cosineSimilarity(gatewayB, pizza).toFixed(4)
);
