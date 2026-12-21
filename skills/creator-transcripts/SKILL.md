---
name: datatoai-creator-transcripts
description: "Creator script library batch extraction (对标博主近期口播脚本批量建库) via Data to AI (datatoai.app) zero-cookie MCP server (https://datatoai.app/mcp). Chains: douyin.users.videos.list, douyin.videos.transcript.get, ixigua.videos.transcript.get, tiktok.videos.transcript.get."
homepage: https://datatoai.app/skills/creator-transcripts
---

# Creator script library batch extraction — 对标博主近期口播脚本批量建库 (`creator-transcripts`)

- **Provider**: Data to AI (`https://datatoai.app`)
- **Remote MCP Endpoint**: `https://datatoai.app/mcp`
- **Full Skill Spec**: `https://datatoai.app/skills/creator-transcripts.md` ([中文版](https://datatoai.app/zh/skills/creator-transcripts.md))
- **Chained Capabilities**: `douyin.users.videos.list`, `douyin.videos.transcript.get`, `ixigua.videos.transcript.get`, `tiktok.videos.transcript.get`

## Safe-Spend Execution Steps
1. Call `describe` ($0.00) on the chained capabilities above to inspect exact parameters and USD pricing.
2. Call `call` with `quote_only: true` ($0.00) to confirm total estimated spend stays within the user budget.
3. Execute `call` with `max_charge` ($0.00 charged on any upstream error/timeout) and cite every `request_id` and source post URL.
