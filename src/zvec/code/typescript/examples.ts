/**
 * Zvec TypeScript Code Examples
 * Contains all code snippets referenced by templates
 */

import {
  ZVecInitialize,
  ZVecLogLevel,
  ZVecCollectionSchema,
  ZVecFieldSchema,
  ZVecVectorSchema,
  ZVecDataType,
  ZVecHnswIndexParams,
  ZVecFlatIndexParams,
  ZVecIVFIndexParams,
  ZVecInvertIndexParams,
  ZVecMetricType,
  ZVecCreateAndOpen,
  ZVecOpen,
  ZVecHnswQueryParams,
  ZVecIVFQueryParams,
  ZVecAlterColumnOptions,
} from "@zvec/zvec";

// @snippet:installation
// npm install @zvec/zvec
// @end

// @snippet:create-collection
const schema = new ZVecCollectionSchema({
  name: "my_collection",
  fields: [
    new ZVecFieldSchema({ name: "title", dataType: ZVecDataType.STRING }),
    new ZVecFieldSchema({ name: "category", dataType: ZVecDataType.STRING }),
  ],
  vectors: [
    new ZVecVectorSchema({
      name: "embedding",
      dataType: ZVecDataType.VECTOR_FP32,
      dimension: 768,
      indexParams: new ZVecHnswIndexParams({
        metricType: ZVecMetricType.COSINE,
        M: 16,
        efConstruction: 100,
      }),
    }),
  ],
});

const collection = ZVecCreateAndOpen("./my_data", schema);
// @end

// @snippet:insert-data
const doc = {
  id: "doc_1",
  vectors: { embedding: new Array(768).fill(0.1) },
  fields: { title: "Hello World", category: "example" },
};
collection.upsertSync(doc);
// @end

// @snippet:basic-query
const results = collection.querySync({
  vectors: [{
    fieldName: "embedding",
    vector: new Array(768).fill(0.1),
  }],
  topk: 10,
});
// @end

// @snippet:open-collection
const existingCollection = ZVecOpen("./my_data");
// @end

// @snippet:collection-info
console.log(collection.schema);
console.log(collection.stats);
// @end

// @snippet:add-column
collection.addColumnSync({
  field: new ZVecFieldSchema({
    name: "new_field",
    dataType: ZVecDataType.STRING,
  }),
});
// @end

// @snippet:drop-column
collection.dropColumnSync("old_field");
// @end

// @snippet:create-index
collection.createIndexSync({
  fieldName: "category",
  indexParams: new ZVecInvertIndexParams(),
});
// @end

// @snippet:drop-index
collection.dropIndexSync("category");
// @end

// @snippet:maintenance
collection.optimizeSync();
collection.flushSync();
// @end

// @snippet:destroy-collection
collection.destroySync();
// @end

// @snippet:insert-single
const singleDoc = {
  id: "doc_1",
  vectors: { embedding: new Array(768).fill(0.1) },
  fields: { title: "Single Doc" },
};
collection.upsertSync(singleDoc);
// @end

// @snippet:insert-batch
const docs = [
  { id: "doc_1", vectors: { embedding: new Array(768).fill(0.1) }, fields: { title: "Doc 1" } },
  { id: "doc_2", vectors: { embedding: new Array(768).fill(0.2) }, fields: { title: "Doc 2" } },
  { id: "doc_3", vectors: { embedding: new Array(768).fill(0.3) }, fields: { title: "Doc 3" } },
];
collection.upsertSync(docs);
// @end

// @snippet:insert-sparse
const sparseDoc = {
  id: "doc_sparse",
  vectors: {
    sparse_vec: { 42: 1.25, 1337: 0.8, 2999: 0.63 },
  },
};
collection.upsertSync(sparseDoc);
// @end

// @snippet:upsert
const upsertDoc = {
  id: "doc_1",
  vectors: { embedding: new Array(768).fill(0.2) },
  fields: { title: "Updated Title" },
};
collection.upsertSync(upsertDoc);
// @end

// @snippet:fetch-by-id
const fetchedDoc = collection.fetchSync("doc_1");
// @end

// @snippet:vector-query
const vectorResults = collection.querySync({
  vectors: [{
    fieldName: "embedding",
    vector: new Array(768).fill(0.1),
  }],
  topk: 10,
});
// @end

// @snippet:filter-query
const filterResults = collection.querySync({
  filter: "category == 'example' AND title LIKE 'Hello%'",
  topk: 50,
});
// @end

// @snippet:update
collection.updateSync({
  ids: "doc_1",
  vectors: { embedding: new Array(768).fill(0.5) },
  fields: { title: "New Title" },
});
// @end

