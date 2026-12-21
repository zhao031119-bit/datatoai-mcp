---
name: datatoai-brand-reputation-monitor
description: "Cross-platform brand PR & crisis monitor (全网品牌舆情与公关巡检) via Data to AI (datatoai.app) zero-cookie MCP server (https://datatoai.app/mcp). Chains: weibo.posts.search, xiaohongshu.notes.search, zhihu.posts.search, toutiao.articles.search, x.posts.search."
homepage: https://datatoai.app/skills/brand-reputation-monitor
---

# Cross-platform brand PR & crisis monitor — 全网品牌舆情与公关巡检 (`brand-reputation-monitor`)

- **Provider**: Data to AI (`https://datatoai.app`)
- **Remote MCP Endpoint**: `https://datatoai.app/mcp`
- **Full Skill Spec**: `https://datatoai.app/skills/brand-reputation-monitor.md` ([中文版](https://datatoai.app/zh/skills/brand-reputation-monitor.md))
- **Chained Capabilities**: `weibo.posts.search`, `xiaohongshu.notes.search`, `zhihu.posts.search`, `toutiao.articles.search`, `x.posts.search`

## Safe-Spend Execution Steps
1. Call `describe` ($0.00) on the chained capabilities above to inspect exact parameters and USD pricing.
2. Call `call` with `quote_only: true` ($0.00) to confirm total estimated spend stays within the user budget.
3. Execute `call` with `max_charge` ($0.00 charged on any upstream error/timeout) and cite every `request_id` and source post URL.
