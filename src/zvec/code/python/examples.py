#!/usr/bin/env python3
"""
Zvec Python Code Examples
Contains all code snippets referenced by templates
"""

import zvec

# @snippet:installation
# pip install zvec
# @end

# @snippet:create-collection
schema = zvec.CollectionSchema(
    name="my_collection",
    fields=[
        zvec.FieldSchema(name="title", data_type=zvec.DataType.STRING),
        zvec.FieldSchema(name="category", data_type=zvec.DataType.STRING),
    ],
    vectors=[
        zvec.VectorSchema(
            name="embedding",
            data_type=zvec.DataType.VECTOR_FP32,
            dimension=768,
            index_param=zvec.HnswIndexParam(
                metric_type=zvec.MetricType.COSINE,
                M=16,
                ef_construction=100,
            ),
        ),
    ],
)

collection = zvec.create_and_open("./my_data", schema)
# @end

# @snippet:insert-data
doc = zvec.Doc(
    id="doc_1",
    vectors={"embedding": [0.1] * 768},
    fields={"title": "Hello World", "category": "example"},
)
collection.upsert(doc)
# @end

# @snippet:basic-query
results = collection.query(
    vectors=zvec.VectorQuery(
        field_name="embedding",
        vector=[0.1] * 768,
    ),
    topk=10,
)
# @end

# @snippet:open-collection
collection = zvec.open("./my_data")
# @end

# @snippet:collection-info
print(collection.schema)
print(collection.stats)
# @end

# @snippet:add-column
collection.add_column(
    field=zvec.FieldSchema(
        name="new_field",
        data_type=zvec.DataType.STRING,
    )
)
# @end

# @snippet:drop-column
collection.drop_column("old_field")
# @end

# @snippet:create-index
collection.create_index(
    field_name="category",
    index_param=zvec.InvertIndexParam(),
)
# @end

# @snippet:drop-index
collection.drop_index("category")
# @end

# @snippet:maintenance
collection.optimize()
collection.flush()
# @end

# @snippet:destroy-collection
collection.destroy()
# @end

# @snippet:insert-single
doc = zvec.Doc(
    id="doc_1",
    vectors={"embedding": [0.1] * 768},
    fields={"title": "Single Doc"},
)
collection.insert(doc)
# @end

# @snippet:insert-batch
docs = [
    zvec.Doc(id="doc_1", vectors={"embedding": [0.1] * 768}, fields={"title": "Doc 1"}),
    zvec.Doc(id="doc_2", vectors={"embedding": [0.2] * 768}, fields={"title": "Doc 2"}),
    zvec.Doc(id="doc_3", vectors={"embedding": [0.3] * 768}, fields={"title": "Doc 3"}),
]
collection.insert(docs)
# @end

# @snippet:insert-sparse
doc = zvec.Doc(
    id="doc_sparse",
    vectors={
        "sparse_vec": {
            42: 1.25,
            1337: 0.8,
            2999: 0.63,
        }
    },
)
collection.upsert(doc)
# @end

# @snippet:upsert
doc = zvec.Doc(
    id="doc_1",
    vectors={"embedding": [0.2] * 768},
    fields={"title": "Updated Title"},
)
collection.upsert(doc)
# @end

# @snippet:fetch-by-id
doc = collection.fetch("doc_1")
# @end

# @snippet:vector-query
results = collection.query(
    vectors=zvec.VectorQuery(
        field_name="embedding",
        vector=[0.1] * 768,
    ),
    topk=10,
)
# @end

# @snippet:filter-query
results = collection.query(
    filter="category == 'example' AND title LIKE 'Hello%'",
    topk=50,
)
# @end

# @snippet:update
collection.update(
    ids="doc_1",
    vectors={"embedding": [0.5] * 768},
    fields={"title": "New Title"},
)
# @end

# @snippet:delete-by-id
collection.delete(ids="doc_1")
collection.delete(ids=["doc_1", "doc_2", "doc_3"])
# @end

# @snippet:delete-by-filter
collection.delete_by_filter(filter="category == 'obsolete'")
# @end

