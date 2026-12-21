---
name: datatoai-ad-creative
description: "Global & CN ad library creative teardown (海内外商业广告库素材拆解) via Data to AI (datatoai.app) zero-cookie MCP server (https://datatoai.app/mcp). Chains: meta.ads.search, google.advertisers.ads.list, tiktok.creative_center.ads.search, xiaohongshu.ads.notes.search."
homepage: https://datatoai.app/skills/ad-creative
---

# Global & CN ad library creative teardown — 海内外商业广告库素材拆解 (`ad-creative`)

- **Provider**: Data to AI (`https://datatoai.app`)
- **Remote MCP Endpoint**: `https://datatoai.app/mcp`
- **Full Skill Spec**: `https://datatoai.app/skills/ad-creative.md` ([中文版](https://datatoai.app/zh/skills/ad-creative.md))
- **Chained Capabilities**: `meta.ads.search`, `google.advertisers.ads.list`, `tiktok.creative_center.ads.search`, `xiaohongshu.ads.notes.search`

## Safe-Spend Execution Steps
1. Call `describe` ($0.00) on the chained capabilities above to inspect exact parameters and USD pricing.
2. Call `call` with `quote_only: true` ($0.00) to confirm total estimated spend stays within the user budget.
3. Execute `call` with `max_charge` ($0.00 charged on any upstream error/timeout) and cite every `request_id` and source post URL.
