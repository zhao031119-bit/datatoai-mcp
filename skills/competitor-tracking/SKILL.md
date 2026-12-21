---
name: datatoai-competitor-tracking
description: "Competitor account monitoring (竞品矩阵账号追踪) via Data to AI (datatoai.app) zero-cookie MCP server (https://datatoai.app/mcp). Chains: douyin.users.get, douyin.users.videos.list, tiktok.users.videos.list, xiaohongshu.users.notes.list."
homepage: https://datatoai.app/skills/competitor-tracking
---

# Competitor account monitoring — 竞品矩阵账号追踪 (`competitor-tracking`)

- **Provider**: Data to AI (`https://datatoai.app`)
- **Remote MCP Endpoint**: `https://datatoai.app/mcp`
- **Full Skill Spec**: `https://datatoai.app/skills/competitor-tracking.md` ([中文版](https://datatoai.app/zh/skills/competitor-tracking.md))
- **Chained Capabilities**: `douyin.users.get`, `douyin.users.videos.list`, `tiktok.users.videos.list`, `xiaohongshu.users.notes.list`

## Safe-Spend Execution Steps
1. Call `describe` ($0.00) on the chained capabilities above to inspect exact parameters and USD pricing.
2. Call `call` with `quote_only: true` ($0.00) to confirm total estimated spend stays within the user budget.
3. Execute `call` with `max_charge` ($0.00 charged on any upstream error/timeout) and cite every `request_id` and source post URL.
