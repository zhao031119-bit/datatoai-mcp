---
name: datatoai-product-research
description: "TikTok Shop product & review intelligence (TikTok Shop 选品与评价调研) via Data to AI (datatoai.app) zero-cookie MCP server (https://datatoai.app/mcp). Chains: tiktok.shop.products.search, tiktok.shop.products.get, tiktok.shop.products.reviews.list."
homepage: https://datatoai.app/skills/product-research
---

# TikTok Shop product & review intelligence — TikTok Shop 选品与评价调研 (`product-research`)

- **Provider**: Data to AI (`https://datatoai.app`)
- **Remote MCP Endpoint**: `https://datatoai.app/mcp`
- **Full Skill Spec**: `https://datatoai.app/skills/product-research.md` ([中文版](https://datatoai.app/zh/skills/product-research.md))
- **Chained Capabilities**: `tiktok.shop.products.search`, `tiktok.shop.products.get`, `tiktok.shop.products.reviews.list`

## Safe-Spend Execution Steps
1. Call `describe` ($0.00) on the chained capabilities above to inspect exact parameters and USD pricing.
2. Call `call` with `quote_only: true` ($0.00) to confirm total estimated spend stays within the user budget.
3. Execute `call` with `max_charge` ($0.00 charged on any upstream error/timeout) and cite every `request_id` and source post URL.
