* Added Dockerfile to create our Postgres database
* Why database?
Now we have to chunk the document and embed them every time we run a query, we need to store it in database first time so that we can fetch it from there.
* Ran an initial schema and created database tables for document, chunk and embeds. Also their connection.

Document (one-to-one) -> chunks (one-to-many) -> embedddings (one to many)

`documents`: Original source metadata and identity.
One record per ingested document.
```
id, source, filename, mime_type, created_at
```

`chunks`: Extracted text segments belonging to a document.
Multiple records per document.
```
id, document_id, content, chunk_index, start_char, end_char
```

`embeddings`: Numerical representations associated with chunks.
One or more embedding versions per chunk, if we later support model migrations.
```
id, chunk_id, model, dimensions, vector
```