import {
  chunkDocument,
  chunkDocumentByParagraphs,
  loadTextDocument,
} from "./src/index.js";

const document = await loadTextDocument("evaluation/datasets/ai-gateway.md");

const options = {
  chunkSize: 150,
  chunkOverlap: 30,
};

const fixedChunks = chunkDocument(document, options);
const paragraphChunks = chunkDocumentByParagraphs(document, options);

function printChunks(strategy: string, chunks: typeof fixedChunks): void {
  console.log(`\n========== ${strategy} ==========`);
  console.log(`Total chunks: ${chunks.length}`);

  for (const chunk of chunks) {
    console.log(`\nChunk ${chunk.index}`);
    console.log(`Length: ${chunk.content.length}`);
    console.log(chunk.content);
  }
}

printChunks("FIXED-SIZE CHUNKING", fixedChunks);
printChunks("PARAGRAPH-AWARE CHUNKING", paragraphChunks);

for (const [name, chunks] of [
  ["Fixed-size", fixedChunks],
  ["Paragraph-aware", paragraphChunks],
] as const) {
  console.log(`\n========== ${name} VALIDATION ==========`);

  console.log(
    "All chunks within limit:",
    chunks.every((chunk) => chunk.content.length <= 150),
  );

  console.log(
    "All document IDs match:",
    chunks.every((chunk) => chunk.documentId === document.id),
  );

  console.log(
    "All source offsets match:",
    chunks.every(
      (chunk) =>
        chunk.content ===
        document.content.slice(chunk.startChar, chunk.endChar),
    ),
  );

  console.log(
    "All indexes are sequential:",
    chunks.every((chunk, index) => chunk.index === index),
  );
}