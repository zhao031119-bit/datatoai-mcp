---
name: datatoai-search-index-pulse
description: "Ocean Engine, WeChat & RedNote search index (巨量算数 × 微信指数 × 小红书词热度对比) via Data to AI (datatoai.app) zero-cookie MCP server (https://datatoai.app/mcp). Chains: douyin.index.keywords.history, douyin.index.brands.metrics, wechat.index.keywords.history, xiaohongshu.pgy.keywords.history."
homepage: https://datatoai.app/skills/search-index-pulse
---

# Ocean Engine, WeChat & RedNote search index — 巨量算数 × 微信指数 × 小红书词热度对比 (`search-index-pulse`)

- **Provider**: Data to AI (`https://datatoai.app`)
- **Remote MCP Endpoint**: `https://datatoai.app/mcp`
- **Full Skill Spec**: `https://datatoai.app/skills/search-index-pulse.md` ([中文版](https://datatoai.app/zh/skills/search-index-pulse.md))
- **Chained Capabilities**: `douyin.index.keywords.history`, `douyin.index.brands.metrics`, `wechat.index.keywords.history`, `xiaohongshu.pgy.keywords.history`

## Safe-Spend Execution Steps
1. Call `describe` ($0.00) on the chained capabilities above to inspect exact parameters and USD pricing.
2. Call `call` with `quote_only: true` ($0.00) to confirm total estimated spend stays within the user budget.
3. Execute `call` with `max_charge` ($0.00 charged on any upstream error/timeout) and cite every `request_id` and source post URL.
