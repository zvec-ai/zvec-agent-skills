# RAG System

Build a RAG (Retrieval-Augmented Generation) document retrieval system based on Zvec.

## Overview

RAG systems combine vector retrieval and LLM generation to improve answer accuracy. Zvec serves as the vector storage layer, responsible for:
- Storing document chunks and embedding vectors
- Fast retrieval of relevant documents
- Supporting semantic similarity search

## Create RAG Collection

{{CODE:rag-schema}}

## Generate Embeddings

{{CODE:rag-embedding}}

## Add Documents

{{CODE:rag-add-doc}}

## Retrieve Relevant Documents

{{CODE:rag-retrieve}}

## Complete Example

{{CODE:rag-complete}}

## Best Practices

1. **Document Chunking**: Split long documents into appropriately sized chunks (recommended 500-1000 characters)
2. **Overlap Handling**: Keep some overlap between adjacent chunks to avoid information loss
3. **Metadata Storage**: Save document source, page number, etc. for traceability
4. **Batch Operations**: Use batch insert to improve efficiency
5. **Regular Optimization**: Call `optimize()` after large batch writes
