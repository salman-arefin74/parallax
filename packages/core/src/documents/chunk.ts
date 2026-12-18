export interface Chunk {
  id: string;
  documentId: string;
  content: string;
  index: number;
  startChar: number;
  endChar: number;
}

export interface EmbeddedChunk {
  chunk: Chunk;
  embedding: number[];
}
