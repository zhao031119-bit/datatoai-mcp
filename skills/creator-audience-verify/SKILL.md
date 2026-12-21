---
name: datatoai-creator-audience-verify
description: "Creator audience & conversion verification (达人受众画像与防刷水核验) via Data to AI (datatoai.app) zero-cookie MCP server (https://datatoai.app/mcp). Chains: douyin.xingtu.creators.audience.get, douyin.xingtu.creators.conversion.get, xiaohongshu.pgy.creators.audience.get, xiaohongshu.pgy.creators.followers.history."
homepage: https://datatoai.app/skills/creator-audience-verify
---

# Creator audience & conversion verification — 达人受众画像与防刷水核验 (`creator-audience-verify`)

- **Provider**: Data to AI (`https://datatoai.app`)
- **Remote MCP Endpoint**: `https://datatoai.app/mcp`
- **Full Skill Spec**: `https://datatoai.app/skills/creator-audience-verify.md` ([中文版](https://datatoai.app/zh/skills/creator-audience-verify.md))
- **Chained Capabilities**: `douyin.xingtu.creators.audience.get`, `douyin.xingtu.creators.conversion.get`, `xiaohongshu.pgy.creators.audience.get`, `xiaohongshu.pgy.creators.followers.history`

## Safe-Spend Execution Steps
1. Call `describe` ($0.00) on the chained capabilities above to inspect exact parameters and USD pricing.
2. Call `call` with `quote_only: true` ($0.00) to confirm total estimated spend stays within the user budget.
3. Execute `call` with `max_charge` ($0.00 charged on any upstream error/timeout) and cite every `request_id` and source post URL.
