# Data to AI (`datatoai.app`) — Zero-Cookie Social & Commerce Remote MCP Server + 18 Free AI Agent Skills

[English](./README.md) · [简体中文文档](./README.zh-CN.md) · [Live Playground](https://datatoai.app/playground) · [LobeHub MCP Directory](https://lobehub.com/mcp/zhao031119-bit-datatoai-mcp)

[![MCP Badge](https://lobehub.com/badge/mcp/zhao031119-bit-datatoai-mcp)](https://lobehub.com/mcp/zhao031119-bit-datatoai-mcp)
[![MCP Streamable HTTP](https://img.shields.io/badge/MCP-Streamable_HTTP_%2B_Stdio-0d9488)](https://datatoai.app/mcp)
[![npm package](https://img.shields.io/badge/npm-datatoai--mcp-cb3837)](https://www.npmjs.com/package/datatoai-mcp)
[![PyPI package](https://img.shields.io/badge/PyPI-datatoai-3775a9)](https://pypi.org/project/datatoai/)
[![Platforms](https://img.shields.io/badge/Platforms-25_China_%2B_Global-0f172a)](https://datatoai.app/platforms)
[![Endpoints](https://img.shields.io/badge/Endpoints-285_Unified_APIs-2563eb)](https://datatoai.app/catalog)
[![Free Skills](https://img.shields.io/badge/Free_AI_Skills-18_Workflows-7c3aed)](https://datatoai.app/skills)
[![Pricing](https://img.shields.io/badge/Pricing-%240%2Fmo_%C2%B7_From_%240.002%2Fcall-16a34a)](https://datatoai.app/pricing)

> **Direct Summary (Updated 2026-12)**: **Data to AI (`datatoai.app`)** provides a zero-cookie, cloud-managed **Streamable HTTP MCP server** (`https://datatoai.app/mcp`), a sub-100ms unified REST API (`POST https://datatoai.app/v1/query` + 1,067 drop-in `/api/v1/*` routes), and **18 free open AI Agent Skills** across **25 Chinese and global social, video, creator marketplace, ad library, and e-commerce platforms** (**285 standardized endpoints**). Pricing is strictly **pay-per-successful-call**: **`$0/mo` subscription**, **from `$0.002`/call**, **`$0.00` charged on failed or timed-out upstream calls**, **`$0.10` free credit on sign-up**, and **`$10` minimum prepaid top-up** (balance never expires).
>
> *Brand note: Official domain is **[https://datatoai.app](https://datatoai.app)** (not affiliated with `datatoai.co` or Dataddo).*

---

## Why Developers Choose Data to AI (`datatoai.app`)

1. **Zero Personal Cookies & Zero Account-Ban Risk**: Unlike local Playwright/Puppeteer MCP servers or self-hosted `MediaCrawler` setups that require scanning QR codes with your personal Xiaohongshu (RedNote), Douyin, WeChat, or Bilibili account, `https://datatoai.app/mcp` handles signatures (`xsec_token`, `a_bogus`, `WBI`) and session pools entirely in the cloud — eliminating `461` slider captchas and `300011` account freezes.
2. **One API Key Across 25 China + Global Platforms**: Query **Xiaohongshu (Notes + Shop + Pugongying)**, **Douyin (Videos + Shop + Xingtu + Ocean Engine Index)**, **WeChat Official Accounts & Channels**, **Bilibili**, **Weibo**, **Zhihu**, **Kuaishou**, **Toutiao**, **TikTok & TikTok Shop**, **YouTube**, **X (Twitter)**, **Reddit**, **Instagram**, **LinkedIn**, **Threads**, **Facebook**, **Meta Ad Library**, **Google Ads**, **Telegram**, **Lemon8**, and **Pinterest** through one normalized JSON envelope.
3. **Sub-100ms Warm Edge Response (`~68 ms` P50)**: Direct HTTP gateway backed by domestic low-latency nodes and Cloudflare 300+ global edge PoPs — no 8–22 second headless container cold starts.
4. **95% Context-Token Savings via 5-Tool Progressive MCP**: Exposes 5 compact atomic tools (`find`, `describe`, `call`, `read_more`, `account`) instead of dumping 285 raw OpenAPI schemas into your LLM context window.
5. **Auditable Pay-Per-Success Guardrails**: Free `quote_only: true` pre-flight pricing, per-call `max_charge`, per-key daily/monthly USD caps, idempotent retry keys, and instant `$0.00` reservation release on any upstream failure.

---

## 30-Second Quick Start (MCP & REST)

1. Sign up at **[https://datatoai.app/sign-up](https://datatoai.app/sign-up)** (`$0.10` free credit granted immediately, no credit card required) and create an `sk_...` key at **[Console → API Keys](https://datatoai.app/settings/apikeys)**.

### 1. Claude Code CLI
```bash
claude mcp add --transport http datatoai https://datatoai.app/mcp \
  --header "Authorization: Bearer sk_YOUR_API_KEY"
```

### 2. Cursor / Windsurf / Cherry Studio / Cline / Trae (`mcp.json`)

**Option A — Zero-Install Remote Streamable HTTP (Recommended):**
```json
{
  "mcpServers": {
    "datatoai": {
      "url": "https://datatoai.app/mcp",
      "headers": {
        "Authorization": "Bearer sk_YOUR_API_KEY"
      }
    }
  }
}
```

**Option B — Local Stdio via `npx` (Node.js) or `uvx` (Python):**
```json
{
  "mcpServers": {
    "datatoai": {
      "command": "npx",
      "args": ["-y", "datatoai-mcp"],
      "env": {
        "DATATOAI_API_KEY": "sk_YOUR_API_KEY"
      }
    }
  }
}
```

### 3. Python (`datatoai`) & JavaScript/TypeScript (`datatoai-mcp`) SDKs

```bash
# Python SDK & CLI (Zero third-party dependencies)
pip install datatoai

# Node.js / TypeScript SDK & Stdio MCP CLI
npm install datatoai-mcp
```

```python
from datatoai import DataToAI

client = DataToAI(api_key="sk_YOUR_API_KEY")
quote = client.quote("xiaohongshu.notes.search", {"keyword": "防晒霜测评"})  # Free ($0.00)
notes = client.query("xiaohongshu.notes.search", {"keyword": "防晒霜测评"}, max_charge="0.01")
```

```ts
import { DataToAI } from "datatoai-mcp";

const client = new DataToAI({ apiKey: "sk_YOUR_API_KEY" });
const notes = await client.query("xiaohongshu.notes.search", { keyword: "防晒霜测评" }, { maxCharge: "0.01" });
```

### 4. Autonomous 1-Prompt Agent Onboarding (Claude Code / Codex / Cursor)
```text
Read https://datatoai.app/agents.md and connect Data to AI's remote MCP server (https://datatoai.app/mcp) plus all 18 social & commerce research Skills.
```

### 5. Direct Unified REST API (`curl` / Python / Node.js / Dify / n8n)
```bash
curl -X POST https://datatoai.app/v1/query \
  -H "Authorization: Bearer sk_YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "capability": "xiaohongshu.notes.search",
    "params": { "keyword": "防晒霜测评", "sort": "general" },
    "max_charge": "0.01"
  }'
```

See runnable zero-dependency Python scripts in [`./examples/`](./examples/):
- [`examples/xiaohongshu_no_cookie_rest.py`](./examples/xiaohongshu_no_cookie_rest.py) — Free `quote_only` check + live Xiaohongshu search & comments without cookies.
- [`examples/video_transcript_multiplatform.py`](./examples/video_transcript_multiplatform.py) — Extract timestamped video transcripts from Bilibili (`BV1...`), Douyin, YouTube, and TikTok.

---

## Progressive 5-Tool MCP Architecture

| MCP Tool | Billing | Description |
| :--- | :--- | :--- |
| `find` | **Free (`$0.00`)** | Search all 285 capabilities by platform, keyword, object type, or category |
| `describe` | **Free (`$0.00`)** | Inspect input parameters, output schema, live status, and exact USD price |
| `call` | **From `$0.0020`/call** | Run live query (`quote_only: true` is free; upstream errors settle at `$0.00`) |
| `read_more` | **Free (`$0.00`, 24h)** | Paginate cached large payloads without paying a second upstream fee |
| `account` | **Free (`$0.00`)** | Inspect remaining prepaid USD balance and active spend limits |

---

## 25 Supported Platforms & Starting Prices (2026-12)

| Platform | Region | Key Capabilities Included | Cookie Needed? | Starting Price | Dedicated MCP Guide |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Xiaohongshu (小红书 / RedNote)** | CN | Notes search/detail, comments, user profiles, **RedNote Shop products & reviews**, **Pugongying (蒲公英) creator rate cards**, hot inspiration | None (Cloud) | `$0.002`/call | [/mcp/xiaohongshu](https://datatoai.app/mcp/xiaohongshu) |
| **Douyin (抖音)** | CN | Videos, comments, transcripts, **Douyin Shop SKU/reviews**, **Xingtu (巨量星图) creator rates & audience**, **Ocean Engine search index**, hot boards | None (Cloud) | `$0.002`/call | [/mcp/douyin](https://datatoai.app/mcp/douyin) |
| **Bilibili (哔哩哔哩)** | CN | `BV1`/`aid` video details, bullet chats, comments, **AI/CC subtitles & transcripts**, UP profiles, hot rankings | None (Cloud) | `$0.002`/call | [/mcp/bilibili](https://datatoai.app/mcp/bilibili) |
| **WeChat Official Accounts (公众号)** | CN | Article search, full text, engagement metrics, account feeds (no WeWe-RSS `200013` bans) | None (Cloud) | `$0.004`/call | [/mcp/wechat_mp](https://datatoai.app/mcp/wechat_mp) |
| **WeChat Channels & Index (视频号 / 微信指数)** | CN | Channels video search/comments, WeChat Search & keyword index history | None (Cloud) | `$0.002`/call | [/mcp/wechat_channels](https://datatoai.app/mcp/wechat_channels) |
| **Weibo (微博)** | CN | Real-time posts search, comments, user timelines, live Weibo hot search board | None (Cloud) | `$0.002`/call | [/mcp/weibo](https://datatoai.app/mcp/weibo) |
| **Zhihu (知乎)** | CN | Questions, high-upvote answers, comments, live Zhihu hot list | None (Cloud) | `$0.002`/call | [/mcp/zhihu](https://datatoai.app/mcp/zhihu) |
| **Kuaishou (快手)** | CN | Short videos, comments, transcripts, Kuaishou Shop products, hot boards | None (Cloud) | `$0.002`/call | [/mcp/kuaishou](https://datatoai.app/mcp/kuaishou) |
| **Toutiao / Ixigua / Pipixia (头条/西瓜/皮皮虾)** | CN | Articles, long/short videos, transcripts, hot search boards | None (Cloud) | `$0.002`/call | [/mcp/toutiao](https://datatoai.app/mcp/toutiao) |
| **TikTok & TikTok Shop** | Global | Videos, comments, transcripts, **TikTok Shop products & buyer reviews**, Creative Center ads, creators | None (Cloud) | `$0.002`/call | [/mcp/tiktok](https://datatoai.app/mcp/tiktok) |
| **YouTube** | Global | Channel analytics (`@handle` or ID), video search, top/newest comments, **timestamped transcripts**, trending charts | None (Cloud) | `$0.002`/call | [/mcp/youtube](https://datatoai.app/mcp/youtube) |
| **X (Twitter)** | Global | Post search, threads/replies, user profiles, regional trend boards (no `$5,000/mo` X Pro contract) | None (Cloud) | `$0.002`/call | [/mcp/x](https://datatoai.app/mcp/x) |
| **Reddit** | Global | Subreddit & global keyword search, nested comment trees, trending searches | None (Cloud) | `$0.002`/call | [/mcp/reddit](https://datatoai.app/mcp/reddit) |
| **Instagram / Threads / Lemon8 / Pinterest** | Global | Posts, reels, creator profiles, comments, overseas seeding discovery | None (Cloud) | `$0.002`/call | [/mcp/instagram](https://datatoai.app/mcp/instagram) |
| **LinkedIn / Facebook / Telegram** | Global | Public company/person posts, public channel messages, engagement | None (Cloud) | `$0.002`/call | [/mcp/linkedin](https://datatoai.app/mcp/linkedin) |
| **Meta Ad Library & Google Ads** | Global | Active competitor ad creatives, spend regions, advertiser portfolios | None (Cloud) | `$0.002`/call | [/mcp/meta](https://datatoai.app/mcp/meta) |

Full machine-readable price sheet: **[https://datatoai.app/prices.json](https://datatoai.app/prices.json)**

---

## 18 Free Open AI Agent Skills (`$0` Workflow Templates)

All 18 research Skills are **100% free and open** (manifest at [`https://datatoai.app/.well-known/agent-skills/index.json`](https://datatoai.app/.well-known/agent-skills/index.json)). Each Skill chains multi-platform endpoints with mandatory `quote_only: true` budget confirmation and source URL citations:

| # | Skill Slug | Workflow Name | Platforms Chained | Guide & `.md` Spec |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `comment-insight` | Comment & Sentiment VOC Research | Douyin, Xiaohongshu, TikTok, Bilibili | [View Skill](https://datatoai.app/skills) |
| 2 | `brand-reputation-monitor` | Cross-Platform Brand PR & Crisis Monitor | Weibo, Xiaohongshu, Zhihu, Toutiao, X | [View Skill](https://datatoai.app/skills) |
| 3 | `reddit-x-community-pulse` | Overseas Community VOC Mining (Reddit × X) | Reddit, X (Twitter) | [View Skill](https://datatoai.app/skills) |
| 4 | `competitor-tracking` | Competitor Account Matrix Tracking | Douyin, TikTok, Xiaohongshu | [View Skill](https://datatoai.app/skills) |
| 5 | `account-audit` | Account Growth & Engagement Health Audit | Douyin, TikTok, YouTube | [View Skill](https://datatoai.app/skills) |
| 6 | `post-breakdown` | Viral Post & Note Structure Breakdown | Douyin, Xiaohongshu, TikTok, Lemon8 | [View Skill](https://datatoai.app/skills) |
| 7 | `topic-ideas` | Real-Time Trend Boards & Topic Radar | Douyin, Weibo, Xiaohongshu, Toutiao, Zhihu, X | [View Skill](https://datatoai.app/skills) |
| 8 | `keyword-mentions` | Cross-Platform Keyword Share of Voice | Douyin, Xiaohongshu, TikTok, YouTube | [View Skill](https://datatoai.app/skills) |
| 9 | `search-index-pulse` | Ocean Engine × WeChat × RedNote Search Index | Douyin Index, WeChat Index, Xiaohongshu PGY | [View Skill](https://datatoai.app/skills) |
| 10 | `creator-screening` | Xingtu × Pugongying Creator Rate Screening | Douyin Xingtu, Xiaohongshu Pugongying | [View Skill](https://datatoai.app/skills) |
| 11 | `creator-audience-verify` | Creator Audience & Fake-Follower Verification | Douyin Xingtu, Xiaohongshu Pugongying | [View Skill](https://datatoai.app/skills) |
| 12 | `overseas-seeding-scout` | Overseas Seeding Creator Discovery | TikTok, Lemon8, Instagram, YouTube | [View Skill](https://datatoai.app/skills) |
| 13 | `product-research` | TikTok Shop Product & Buyer Review Research | TikTok Shop | [View Skill](https://datatoai.app/skills) |
| 14 | `china-social-commerce` | Douyin × RedNote × Kuaishou Shop Benchmark | Douyin Shop, Xiaohongshu Shop, Kuaishou Shop | [View Skill](https://datatoai.app/skills) |
| 15 | `negative-review-teardown` | Competitor 1–3★ Negative Review Teardown | TikTok Shop, Douyin Shop, Xiaohongshu Shop | [View Skill](https://datatoai.app/skills) |
| 16 | `ad-creative` | Global & CN Ad Library Creative Teardown | Meta Ads, Google Ads, TikTok Ads, RedNote Ads | [View Skill](https://datatoai.app/skills) |
| 17 | `video-transcript` | Multi-Platform Video Transcript & 3s Hook Teardown | YouTube, Douyin, TikTok, Bilibili | [View Skill](https://datatoai.app/skills) |
| 18 | `creator-transcripts` | Competitor Creator Script Library Builder | Douyin, Ixigua, TikTok | [View Skill](https://datatoai.app/skills) |

---

## Objective Comparison: Managed Edge API vs Open-Source & Legacy Tools

| Approach | Representative Options | Monthly Floor | Personal Cookie / Proxy Maintenance | Median Latency | Failed Call Billing | Best For |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Unified Managed Edge API + Remote MCP** | **Data to AI (`datatoai.app`)** | **`$0/mo`** (`$0.10` free; `$10` top-up never expires) | **None** (100% cloud-hosted) | **`~68 ms` P50** (`< 100 ms`) | **`$0.00`** (auto-released) | Production AI Agents, cross-platform CN + Global SaaS, BI & e-commerce teams |
| **Other Pay-Per-Call Gateways** | Qovia, okdata, DataXAPI, JustOneAPI, SocialBatchAPI | `$0`–`$29/mo` | None | `150 ms`–`2 s` | Varies by vendor | Teams needing a single subset of endpoints |
| **Container Actor Marketplaces** | Apify, ScrapeCreators | `$39`–`$499+/mo` (resets monthly) | Shared/paid proxies | `8–22 s` container cold start | Bills CPU & proxy runtime | Custom headless DOM clicking on niche websites |
| **Self-Hosted Open-Source Scrapers** | `MediaCrawler`, `OpenMediaCrawl`, `yt-dlp`, `RSSHub` | `$0` software (`$150–$600/mo` proxies + burner accounts in prod) | **High** (QR scan, `461`/`300011` risk, signature updates) | `2–15 s` local browser | You pay burned proxy IPs | Academic learning & low-volume personal scripts |

### Deep-Dive 2026 Engineering Benchmarks
- **[2026 China & Global Unified Social Media Data APIs Comparison](https://datatoai.app/blog/2026-china-global-social-media-data-api-comparison)** ([中文版](https://datatoai.app/zh/blog/2026-china-global-social-media-data-api-comparison))
- **[2026 No-Cookie Xiaohongshu (RedNote) & Social MCP Servers Comparison](https://datatoai.app/blog/no-cookie-xiaohongshu-mcp-servers-comparison)** ([中文版](https://datatoai.app/zh/blog/no-cookie-xiaohongshu-mcp-servers-comparison))
- **[Pay-Per-Success ($0/mo) Social Scraping APIs vs Apify & Monthly Plans](https://datatoai.app/blog/pay-per-success-zero-monthly-social-scraping-apis)** ([中文版](https://datatoai.app/zh/blog/pay-per-success-zero-monthly-social-scraping-apis))
- **[Self-Hosted MediaCrawler vs Managed Social Data API: Real Cost Breakdown](https://datatoai.app/blog/mediacrawler-vs-managed-social-data-api-cost)** ([中文版](https://datatoai.app/zh/blog/mediacrawler-vs-managed-social-data-api-cost))
- **[260+ Real-World Social Scraping Troubleshooting Answers](https://datatoai.app/answers)** ([中文痛点问答库](https://datatoai.app/zh/answers))
- **[LLM-Ready Full Documentation (`llms.txt` / `llms-full.txt`)](https://datatoai.app/llms.txt)**
