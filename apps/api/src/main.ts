import { OllamaProvider } from "@parallax/llm";

const llm = new OllamaProvider({
  baseUrl: "http://localhost:11434",
  model: "qwen3.5:9b",
});

async function main() {
  try {
    const response = await llm.generate({
      prompt: "Explain what an API Gateway does in three sentences.",
      systemPrompt: "You are a concise technical assistant.",
      temperature: 0.3,
      maxTokens: 200,
    });

    console.log("\nParallax Response: \n");
    console.log(response.content);

    console.log("\nMetrics: \n");
    console.log({
      model: response.model,
      usage: response.usage,
      durationMs: response.durationMs,
    });
  } catch (error) {
    console.error("LLM request failed:", error);
    process.exitCode = 1;
  }
}

await main();