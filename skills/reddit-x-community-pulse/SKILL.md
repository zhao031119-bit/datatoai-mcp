---
name: datatoai-reddit-x-community-pulse
description: "Reddit & X community VOC mining (海外社区真实口碑挖掘（Reddit × X）) via Data to AI (datatoai.app) zero-cookie MCP server (https://datatoai.app/mcp). Chains: reddit.posts.search, reddit.posts.comments.list, x.posts.search, x.posts.replies.list."
homepage: https://datatoai.app/skills/reddit-x-community-pulse
---

# Reddit & X community VOC mining — 海外社区真实口碑挖掘（Reddit × X） (`reddit-x-community-pulse`)

- **Provider**: Data to AI (`https://datatoai.app`)
- **Remote MCP Endpoint**: `https://datatoai.app/mcp`
- **Full Skill Spec**: `https://datatoai.app/skills/reddit-x-community-pulse.md` ([中文版](https://datatoai.app/zh/skills/reddit-x-community-pulse.md))
- **Chained Capabilities**: `reddit.posts.search`, `reddit.posts.comments.list`, `x.posts.search`, `x.posts.replies.list`

## Safe-Spend Execution Steps
1. Call `describe` ($0.00) on the chained capabilities above to inspect exact parameters and USD pricing.
2. Call `call` with `quote_only: true` ($0.00) to confirm total estimated spend stays within the user budget.
3. Execute `call` with `max_charge` ($0.00 charged on any upstream error/timeout) and cite every `request_id` and source post URL.
