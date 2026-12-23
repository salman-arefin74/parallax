Implemented Reciprocal Rank Fusion algorithm to implement hybrid search combining the ranks given by the semantic search and keyword search to provide better results.

Reciprocal Rank Fusion (RRF)
RRF solves this by combining the positions of results rather than their raw scores.

The formula:
\[
RRF(d)=\sum_{r\in R}\frac{1}{k+rank_r(d)}
\]

Where:
- \(d\): a document or chunk.
- \(R\): the collection of ranking systems.
- \(rank_r(d)\): the position of the chunk in a ranking.
- \(k\): a constant, commonly 60.

For our implementation, we'll use k = 60.