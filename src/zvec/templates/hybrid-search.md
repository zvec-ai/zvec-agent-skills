# Hybrid Search

Combine vector similarity and structured filtering for precise search.

## Overview

Hybrid search is suitable for e-commerce, content platforms, and other scenarios:
- Vector part: understands semantics, finds similar content
- Filter part: precisely filters by price, category, status, etc.

## Create Schema with Filter Fields

{{CODE:hybrid-schema}}

## Hybrid Search Example

{{CODE:hybrid-query}}

## Complex Filter Conditions

{{CODE:complex-filter}}

## Performance Optimization

1. **Create indexes for filter fields**: Use `InvertIndexParam`
2. **Range query optimization**: Enable `enable_range_optimization` for numeric range fields
3. **Set topk appropriately**: Get more candidates first, then filter

## Complete Example

{{CODE:hybrid-complete}}
