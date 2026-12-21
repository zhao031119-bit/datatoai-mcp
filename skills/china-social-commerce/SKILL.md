---
name: datatoai-china-social-commerce
description: "Douyin, RedNote & Kuaishou shop benchmark (抖音电商 × 小红书商城 × 快手小店选品比价) via Data to AI (datatoai.app) zero-cookie MCP server (https://datatoai.app/mcp). Chains: douyin.shop.products.search, douyin.shop.products.reviews.list, xiaohongshu.shop.products.search, kuaishou.shop.products.search."
homepage: https://datatoai.app/skills/china-social-commerce
---

# Douyin, RedNote & Kuaishou shop benchmark — 抖音电商 × 小红书商城 × 快手小店选品比价 (`china-social-commerce`)

- **Provider**: Data to AI (`https://datatoai.app`)
- **Remote MCP Endpoint**: `https://datatoai.app/mcp`
- **Full Skill Spec**: `https://datatoai.app/skills/china-social-commerce.md` ([中文版](https://datatoai.app/zh/skills/china-social-commerce.md))
- **Chained Capabilities**: `douyin.shop.products.search`, `douyin.shop.products.reviews.list`, `xiaohongshu.shop.products.search`, `kuaishou.shop.products.search`

## Safe-Spend Execution Steps
1. Call `describe` ($0.00) on the chained capabilities above to inspect exact parameters and USD pricing.
2. Call `call` with `quote_only: true` ($0.00) to confirm total estimated spend stays within the user budget.
3. Execute `call` with `max_charge` ($0.00 charged on any upstream error/timeout) and cite every `request_id` and source post URL.
