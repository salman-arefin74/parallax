CREATE EXTENSION IF NOT EXISTS vector;

-- Original source documents.
CREATE TABLE documents (
    id UUID PRIMARY KEY,
    source TEXT NOT NULL,
    filename TEXT NOT NULL,
    content TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE chunks (
    id UUID PRIMARY KEY,
    document_id UUID NOT NULL
        REFERENCES documents(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    chunk_index INTEGER NOT NULL,
    start_char INTEGER NOT NULL,
    end_char INTEGER NOT NULL,

    CONSTRAINT chunks_document_index_unique
        UNIQUE (document_id, chunk_index),

    CONSTRAINT chunks_valid_offsets
        CHECK (start_char >= 0 AND end_char > start_char)
);

CREATE TABLE embeddings (
    id UUID PRIMARY KEY,
    chunk_id UUID NOT NULL
        REFERENCES chunks(id) ON DELETE CASCADE,
    model TEXT NOT NULL,
    dimensions INTEGER NOT NULL,
    embedding VECTOR(768) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT embeddings_model_chunk_unique
        UNIQUE (chunk_id, model),

    CONSTRAINT embeddings_valid_dimensions
        CHECK (dimensions = 768)
);

CREATE INDEX chunks_document_id_idx
    ON chunks(document_id);

CREATE INDEX embeddings_vector_idx
    ON embeddings
    USING hnsw (embedding vector_cosine_ops);