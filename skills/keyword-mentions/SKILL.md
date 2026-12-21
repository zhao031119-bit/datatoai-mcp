---
name: datatoai-keyword-mentions
description: "Cross-platform keyword share of voice (跨平台关键词声量对比) via Data to AI (datatoai.app) zero-cookie MCP server (https://datatoai.app/mcp). Chains: douyin.videos.search, xiaohongshu.notes.search, tiktok.videos.search, youtube.videos.search."
homepage: https://datatoai.app/skills/keyword-mentions
---

# Cross-platform keyword share of voice — 跨平台关键词声量对比 (`keyword-mentions`)

- **Provider**: Data to AI (`https://datatoai.app`)
- **Remote MCP Endpoint**: `https://datatoai.app/mcp`
- **Full Skill Spec**: `https://datatoai.app/skills/keyword-mentions.md` ([中文版](https://datatoai.app/zh/skills/keyword-mentions.md))
- **Chained Capabilities**: `douyin.videos.search`, `xiaohongshu.notes.search`, `tiktok.videos.search`, `youtube.videos.search`

## Safe-Spend Execution Steps
1. Call `describe` ($0.00) on the chained capabilities above to inspect exact parameters and USD pricing.
2. Call `call` with `quote_only: true` ($0.00) to confirm total estimated spend stays within the user budget.
3. Execute `call` with `max_charge` ($0.00 charged on any upstream error/timeout) and cite every `request_id` and source post URL.