# @snippet:single-vector-search
results = collection.query(
    vectors=zvec.VectorQuery(
        field_name="embedding",
        vector=[0.1] * 768,
        param=zvec.HnswQueryParam(ef=100),
    ),
    topk=10,
)
# @end

# @snippet:multi-vector-search
results = collection.query(
    vectors=[
        zvec.VectorQuery(field_name="image_vec", vector=[0.1] * 512),
        zvec.VectorQuery(field_name="text_vec", vector=[0.2] * 768),
    ],
    topk=50,
)
# @end

# @snippet:hybrid-search
results = collection.query(
    vectors=zvec.VectorQuery(
        field_name="embedding",
        vector=[0.1] * 768,
    ),
    filter="price >= 100 AND price <= 500 AND in_stock == true",
    topk=10,
)
# @end

# @snippet:weighted-rerank
results = collection.query(
    vectors=[
        zvec.VectorQuery(field_name="image_vec", vector=[0.1] * 512),
        zvec.VectorQuery(field_name="text_vec", vector=[0.2] * 768),
    ],
    reranker=zvec.WeightedReRanker(
        topn=10,
        metric=zvec.MetricType.COSINE,
        weights={"image_vec": 0.7, "text_vec": 0.3},
    ),
)
# @end

# @snippet:rrf-rerank
results = collection.query(
    vectors=[
        zvec.VectorQuery(field_name="vec1", vector=[0.1] * 768),
        zvec.VectorQuery(field_name="vec2", vector=[0.2] * 768),
    ],
    reranker=zvec.RRFReRanker(
        topn=10,
        rank_constant=60,
    ),
)
# @end

# @snippet:filter-syntax
# Comparison
"price == 100"
"price != 100"
"price > 100"
"price >= 100"
"price < 100"
"price <= 100"

# Range
"price BETWEEN 10 AND 100"

# Logical operations
"price < 100 AND category == 'book'"
"category == 'book' OR category == 'movie'"
"NOT deleted"

# Array contains
"'tag1' IN tags"

# String matching
"title LIKE 'Python%'"

# Null check
"description IS NULL"
"description IS NOT NULL"
# @end

# @snippet:rag-schema
schema = zvec.CollectionSchema(
    name="rag_docs",
    fields=[
        zvec.FieldSchema(name="content", data_type=zvec.DataType.STRING),
        zvec.FieldSchema(name="source", data_type=zvec.DataType.STRING),
        zvec.FieldSchema(name="chunk_id", data_type=zvec.DataType.INT32),
    ],
    vectors=[
        zvec.VectorSchema(
            name="embedding",
            data_type=zvec.DataType.VECTOR_FP32,
            dimension=1536,
            index_param=zvec.HnswIndexParam(
                metric_type=zvec.MetricType.COSINE,
                M=16,
                ef_construction=200,
            ),
        ),
    ],
)
collection = zvec.create_and_open("./rag_collection", schema)
# @end

# @snippet:rag-embedding
from openai import OpenAI

client = OpenAI()

def get_embedding(text: str) -> list:
    response = client.embeddings.create(
        input=text,
        model="text-embedding-3-small"
    )
    return response.data[0].embedding
# @end

# @snippet:rag-add-doc
def add_document_chunk(content: str, source: str, chunk_id: int):
    embedding = get_embedding(content)
    doc = zvec.Doc(
        id=f"{source}_{chunk_id}",
        vectors={"embedding": embedding},
        fields={
            "content": content,
            "source": source,
            "chunk_id": chunk_id,
        },
    )
    collection.upsert(doc)
# @end

# @snippet:rag-retrieve
def retrieve_relevant_docs(query: str, topk: int = 5):
    query_vec = get_embedding(query)
    results = collection.query(
        vectors=zvec.VectorQuery(
            field_name="embedding",
            vector=query_vec,
        ),
        topk=topk,
        output_fields=["content", "source"],
    )
    return results
# @end

# @snippet:rag-complete
# Complete RAG system example
import zvec
from openai import OpenAI

client = OpenAI()

