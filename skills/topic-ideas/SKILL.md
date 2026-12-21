---
name: datatoai-topic-ideas
description: "Real-time trend boards & topic radar (全网实时热榜与选题雷达) via Data to AI (datatoai.app) zero-cookie MCP server (https://datatoai.app/mcp). Chains: douyin.trends.list, weibo.trends.list, xiaohongshu.trends.list, toutiao.trends.list, zhihu.trends.list, x.trends.list."
homepage: https://datatoai.app/skills/topic-ideas
---

# Real-time trend boards & topic radar — 全网实时热榜与选题雷达 (`topic-ideas`)

- **Provider**: Data to AI (`https://datatoai.app`)
- **Remote MCP Endpoint**: `https://datatoai.app/mcp`
- **Full Skill Spec**: `https://datatoai.app/skills/topic-ideas.md` ([中文版](https://datatoai.app/zh/skills/topic-ideas.md))
- **Chained Capabilities**: `douyin.trends.list`, `weibo.trends.list`, `xiaohongshu.trends.list`, `toutiao.trends.list`, `zhihu.trends.list`, `x.trends.list`

## Safe-Spend Execution Steps
1. Call `describe` ($0.00) on the chained capabilities above to inspect exact parameters and USD pricing.
2. Call `call` with `quote_only: true` ($0.00) to confirm total estimated spend stays within the user budget.
3. Execute `call` with `max_charge` ($0.00 charged on any upstream error/timeout) and cite every `request_id` and source post URL.
