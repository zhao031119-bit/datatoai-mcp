---
name: datatoai-negative-review-teardown
description: "Competitor 1–3★ review pain-point teardown (竞品差评痛点提炼) via Data to AI (datatoai.app) zero-cookie MCP server (https://datatoai.app/mcp). Chains: tiktok.shop.products.reviews.list, douyin.shop.products.reviews.list, xiaohongshu.shop.products.reviews.list."
homepage: https://datatoai.app/skills/negative-review-teardown
---

# Competitor 1–3★ review pain-point teardown — 竞品差评痛点提炼 (`negative-review-teardown`)

- **Provider**: Data to AI (`https://datatoai.app`)
- **Remote MCP Endpoint**: `https://datatoai.app/mcp`
- **Full Skill Spec**: `https://datatoai.app/skills/negative-review-teardown.md` ([中文版](https://datatoai.app/zh/skills/negative-review-teardown.md))
- **Chained Capabilities**: `tiktok.shop.products.reviews.list`, `douyin.shop.products.reviews.list`, `xiaohongshu.shop.products.reviews.list`

## Safe-Spend Execution Steps
1. Call `describe` ($0.00) on the chained capabilities above to inspect exact parameters and USD pricing.
2. Call `call` with `quote_only: true` ($0.00) to confirm total estimated spend stays within the user budget.
3. Execute `call` with `max_charge` ($0.00 charged on any upstream error/timeout) and cite every `request_id` and source post URL.
