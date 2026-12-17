import type {
  EmbedRequest,
  EmbedResponse,
  EmbeddingProvider,
} from "./embedding-types.js";

interface OllamaEmbedResponse {
  model: string;
  embeddings: number[][];
  total_duration?: number;
}

export interface OllamaEmbeddingProviderConfig {
  baseUrl: string;
  model: string;
  timeoutMs?: number;
}

export class OllamaEmbeddingProvider implements EmbeddingProvider {
  private readonly baseUrl: string;
  private readonly model: string;
  private readonly timeoutMs: number;

  constructor(config: OllamaEmbeddingProviderConfig) {
    this.baseUrl = config.baseUrl.replace(/\/+$/, "");
    this.model = config.model;
    this.timeoutMs = config.timeoutMs ?? 60000;
  }

  async embed(request: EmbedRequest): Promise<EmbedResponse> {
    const startTime = performance.now();

    if (!request.input.trim()) {
      throw new Error("Embedding input cannot be empty.");
    }

    const response = await fetch(`${this.baseUrl}/api/embed`, {
      signal: AbortSignal.timeout(this.timeoutMs),
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: this.model,
        input: request.input,
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();

      throw new Error(
        `Ollama embedding request failed (${response.status}): ${errorBody}`
      );
    }

    const data = (await response.json()) as OllamaEmbedResponse;

    if (
      !Array.isArray(data.embeddings) ||
      data.embeddings.length !== 1 ||
      !Array.isArray(data.embeddings[0]) ||
      data.embeddings[0].length === 0 ||
      !data.embeddings[0].every(Number.isFinite)
    ) {
      throw new Error("Ollama returned an invalid embedding response.");
    }

    return {
      embeddings: data.embeddings,
      model: data.model,
      durationMs: data.total_duration
        ? data.total_duration / 1000000
        : performance.now() - startTime,
    };
  }
}
