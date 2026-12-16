* Created a document interface to define a document contract
* Created a basic document loader which takes file path and retrieves text from it
* Currently it only supports txt, md files. Will do pdf parsing later
* Verified it works (also tested missing file, empty file and unsupported file)

Important concept regarding document ingestion:
* A document represents the original source.
* A chunk represents a smaller section of that document.
* An embedding represents a numerical representation of text.