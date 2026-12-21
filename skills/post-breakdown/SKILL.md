---
name: datatoai-post-breakdown
description: "Viral post & note breakdown (单条爆款内容拆解) via Data to AI (datatoai.app) zero-cookie MCP server (https://datatoai.app/mcp). Chains: douyin.videos.get, xiaohongshu.notes.get, tiktok.videos.get, lemon8.posts.get."
homepage: https://datatoai.app/skills/post-breakdown
---

# Viral post & note breakdown — 单条爆款内容拆解 (`post-breakdown`)

- **Provider**: Data to AI (`https://datatoai.app`)
- **Remote MCP Endpoint**: `https://datatoai.app/mcp`
- **Full Skill Spec**: `https://datatoai.app/skills/post-breakdown.md` ([中文版](https://datatoai.app/zh/skills/post-breakdown.md))
- **Chained Capabilities**: `douyin.videos.get`, `xiaohongshu.notes.get`, `tiktok.videos.get`, `lemon8.posts.get`

## Safe-Spend Execution Steps
1. Call `describe` ($0.00) on the chained capabilities above to inspect exact parameters and USD pricing.
2. Call `call` with `quote_only: true` ($0.00) to confirm total estimated spend stays within the user budget.
3. Execute `call` with `max_charge` ($0.00 charged on any upstream error/timeout) and cite every `request_id` and source post URL.
