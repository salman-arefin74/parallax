export type Embedding = number[];

export interface EmbedRequest {
  input: string | string[];
}

export interface EmbedResponse {
  embeddings: Embedding[];
  model: string;
  durationMs: number;
}

export interface EmbeddingProvider {
  embed(request: EmbedRequest): Promise<EmbedResponse>;
}
