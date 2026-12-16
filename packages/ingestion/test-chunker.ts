import { chunkDocument, loadTextDocument } from "./src/index.js";

const document = await loadTextDocument("evaluation/datasets/ai-gateway.md");

const chunks = chunkDocument(document, {
  chunkSize: 150,
  chunkOverlap: 30,
});

console.log(`Document: ${document.filename}`);
console.log(`Original length: ${document.content.length}`);
console.log(`Total chunks: ${chunks.length}`);

for (const chunk of chunks) {
  console.log("\n------------------------------");
  console.log(`Chunk index: ${chunk.index}`);
  console.log(`Document ID matches: ${chunk.documentId === document.id}`);
  console.log(`Character range: ${chunk.startChar}-${chunk.endChar}`);
  console.log(`Chunk length: ${chunk.content.length}`);
  console.log(chunk.content);
}