// @snippet:delete-by-id
collection.deleteSync({ ids: "doc_1" });
collection.deleteSync({ ids: ["doc_1", "doc_2", "doc_3"] });
// @end

// @snippet:delete-by-filter
collection.deleteByFilterSync("category == 'obsolete'");
// @end

// @snippet:single-vector-search
const singleVectorResults = collection.querySync({
  vectors: [{
    fieldName: "embedding",
    vector: new Array(768).fill(0.1),
    params: new ZVecHnswQueryParams({ ef: 100 }),
  }],
  topk: 10,
});
// @end

// @snippet:multi-vector-search
const multiVectorResults = collection.querySync({
  vectors: [
    { fieldName: "image_vec", vector: new Array(512).fill(0.1) },
    { fieldName: "text_vec", vector: new Array(768).fill(0.2) },
  ],
  topk: 50,
});
// @end

// @snippet:hybrid-search
const hybridResults = collection.querySync({
  vectors: [{
    fieldName: "embedding",
    vector: new Array(768).fill(0.1),
  }],
  filter: "price >= 100 AND price <= 500 AND in_stock == true",
  topk: 10,
});
// @end

// @snippet:weighted-rerank
const weightedResults = collection.querySync({
  vectors: [
    { fieldName: "image_vec", vector: new Array(512).fill(0.1) },
    { fieldName: "text_vec", vector: new Array(768).fill(0.2) },
  ],
  reranker: {
    type: "weighted",
    topn: 10,
    metric: ZVecMetricType.COSINE,
    weights: { image_vec: 0.7, text_vec: 0.3 },
  },
});
// @end

// @snippet:rrf-rerank
const rrfResults = collection.querySync({
  vectors: [
    { fieldName: "vec1", vector: new Array(768).fill(0.1) },
    { fieldName: "vec2", vector: new Array(768).fill(0.2) },
  ],
  reranker: {
    type: "rrf",
    topn: 10,
    rankConstant: 60,
  },
});
// @end

// @snippet:filter-syntax
// Comparison
"price == 100"
"price != 100"
"price > 100"
"price >= 100"
"price < 100"
"price <= 100"

// Range
"price BETWEEN 10 AND 100"

// Logical operations
"price < 100 AND category == 'book'"
"category == 'book' OR category == 'movie'"
"NOT deleted"

// Array contains
"'tag1' IN tags"

// String matching
"title LIKE 'Python%'"

// Null check
"description IS NULL"
"description IS NOT NULL"
// @end

// @snippet:rag-schema
const ragSchema = new ZVecCollectionSchema({
  name: "rag_docs",
  fields: [
    new ZVecFieldSchema({ name: "content", dataType: ZVecDataType.STRING }),
    new ZVecFieldSchema({ name: "source", dataType: ZVecDataType.STRING }),
    new ZVecFieldSchema({ name: "chunk_id", dataType: ZVecDataType.INT32 }),
  ],
  vectors: [
    new ZVecVectorSchema({
      name: "embedding",
      dataType: ZVecDataType.VECTOR_FP32,
      dimension: 1536,
      indexParams: new ZVecHnswIndexParams({
        metricType: ZVecMetricType.COSINE,
        M: 16,
        efConstruction: 200,
      }),
    }),
  ],
});
const ragCollection = ZVecCreateAndOpen("./rag_collection", ragSchema);
// @end

// @snippet:rag-embedding
// Use OpenAI API to generate embeddings
async function getEmbedding(text: string): Promise<number[]> {
  const response = await fetch("https://api.openai.com/v1/embeddings", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      input: text,
      model: "text-embedding-3-small",
    }),
  });
  const data = await response.json();
  return data.data[0].embedding;
}
// @end

// @snippet:rag-add-doc
async function addDocumentChunk(content: string, source: string, chunkId: number) {
  const embedding = await getEmbedding(content);
  const doc = {
    id: `${source}_${chunkId}`,
    vectors: { embedding },
    fields: { content, source, chunk_id: chunkId },
  };
  ragCollection.upsertSync(doc);
}
// @end

// @snippet:rag-retrieve
async function retrieveRelevantDocs(query: string, topk: number = 5) {
  const queryVec = await getEmbedding(query);
  return ragCollection.querySync({
    vectors: [{ fieldName: "embedding", vector: queryVec }],
    topk,
    outputFields: ["content", "source"],
  });
}
// @end

// @snippet:rag-complete
// Complete RAG system example
import { ZVecCreateAndOpen, ZVecCollectionSchema, ZVecFieldSchema, ZVecVectorSchema, ZVecDataType, ZVecHnswIndexParams, ZVecMetricType } from "@zvec/zvec";