# Create Collection
schema = zvec.CollectionSchema(
    name="rag_docs",
    fields=[
        zvec.FieldSchema(name="content", data_type=zvec.DataType.STRING),
        zvec.FieldSchema(name="source", data_type=zvec.DataType.STRING),
    ],
    vectors=[
        zvec.VectorSchema(
            name="embedding",
            data_type=zvec.DataType.VECTOR_FP32,
            dimension=1536,
            index_param=zvec.HnswIndexParam(
                metric_type=zvec.MetricType.COSINE,
            ),
        ),
    ],
)
collection = zvec.create_and_open("./rag", schema)

# Add documents
def add_doc(content: str, source: str):
    response = client.embeddings.create(
        input=content, model="text-embedding-3-small"
    )
    embedding = response.data[0].embedding
    doc = zvec.Doc(
        id=source,
        vectors={"embedding": embedding},
        fields={"content": content, "source": source},
    )
    collection.upsert(doc)

# Search
def search(query: str, topk: int = 3):
    response = client.embeddings.create(
        input=query, model="text-embedding-3-small"
    )
    query_vec = response.data[0].embedding
    return collection.query(
        vectors=zvec.VectorQuery(
            field_name="embedding", vector=query_vec
        ),
        topk=topk,
        output_fields=["content", "source"],
    )
# @end

# @snippet:hybrid-schema
schema = zvec.CollectionSchema(
    name="products",
    fields=[
        zvec.FieldSchema(name="name", data_type=zvec.DataType.STRING),
        zvec.FieldSchema(name="category", data_type=zvec.DataType.STRING),
        zvec.FieldSchema(
            name="price",
            data_type=zvec.DataType.INT32,
            index_param=zvec.InvertIndexParam(enable_range_optimization=True),
        ),
        zvec.FieldSchema(
            name="in_stock",
            data_type=zvec.DataType.BOOL,
            index_param=zvec.InvertIndexParam(),
        ),
    ],
    vectors=[
        zvec.VectorSchema(
            name="description_vec",
            data_type=zvec.DataType.VECTOR_FP32,
            dimension=768,
            index_param=zvec.HnswIndexParam(
                metric_type=zvec.MetricType.COSINE,
            ),
        ),
    ],
)
collection = zvec.create_and_open("./products", schema)
# @end

# @snippet:hybrid-query
results = collection.query(
    vectors=zvec.VectorQuery(
        field_name="description_vec",
        vector=query_vector,
    ),
    filter="price >= 100 AND price <= 500 AND in_stock == true",
    topk=10,
)
# @end

# @snippet:complex-filter
# Multiple conditions
filter_str = "category == 'electronics' AND price BETWEEN 100 AND 500 AND in_stock == true"

# Using OR
filter_str = "category == 'book' OR category == 'movie'"

# Using NOT
filter_str = "NOT discontinued"

# Array contains
filter_str = "'sale' IN tags"

# String matching
filter_str = "name LIKE 'iPhone%'"
# @end

# @snippet:hybrid-complete
import zvec

schema = zvec.CollectionSchema(
    name="products",
    fields=[
        zvec.FieldSchema(name="name", data_type=zvec.DataType.STRING),
        zvec.FieldSchema(name="category", data_type=zvec.DataType.STRING),
        zvec.FieldSchema(
            name="price",
            data_type=zvec.DataType.INT32,
            index_param=zvec.InvertIndexParam(enable_range_optimization=True),
        ),
        zvec.FieldSchema(
            name="in_stock",
            data_type=zvec.DataType.BOOL,
            index_param=zvec.InvertIndexParam(),
        ),
    ],
    vectors=[
        zvec.VectorSchema(
            name="description_vec",
            data_type=zvec.DataType.VECTOR_FP32,
            dimension=768,
            index_param=zvec.HnswIndexParam(
                metric_type=zvec.MetricType.COSINE,
            ),
        ),
    ],
)
collection = zvec.create_and_open("./products", schema)

def search_products(
    query_vector: list,
    min_price: int = 0,
    max_price: int = 10000,
    in_stock_only: bool = True,
    topk: int = 10
):
    filters = [f"price >= {min_price}", f"price <= {max_price}"]
    if in_stock_only:
        filters.append("in_stock == true")
    filter_str = " AND ".join(filters)
    
    return collection.query(
        vectors=zvec.VectorQuery(
            field_name="description_vec",
            vector=query_vector,
        ),
        filter=filter_str,
        topk=topk,
    )
