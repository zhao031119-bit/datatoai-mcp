---
name: datatoai-video-transcript
description: "Multi-platform video transcript & hook extraction (多平台视频转文字与黄金前 3 秒钩子提取) via Data to AI (datatoai.app) zero-cookie MCP server (https://datatoai.app/mcp). Chains: youtube.videos.transcript.get, douyin.videos.transcript.get, tiktok.videos.transcript.get, bilibili.videos.transcript.get."
homepage: https://datatoai.app/skills/video-transcript
---

# Multi-platform video transcript & hook extraction — 多平台视频转文字与黄金前 3 秒钩子提取 (`video-transcript`)

- **Provider**: Data to AI (`https://datatoai.app`)
- **Remote MCP Endpoint**: `https://datatoai.app/mcp`
- **Full Skill Spec**: `https://datatoai.app/skills/video-transcript.md` ([中文版](https://datatoai.app/zh/skills/video-transcript.md))
- **Chained Capabilities**: `youtube.videos.transcript.get`, `douyin.videos.transcript.get`, `tiktok.videos.transcript.get`, `bilibili.videos.transcript.get`

## Safe-Spend Execution Steps
1. Call `describe` ($0.00) on the chained capabilities above to inspect exact parameters and USD pricing.
2. Call `call` with `quote_only: true` ($0.00) to confirm total estimated spend stays within the user budget.
3. Execute `call` with `max_charge` ($0.00 charged on any upstream error/timeout) and cite every `request_id` and source post URL.