const fullRagSchema = new ZVecCollectionSchema({
  name: "rag_docs",
  fields: [
    new ZVecFieldSchema({ name: "content", dataType: ZVecDataType.STRING }),
    new ZVecFieldSchema({ name: "source", dataType: ZVecDataType.STRING }),
  ],
  vectors: [
    new ZVecVectorSchema({
      name: "embedding",
      dataType: ZVecDataType.VECTOR_FP32,
      dimension: 1536,
      indexParams: new ZVecHnswIndexParams({
        metricType: ZVecMetricType.COSINE,
      }),
    }),
  ],
});
const fullRagCollection = ZVecCreateAndOpen("./rag", fullRagSchema);

async function addDoc(content: string, source: string) {
  const embedding = await getEmbedding(content);
  fullRagCollection.upsertSync({
    id: source,
    vectors: { embedding },
    fields: { content, source },
  });
}

async function search(query: string, topk: number = 3) {
  const queryVec = await getEmbedding(query);
  return fullRagCollection.querySync({
    vectors: [{ fieldName: "embedding", vector: queryVec }],
    topk,
    outputFields: ["content", "source"],
  });
}
// @end

// @snippet:hybrid-schema
const hybridSchema = new ZVecCollectionSchema({
  name: "products",
  fields: [
    new ZVecFieldSchema({ name: "name", dataType: ZVecDataType.STRING }),
    new ZVecFieldSchema({ name: "category", dataType: ZVecDataType.STRING }),
    new ZVecFieldSchema({
      name: "price",
      dataType: ZVecDataType.INT32,
      indexParams: new ZVecInvertIndexParams({ enableRangeOptimization: true }),
    }),
    new ZVecFieldSchema({
      name: "in_stock",
      dataType: ZVecDataType.BOOL,
      indexParams: new ZVecInvertIndexParams(),
    }),
  ],
  vectors: [
    new ZVecVectorSchema({
      name: "description_vec",
      dataType: ZVecDataType.VECTOR_FP32,
      dimension: 768,
      indexParams: new ZVecHnswIndexParams({
        metricType: ZVecMetricType.COSINE,
      }),
    }),
  ],
});
const productCollection = ZVecCreateAndOpen("./products", hybridSchema);
// @end

// @snippet:hybrid-query
const hybridQueryResults = productCollection.querySync({
  vectors: [{
    fieldName: "description_vec",
    vector: new Array(768).fill(0.1),
  }],
  filter: "price >= 100 AND price <= 500 AND in_stock == true",
  topk: 10,
});
// @end

// @snippet:complex-filter
// Multiple conditions
const complexFilter = "category == 'electronics' AND price BETWEEN 100 AND 500 AND in_stock == true";

// Using OR
const orFilter = "category == 'book' OR category == 'movie'";

// Using NOT
const notFilter = "NOT discontinued";

// Array contains
const arrayFilter = "'sale' IN tags";

// String matching
const likeFilter = "name LIKE 'iPhone%'";
// @end

// @snippet:hybrid-complete
import { ZVecCreateAndOpen, ZVecCollectionSchema, ZVecFieldSchema, ZVecVectorSchema, ZVecDataType, ZVecHnswIndexParams, ZVecInvertIndexParams, ZVecMetricType } from "@zvec/zvec";

const fullHybridSchema = new ZVecCollectionSchema({
  name: "products",
  fields: [
    new ZVecFieldSchema({ name: "name", dataType: ZVecDataType.STRING }),
    new ZVecFieldSchema({ name: "category", dataType: ZVecDataType.STRING }),
    new ZVecFieldSchema({
      name: "price",
      dataType: ZVecDataType.INT32,
      indexParams: new ZVecInvertIndexParams({ enableRangeOptimization: true }),
    }),
    new ZVecFieldSchema({
      name: "in_stock",
      dataType: ZVecDataType.BOOL,
      indexParams: new ZVecInvertIndexParams(),
    }),
  ],
  vectors: [
    new ZVecVectorSchema({
      name: "description_vec",
      dataType: ZVecDataType.VECTOR_FP32,
      dimension: 768,
      indexParams: new ZVecHnswIndexParams({
        metricType: ZVecMetricType.COSINE,
      }),
    }),
  ],
});
const fullProductCollection = ZVecCreateAndOpen("./products", fullHybridSchema);

function searchProducts(
  queryVector: number[],
  minPrice: number = 0,
  maxPrice: number = 10000,
  inStockOnly: boolean = true,
  topk: number = 10
) {
  const filters: string[] = [`price >= ${minPrice}`, `price <= ${maxPrice}`];
  if (inStockOnly) {
    filters.push("in_stock == true");
  }
  const filterStr = filters.join(" AND ");
  
  return fullProductCollection.querySync({
    vectors: [{
      fieldName: "description_vec",
      vector: queryVector,
    }],
    filter: filterStr,
    topk,
  });
}
// @end

