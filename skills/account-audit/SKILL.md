---
name: datatoai-account-audit
description: "Account growth & health audit (账号增长与互动体检) via Data to AI (datatoai.app) zero-cookie MCP server (https://datatoai.app/mcp). Chains: douyin.users.get, douyin.users.history, tiktok.users.get, youtube.channels.get."
homepage: https://datatoai.app/skills/account-audit
---

# Account growth & health audit — 账号增长与互动体检 (`account-audit`)

- **Provider**: Data to AI (`https://datatoai.app`)
- **Remote MCP Endpoint**: `https://datatoai.app/mcp`
- **Full Skill Spec**: `https://datatoai.app/skills/account-audit.md` ([中文版](https://datatoai.app/zh/skills/account-audit.md))
- **Chained Capabilities**: `douyin.users.get`, `douyin.users.history`, `tiktok.users.get`, `youtube.channels.get`

## Safe-Spend Execution Steps
1. Call `describe` ($0.00) on the chained capabilities above to inspect exact parameters and USD pricing.
2. Call `call` with `quote_only: true` ($0.00) to confirm total estimated spend stays within the user budget.
3. Execute `call` with `max_charge` ($0.00 charged on any upstream error/timeout) and cite every `request_id` and source post URL.
