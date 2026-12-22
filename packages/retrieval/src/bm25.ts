import type { Chunk } from "@parallax/core";

export interface BM25Result {
  chunk: Chunk;
  score: number;
}

interface SearchDocument {
  chunk: Chunk;
  tokens: string[];
  termFrequencies: Map<string, number>;
  length: number;
}

interface SearchCollection {
  documents: SearchDocument[];
  averageDocumentLength: number;
  documentFrequency: Map<string, number>;
}

function tokenize(text: string): string[] {
  return text.toLowerCase().match(/\b[a-z0-9]+\b/g) ?? [];
}

function prepareDocuments(chunks: Chunk[]): SearchDocument[] {
  return chunks.map((chunk) => {
    const tokens = tokenize(chunk.content);
    const termFrequencies = new Map<string, number>();

    for (const token of tokens) {
      termFrequencies.set(token, (termFrequencies.get(token) ?? 0) + 1);
    }

    return {
      chunk,
      tokens,
      termFrequencies,
      length: tokens.length,
    };
  });
}

function prepareCollection(chunks: Chunk[]): SearchCollection {
  const documents = prepareDocuments(chunks);
  const documentFrequency = new Map<string, number>();

  for (const document of documents) {
    // Count each term once per document, regardless of frequency.
    const uniqueTerms = new Set(document.tokens);

    for (const term of uniqueTerms) {
      documentFrequency.set(term, (documentFrequency.get(term) ?? 0) + 1);
    }
  }

  const totalLength = documents.reduce(
    (sum, document) => sum + document.length,
    0
  );

  return {
    documents,
    averageDocumentLength:
      documents.length > 0 ? totalLength / documents.length : 0,
    documentFrequency,
  };
}

function calculateIDF(term: string, collection: SearchCollection): number {
  const totalDocuments = collection.documents.length;
  const documentFrequency = collection.documentFrequency.get(term) ?? 0;

  return Math.log(
    1 + (totalDocuments - documentFrequency + 0.5) / (documentFrequency + 0.5)
  );
}

const K1 = 1.5;
const B = 0.75;

function scoreDocument(
  queryTerms: string[],
  document: SearchDocument,
  collection: SearchCollection
): number {
  let score = 0;

  for (const term of queryTerms) {
    const termFrequency = document.termFrequencies.get(term) ?? 0;

    if (termFrequency === 0) {
      continue;
    }

    const idf = calculateIDF(term, collection);

    const lengthNormalization =
      1 - B + B * (document.length / collection.averageDocumentLength);

    const termScore =
      idf *
      ((termFrequency * (K1 + 1)) / (termFrequency + K1 * lengthNormalization));

    score += termScore;
  }

  return score;
}

export function searchBM25(
  query: string,
  chunks: Chunk[],
  topK = 5
): BM25Result[] {
  if (!Number.isInteger(topK) || topK <= 0) {
    throw new Error("topK must be a positive integer.");
  }

  const queryTerms = [...new Set(tokenize(query))];

  if (queryTerms.length === 0 || chunks.length === 0) {
    return [];
  }

  const collection = prepareCollection(chunks);

  if (collection.averageDocumentLength === 0) {
    return [];
  }

  return collection.documents
    .map((document) => ({
      chunk: document.chunk,
      score: scoreDocument(queryTerms, document, collection),
    }))
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}