// @snippet:multimodal-schema
const multimodalSchema = new ZVecCollectionSchema({
  name: "multimodal_items",
  fields: [
    new ZVecFieldSchema({ name: "title", dataType: ZVecDataType.STRING }),
    new ZVecFieldSchema({ name: "description", dataType: ZVecDataType.STRING }),
  ],
  vectors: [
    new ZVecVectorSchema({
      name: "image_vec",
      dataType: ZVecDataType.VECTOR_FP32,
      dimension: 512,
      indexParams: new ZVecHnswIndexParams({
        metricType: ZVecMetricType.COSINE,
        M: 16,
      }),
    }),
    new ZVecVectorSchema({
      name: "text_vec",
      dataType: ZVecDataType.VECTOR_FP32,
      dimension: 768,
      indexParams: new ZVecHnswIndexParams({
        metricType: ZVecMetricType.COSINE,
        M: 16,
      }),
    }),
  ],
});
const multimodalCollection = ZVecCreateAndOpen("./multimodal", multimodalSchema);
// @end

// @snippet:multimodal-insert
const items = [
  {
    id: "item_1",
    vectors: {
      image_vec: new Array(512).fill(0.1),
      text_vec: new Array(768).fill(0.2),
    },
    fields: {
      title: "Red Dress",
      description: "Elegant red evening dress",
    },
  },
];
multimodalCollection.upsertSync(items);
// @end

// @snippet:image-search
const imageResults = multimodalCollection.querySync({
  vectors: [{ fieldName: "image_vec", vector: new Array(512).fill(0.1) }],
  topk: 10,
});
// @end

// @snippet:text-search
const textResults = multimodalCollection.querySync({
  vectors: [{ fieldName: "text_vec", vector: new Array(768).fill(0.2) }],
  topk: 10,
});
// @end

// @snippet:joint-search
const jointResults = multimodalCollection.querySync({
  vectors: [
    { fieldName: "image_vec", vector: new Array(512).fill(0.1) },
    { fieldName: "text_vec", vector: new Array(768).fill(0.2) },
  ],
  reranker: {
    type: "weighted",
    topn: 10,
    metric: ZVecMetricType.COSINE,
    weights: { image_vec: 0.5, text_vec: 0.5 },
  },
});
// @end

// @snippet:weight-tuning
// Image dominant
const imageWeights = { image_vec: 0.7, text_vec: 0.3 };

// Text dominant
const textWeights = { image_vec: 0.3, text_vec: 0.7 };

// Balanced
const balancedWeights = { image_vec: 0.5, text_vec: 0.5 };
// @end

// @snippet:multimodal-complete
import { ZVecCreateAndOpen, ZVecCollectionSchema, ZVecFieldSchema, ZVecVectorSchema, ZVecDataType, ZVecHnswIndexParams, ZVecMetricType } from "@zvec/zvec";

const fullMultimodalSchema = new ZVecCollectionSchema({
  name: "multimodal_items",
  fields: [
    new ZVecFieldSchema({ name: "title", dataType: ZVecDataType.STRING }),
  ],
  vectors: [
    new ZVecVectorSchema({
      name: "image_vec",
      dataType: ZVecDataType.VECTOR_FP32,
      dimension: 512,
      indexParams: new ZVecHnswIndexParams({
        metricType: ZVecMetricType.COSINE,
      }),
    }),
    new ZVecVectorSchema({
      name: "text_vec",
      dataType: ZVecDataType.VECTOR_FP32,
      dimension: 768,
      indexParams: new ZVecHnswIndexParams({
        metricType: ZVecMetricType.COSINE,
      }),
    }),
  ],
});
const fullMultimodalCollection = ZVecCreateAndOpen("./multimodal", fullMultimodalSchema);

function multimodalSearch(
  imageVector?: number[],
  textVector?: number[],
  imageWeight: number = 0.5,
  textWeight: number = 0.5,
  topn: number = 10
) {
  const vectors: Array<{ fieldName: string; vector: number[] }> = [];
  const weights: Record<string, number> = {};
  
  if (imageVector) {
    vectors.push({ fieldName: "image_vec", vector: imageVector });
    weights.image_vec = imageWeight;
  }
  
  if (textVector) {
    vectors.push({ fieldName: "text_vec", vector: textVector });
    weights.text_vec = textWeight;
  }
  
  if (vectors.length === 0) {
    throw new Error("At least one vector must be provided");
  }
  
  return fullMultimodalCollection.querySync({
    vectors,
    reranker: {
      type: "weighted",
      topn,
      metric: ZVecMetricType.COSINE,
      weights,
    },
  });
}
// @end
