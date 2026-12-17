* Added embedding layer
* Installed embeddinggemma via ollama
* Embedding is basically converting texts into its numerical representation
* Different models might output different numbers for same text
* Embedding is used to measure similarity between two different sentences
* When we create embedding of two different sentences, we put it in a vector map to see where they stand based on similarity
* Then we also convert the user question into embeddings and compare them with the trained embedding we have to give a good response
* This is called semantic search
* If we didn't convert it to numerical vectors, and used to answer questions by matching keywords, that would have been keyword search
* Semantic search + Keyword search = hybrid search
* Cosine similarity is sometimes used to measure similarity between two vectors
Similarity (a,b) = (a.b)/(|a|.|b|)

* We created a seperate embedding provider abstraction layer, and implemented code to fetch embeddings from the model when we send sentences as input (or chunks)