# @end

# @snippet:multimodal-schema
schema = zvec.CollectionSchema(
    name="multimodal_items",
    fields=[
        zvec.FieldSchema(name="title", data_type=zvec.DataType.STRING),
        zvec.FieldSchema(name="description", data_type=zvec.DataType.STRING),
    ],
    vectors=[
        zvec.VectorSchema(
            name="image_vec",
            data_type=zvec.DataType.VECTOR_FP32,
            dimension=512,
            index_param=zvec.HnswIndexParam(
                metric_type=zvec.MetricType.COSINE,
                M=16,
            ),
        ),
        zvec.VectorSchema(
            name="text_vec",
            data_type=zvec.DataType.VECTOR_FP32,
            dimension=768,
            index_param=zvec.HnswIndexParam(
                metric_type=zvec.MetricType.COSINE,
                M=16,
            ),
        ),
    ],
)
collection = zvec.create_and_open("./multimodal", schema)
# @end

# @snippet:multimodal-insert
items = [
    zvec.Doc(
        id="item_1",
        vectors={
            "image_vec": [0.1] * 512,
            "text_vec": [0.2] * 768,
        },
        fields={
            "title": "Red Dress",
            "description": "Elegant red evening dress",
        },
    ),
]
collection.upsert(items)
# @end

# @snippet:image-search
results = collection.query(
    vectors=zvec.VectorQuery(field_name="image_vec", vector=image_query),
    topk=10,
)
# @end

# @snippet:text-search
results = collection.query(
    vectors=zvec.VectorQuery(field_name="text_vec", vector=text_query),
    topk=10,
)
# @end

# @snippet:joint-search
results = collection.query(
    vectors=[
        zvec.VectorQuery(field_name="image_vec", vector=image_query),
        zvec.VectorQuery(field_name="text_vec", vector=text_query),
    ],
    reranker=zvec.WeightedReRanker(
        topn=10,
        metric=zvec.MetricType.COSINE,
        weights={"image_vec": 0.5, "text_vec": 0.5},
    ),
)
# @end

# @snippet:weight-tuning
# Image dominant
weights = {"image_vec": 0.7, "text_vec": 0.3}

# Text dominant
weights = {"image_vec": 0.3, "text_vec": 0.7}

# Balanced
weights = {"image_vec": 0.5, "text_vec": 0.5}
# @end

# @snippet:multimodal-complete
import zvec

schema = zvec.CollectionSchema(
    name="multimodal_items",
    fields=[
        zvec.FieldSchema(name="title", data_type=zvec.DataType.STRING),
    ],
    vectors=[
        zvec.VectorSchema(
            name="image_vec",
            data_type=zvec.DataType.VECTOR_FP32,
            dimension=512,
            index_param=zvec.HnswIndexParam(
                metric_type=zvec.MetricType.COSINE,
            ),
        ),
        zvec.VectorSchema(
            name="text_vec",
            data_type=zvec.DataType.VECTOR_FP32,
            dimension=768,
            index_param=zvec.HnswIndexParam(
                metric_type=zvec.MetricType.COSINE,
            ),
        ),
    ],
)
collection = zvec.create_and_open("./multimodal", schema)

def multimodal_search(
    image_vector: list = None,
    text_vector: list = None,
    image_weight: float = 0.5,
    text_weight: float = 0.5,
    topn: int = 10,
):
    vectors = []
    weights = {}
    
    if image_vector is not None:
        vectors.append(zvec.VectorQuery(
            field_name="image_vec", vector=image_vector
        ))
        weights["image_vec"] = image_weight
    
    if text_vector is not None:
        vectors.append(zvec.VectorQuery(
            field_name="text_vec", vector=text_vector
        ))
        weights["text_vec"] = text_weight
    
    if not vectors:
        raise ValueError("At least one vector must be provided")
    
    return collection.query(
        vectors=vectors,
        reranker=zvec.WeightedReRanker(
            topn=topn,
            metric=zvec.MetricType.COSINE,
            weights=weights,
        ),
    )
# @end
