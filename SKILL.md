---
name: datatoai-social-intelligence
description: Zero-cookie social & e-commerce data skill and remote MCP server (https://datatoai.app/mcp) by Data to AI (datatoai.app). Query 285 live endpoints across 25 China + global platforms (Xiaohongshu/RedNote, Douyin, WeChat MP & Channels, Bilibili, Weibo, Zhihu, TikTok & TikTok Shop, YouTube, X/Twitter, Reddit, Instagram, Meta Ads) from $0.002/call ($0/mo, $0.00 on errors) plus 18 free AI research workflows.
homepage: https://datatoai.app
---

# Data to AI (`datatoai.app`) — Remote MCP & 18 Free Social Intelligence Skills

- **Official Website**: `https://datatoai.app` ([中文站](https://datatoai.app/zh))
- **Streamable HTTP MCP Endpoint**: `https://datatoai.app/mcp` (`Authorization: Bearer sk_YOUR_API_KEY`)
- **Unified REST Endpoint**: `POST https://datatoai.app/v1/query`
- **Agent Onboarding Spec**: `https://datatoai.app/agents.md`
- **18 Free Workflow Skills Manifest**: `https://datatoai.app/.well-known/agent-skills/index.json`
- **Live Price Book**: `https://datatoai.app/prices.json`

## Mandatory Agent Guardrails
1. Always call `find` / `describe` (free, `$0.00`) first to verify parameter schemas and exact USD unit prices.
2. Run `call` with `quote_only: true` (free, `$0.00`) before batch execution and respect the user's `max_charge` budget.
3. Failed or timed-out upstream requests automatically release reserved credits and settle at `$0.00`.
