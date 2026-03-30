# Zvec Data Model

## Overview

Zvec is an in-process vector database using a document-oriented data model. Core concepts include Collection, Document, and Schema.

## Collection

Collection is a container for storing, organizing, and querying data, similar to a table in relational databases.

### Characteristics

- Each Collection has an independent Schema defining its structure
- Each Collection is independently persisted in a dedicated directory on disk
- Cross-Collection queries (Join/Union) are not supported
- Can be created and deleted at any time

### Best Practices

- Create separate Collections for different business scenarios
- Partition Collections by data isolation requirements (e.g., by user, tenant)
- Collection names should be descriptive

## Document

Document is the basic unit of data storage, similar to a row in a relational table.

### Structure

```
Document
├── id: string (unique identifier)
├── vectors: { [name]: vector }
│   ├── dense vector: float[]
│   └── sparse vector: { [index]: float }
└── fields: { [name]: scalar }
    ├── string
    ├── bool
    ├── int32/64, uint32/64
    ├── float/double
    └── array types
```

### ID Rules

- Must be string type
- Unique within the Collection
- Cannot be changed after insertion
- Meaningful naming is recommended (e.g., `user_123`)

## Schema

Schema defines the structure of a Collection, including scalar fields and vector fields.

### Dynamic Schema

- Scalar fields can be added or removed at any time
- New vector fields can be added at any time
- Existing data automatically adapts to Schema changes

### Strong Type System

Each field must declare a DataType:

**Scalar Types:**
- `STRING`, `BOOL`
- `INT32`, `INT64`, `UINT32`, `UINT64`
- `FLOAT`, `DOUBLE`
- Array types: `ARRAY_STRING`, `ARRAY_BOOL`, `ARRAY_INT32`, etc.

**Vector Types:**
- `VECTOR_FP16`, `VECTOR_FP32`, `VECTOR_INT8` (dense vectors)
- `SPARSE_VECTOR_FP32`, `SPARSE_VECTOR_FP16` (sparse vectors)

## Vector Types in Detail

### Dense Vector

- Fixed-length real-valued embeddings
- Each dimension carries semantic information
- Example: `[0.012, -0.034, 0.005, ..., 0.018]` (384-dim)
- Suitable for: semantic understanding, context capture, similarity calculation

### Sparse Vector

- High-dimensional representation with only a few non-zero dimensions
- Example: `{42: 1.25, 1337: 0.8, 2999: 0.63}`
- Only stores non-zero dimensions, saving storage space
- Suitable for: keyword matching, BM25 scoring

## Index Types

### FLAT (Brute Force Search)

- Calculates distance between query vector and all document vectors
- Returns exact results
- Suitable for: small scale data (<100k), requiring 100% accuracy

### HNSW (Approximate Nearest Neighbor)

- Graph-based approximate search algorithm
- Balances speed and accuracy
- Suitable for: large scale data (recommended default)

**Key Parameters:**
- `M`: maximum connections per node (default 16, larger = higher accuracy)
- `efConstruction`: search depth during build (default 100)
- `ef`: search depth during query (larger = higher accuracy)

### IVF (Inverted File Index)

- Divides vector space into multiple clusters
- Only searches nearest clusters during query
- Suitable for: very large scale data, memory-constrained scenarios

**Key Parameters:**
- `nlist`: number of cluster centers
- `nprobe`: number of clusters to search during query

## Distance Metrics

- **COSINE**: Cosine similarity (most commonly used, suitable for semantic search)
- **IP**: Inner Product (suitable for sparse vectors)
- **L2**: Euclidean distance

## Data Persistence

- Collection data is persisted in the specified disk directory
- Supports flush to disk at any time
- Collection can be reopened after process restart
