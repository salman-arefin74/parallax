* Implemented chunking of text of loaded document
* Did the chunking with sliding window algorithm
* Two options while chunking: 
1. Chunk size 
2. Chunk overlap
* Implemented two types of chunking:

- Fixed size chunking
* Don't care about semantic meaning. Start chunking at fixed size and overlap at fixed overlap
* For example 150 chunk size, 20 overlap: 
1. Three chunks: Chunk 1 (1-150), Chunk 2 (130-280), Chunk 3 (260-410)

- Paragraph chunking
* The fixed size chunking has a problem. It doesn't care about semantic meaning. Sometimes the cutoff of chunk might be from the middle of a paragraph and also sometimes the overlap might not make sense. 
* The chunk might start from the middle of a word in the middle of a sentence in the middle of a paragraph.

Fix:
* So I implemented paragraph chunking
* Keep the chunk size and overlap window. But make sure the entire paragraph is there.
* If the chunk size is 150 and paragraph size is 280, divide the paragraph into 2 chunks. Chunk 1 will be 150 characters of the paragraph, and chunk 2 will be the remaining 130 characters.
* If the chunk size is 150, and paragraph 1 and 2 is 100 and 30 characters each: Chunk 1 will have both paragraphs and if paragraph 3 is larger than remaiing chunk size, skip
* About overlap, we also want to keep an entire paragraph in the overlap.
* If the overlap window is 30 characters and the last paragraph of previous chunk is 20 characters, we take the entire paragraph and stop. If the last paragraph is more than 30 characters, we don't take any paragraph in overlap.
* If we can get multiple paragraphs within the overlap window, we take that.

* Implemented a compare chunk tester to compare both chunk mechanisms. We go with the paragraph chunking for future work. That is more efficient and makes sense.