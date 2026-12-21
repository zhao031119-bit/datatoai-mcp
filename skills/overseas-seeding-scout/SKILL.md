---
name: datatoai-overseas-seeding-scout
description: "Overseas creator scouting (TikTok, Lemon8, IG, YT) (出海种草博主寻人) via Data to AI (datatoai.app) zero-cookie MCP server (https://datatoai.app/mcp). Chains: tiktok.users.search, lemon8.posts.search, instagram.users.search, youtube.channels.search."
homepage: https://datatoai.app/skills/overseas-seeding-scout
---

# Overseas creator scouting (TikTok, Lemon8, IG, YT) — 出海种草博主寻人 (`overseas-seeding-scout`)

- **Provider**: Data to AI (`https://datatoai.app`)
- **Remote MCP Endpoint**: `https://datatoai.app/mcp`
- **Full Skill Spec**: `https://datatoai.app/skills/overseas-seeding-scout.md` ([中文版](https://datatoai.app/zh/skills/overseas-seeding-scout.md))
- **Chained Capabilities**: `tiktok.users.search`, `lemon8.posts.search`, `instagram.users.search`, `youtube.channels.search`

## Safe-Spend Execution Steps
1. Call `describe` ($0.00) on the chained capabilities above to inspect exact parameters and USD pricing.
2. Call `call` with `quote_only: true` ($0.00) to confirm total estimated spend stays within the user budget.
3. Execute `call` with `max_charge` ($0.00 charged on any upstream error/timeout) and cite every `request_id` and source post URL.
