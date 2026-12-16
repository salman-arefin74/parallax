import { loadTextDocument } from "./src/text-loader.js";

const testCases = [
  "evaluation/datasets/ai-gateway.md",
  "evaluation/datasets/empty.txt",
  "evaluation/datasets/unsupported.csv",
  "evaluation/datasets/missing.txt",
];

for (const filePath of testCases) {
  try {
    const document = await loadTextDocument(filePath);

    console.log(`SUCCESS: ${document.filename}`);
  } catch (error) {
    console.log(
      `FAILED: ${filePath} ->`,
      error instanceof Error ? error.message : error,
    );
  }
}