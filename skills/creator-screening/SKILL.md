---
name: datatoai-creator-screening
description: "Xingtu & Pugongying creator rate screening (星图 × 蒲公英达人比价筛选) via Data to AI (datatoai.app) zero-cookie MCP server (https://datatoai.app/mcp). Chains: douyin.xingtu.creators.search, douyin.xingtu.creators.rates.get, xiaohongshu.pgy.creators.search, xiaohongshu.pgy.creators.costs.metrics."
homepage: https://datatoai.app/skills/creator-screening
---

# Xingtu & Pugongying creator rate screening — 星图 × 蒲公英达人比价筛选 (`creator-screening`)

- **Provider**: Data to AI (`https://datatoai.app`)
- **Remote MCP Endpoint**: `https://datatoai.app/mcp`
- **Full Skill Spec**: `https://datatoai.app/skills/creator-screening.md` ([中文版](https://datatoai.app/zh/skills/creator-screening.md))
- **Chained Capabilities**: `douyin.xingtu.creators.search`, `douyin.xingtu.creators.rates.get`, `xiaohongshu.pgy.creators.search`, `xiaohongshu.pgy.creators.costs.metrics`

## Safe-Spend Execution Steps
1. Call `describe` ($0.00) on the chained capabilities above to inspect exact parameters and USD pricing.
2. Call `call` with `quote_only: true` ($0.00) to confirm total estimated spend stays within the user budget.
3. Execute `call` with `max_charge` ($0.00 charged on any upstream error/timeout) and cite every `request_id` and source post URL.
