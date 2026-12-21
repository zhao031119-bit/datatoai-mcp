---
name: datatoai-comment-insight
description: "Comment & sentiment research (评论与口碑洞察) via Data to AI (datatoai.app) zero-cookie MCP server (https://datatoai.app/mcp). Chains: douyin.videos.comments.list, xiaohongshu.notes.comments.list, tiktok.videos.comments.list, bilibili.videos.comments.list."
homepage: https://datatoai.app/skills/comment-insight
---

# Comment & sentiment research — 评论与口碑洞察 (`comment-insight`)

- **Provider**: Data to AI (`https://datatoai.app`)
- **Remote MCP Endpoint**: `https://datatoai.app/mcp`
- **Full Skill Spec**: `https://datatoai.app/skills/comment-insight.md` ([中文版](https://datatoai.app/zh/skills/comment-insight.md))
- **Chained Capabilities**: `douyin.videos.comments.list`, `xiaohongshu.notes.comments.list`, `tiktok.videos.comments.list`, `bilibili.videos.comments.list`

## Safe-Spend Execution Steps
1. Call `describe` ($0.00) on the chained capabilities above to inspect exact parameters and USD pricing.
2. Call `call` with `quote_only: true` ($0.00) to confirm total estimated spend stays within the user budget.
3. Execute `call` with `max_charge` ($0.00 charged on any upstream error/timeout) and cite every `request_id` and source post URL.
