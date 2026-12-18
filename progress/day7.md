* Embedding provider now accepts chunks or array of strings instead of a single string
* Fixed error handling when it comes to process chunks from documents
* Created a relation between the llm workspace and ingestion workspace
* Core contains types, ingestion takes the document and converts to chunks, llm uses the chunks to embed and also there is ollama provider for our actual llm
* We have to make sure our trainging and embedding and query embedding is same and compatible
* Tested the whole pipeline from ingesting the document to embedding the chunks