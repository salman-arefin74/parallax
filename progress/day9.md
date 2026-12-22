* Implemented bm25 algorithm for keyword searching the document and replying with proper answer.
* What bm25 search does:
1. Tokenizes the query.
2. Removes duplicate query terms.
3. Prepares the document collection and calculates its statistics.
4. Scores every document using BM25.
5. Removes documents with no matching terms.
6. Sorts by relevance and returns the top K results.

Tokenizing means, taking each word of a sentence/chunk and converting it to an array
It prepares the documents with the chunk content, tokens, term frequencies and length
It then calculates the IDF and scores the document
The difference is that IDF measures how important a query term is across the entire collection, while document scoring measures how relevant an individual chunk is to the query.

IDF (Inverse Document Frequency) asks:
How rare is this word across all our chunks?
Our formula:
Math.log(1 + (totalDocuments - documentFrequency + 0.5) / (documentFrequency + 0.5));

Then it scores the document with:
- IDF: How informative is each matching term?
- TF: How frequently does the term appear in this particular chunk?
- Document length: Is the chunk unusually long compared with the collection?

Finally it uses the score to return top K results