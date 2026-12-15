export const config = {
  port: Number(process.env.PORT ?? 3000),
  llm: {
    baseUrl: process.env.OLLAMA_BASE_URL ?? "http://localhost:11434",
    model: process.env.LLM_MODEL ?? "qwen3.5:9b",
    timeoutMs: Number(process.env.LLM_TIMEOUT_MS ?? 60000),
  },
};
