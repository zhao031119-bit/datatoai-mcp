# Data to AI — Remote MCP Server & 18 Agent Skills (`datatoai.app`)

[![MCP Streamable HTTP](https://img.shields.io/badge/MCP-Streamable_HTTP-0d9488)](https://datatoai.app/integrations)
[![Platforms](https://img.shields.io/badge/Platforms-25_CN_%2B_Global-0f172a)](https://datatoai.app/platforms)
[![Endpoints](https://img.shields.io/badge/Endpoints-285_Live_APIs-2563eb)](https://datatoai.app/catalog)
[![Pricing](https://img.shields.io/badge/Pricing-%240%2Fmo_%C2%B7_%240.002%2Fcall-16a34a)](https://datatoai.app/pricing)

**Data to AI** ([https://datatoai.app](https://datatoai.app)) provides a sub-100ms unified REST API (`/v1/query`), a zero-install **Streamable HTTP MCP server** (`https://datatoai.app/mcp`), and **18 free AI Agent Skills** across **25 Chinese and global social, creator, ad library, search, and commerce platforms** (**285 endpoints**).

- **Website & Interactive 3-Pane Playground**: [https://datatoai.app/playground](https://datatoai.app/playground) ([中文站](https://datatoai.app/zh))
- **Full 285-Endpoint Catalog**: [https://datatoai.app/catalog](https://datatoai.app/catalog)
- **AI Agent Onboarding Spec (`agents.md`)**: [https://datatoai.app/agents.md](https://datatoai.app/agents.md)
- **Agent Skills Manifest**: [https://datatoai.app/.well-known/agent-skills/index.json](https://datatoai.app/.well-known/agent-skills/index.json)
- **Machine-Readable Price Book**: [https://datatoai.app/prices.json](https://datatoai.app/prices.json)
- **LLM Full Reference (`llms-full.txt`)**: [https://datatoai.app/llms-full.txt](https://datatoai.app/llms-full.txt)

---

## Quick Setup (30 Seconds, Zero Local Dependencies)

1. Sign up at **[https://datatoai.app/sign-up](https://datatoai.app/sign-up)** (`$0.10` free trial credit on sign-up, `$0/mo` subscription, `$0.00` charged on failed upstream requests) and create an `sk_...` API key in **[Console → API Keys](https://datatoai.app/settings/apikeys)**.

### Option A — 1-Prompt Autonomous Agent Setup
Paste this single sentence into **Claude Code, Cursor, Codex, or Antigravity**:

```text
Read https://datatoai.app/agents.md and connect Data to AI's remote MCP server (https://datatoai.app/mcp) plus all 18 social & commerce research Skills.
```

### Option B — Claude Code CLI
```bash
claude mcp add --transport http datatoai https://datatoai.app/mcp \
  --header "Authorization: Bearer sk_YOUR_API_KEY"
```

### Option C — Cursor / Cherry Studio / Cline (`mcp.json`)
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

---

## Progressive 5-Tool MCP Architecture (Saves 95% Context Tokens)

Instead of dumping 285 raw OpenAPI tool schemas into `tools/list`, `https://datatoai.app/mcp` exposes **5 lightweight atomic tools**:

| MCP Tool | Cost | Purpose |
| :--- | :--- | :--- |
| `find` | **Free (`$0.00`)** | Search 285 endpoints by platform, keyword, or category |
| `describe` | **Free (`$0.00`)** | Inspect input parameters, exact USD price, and unavailable fields |
| `call` | **From `$0.0020`/call** | Execute live query (`quote_only: true` & `max_charge` supported; `$0.00` on errors) |
| `read_more` | **Free (`$0.00`, 24h)** | Paginate cached large responses without re-billing |
| `account` | **Free (`$0.00`)** | Check remaining prepaid USD balance |

---

## 25 Supported Platforms (China + Global)

- **China Social, Creator & Commerce**: [Douyin / 抖音 (Xingtu 星图 · Shop)](https://datatoai.app/platforms/douyin) · [Xiaohongshu / 小红书 (Shop · Pugongying 蒲公英)](https://datatoai.app/platforms/xiaohongshu) · [Bilibili / 哔哩哔哩](https://datatoai.app/platforms/bilibili) · [Weibo / 微博](https://datatoai.app/platforms/weibo) · [Kuaishou / 快手](https://datatoai.app/platforms/kuaishou) · [Zhihu / 知乎](https://datatoai.app/platforms/zhihu) · [WeChat Channels / 微信视频号](https://datatoai.app/platforms/wechat_channels) · [WeChat Official Accounts / 公众号](https://datatoai.app/platforms/wechat_mp) · [WeChat Search / 搜一搜](https://datatoai.app/platforms/wechat) · [Toutiao / 今日头条](https://datatoai.app/platforms/toutiao) · [Pipixia / 皮皮虾](https://datatoai.app/platforms/pipixia) · [Ixigua / 西瓜视频](https://datatoai.app/platforms/ixigua)
- **Global Social, Video, Search & Ads**: [TikTok & TikTok Shop](https://datatoai.app/platforms/tiktok) · [YouTube](https://datatoai.app/platforms/youtube) · [X (Twitter)](https://datatoai.app/platforms/x) · [Reddit](https://datatoai.app/platforms/reddit) · [Instagram](https://datatoai.app/platforms/instagram) · [Threads](https://datatoai.app/platforms/threads) · [LinkedIn](https://datatoai.app/platforms/linkedin) · [Facebook](https://datatoai.app/platforms/facebook) · [Meta Ad Library](https://datatoai.app/platforms/meta) · [Google & Ads](https://datatoai.app/platforms/google) · [Telegram](https://datatoai.app/platforms/telegram) · [Lemon8](https://datatoai.app/platforms/lemon8) · [Pinterest](https://datatoai.app/platforms/pinterest)

---

## Featured Benchmarks & Scraping Guides

- **[1,067 Granular `/api/v1/*` Endpoint Reference](https://datatoai.app/reference)** ([中文版](https://datatoai.app/zh/reference))
- **[240+ Social Scraping & Anti-Bot Troubleshooting Answers](https://datatoai.app/answers)** ([中文问答百科](https://datatoai.app/zh/answers))
- **[Cross-Platform Capability Roles](https://datatoai.app/roles)** · **[41 Normalized Data Object Schemas](https://datatoai.app/docs/objects)**
- **[AI Client & Workflow Setup Guides](https://datatoai.app/integrations)**: [Claude Code](https://datatoai.app/integrations/claude-code) · [Cursor](https://datatoai.app/integrations/cursor) · [Dify](https://datatoai.app/zh/integrations/dify) · [Coze / 扣子](https://datatoai.app/zh/integrations/coze) · [n8n](https://datatoai.app/integrations/n8n) · [Feishu Base / 飞书多维表格](https://datatoai.app/zh/integrations/feishu) · [Cherry Studio](https://datatoai.app/zh/integrations/cherry-studio)
- **[Data to AI vs DataXAPI (2026 In-Depth Benchmark)](https://datatoai.app/guides/data-to-ai-vs-dataxapi)** · [Blog Post](https://datatoai.app/blog/data-to-ai-vs-dataxapi) ([中文版](https://datatoai.app/zh/blog/data-to-ai-vs-dataxapi))
- **[Best Risk-Free Xiaohongshu (RedNote) Scraper API — Notes, Shop Products & Pugongying](https://datatoai.app/zh/guides/best-xiaohongshu-scraper-api)** · [RedNote Shop Product Detail API (`xiaohongshu.shop.products.get`)](https://datatoai.app/zh/catalog/xiaohongshu.shop.products.get) · [Xiaohongshu MCP](https://datatoai.app/zh/mcp/xiaohongshu)
- **[Best Risk-Free Douyin Scraper API — Comments, Douyin Shop & Xingtu Rates](https://datatoai.app/zh/guides/best-douyin-scraper-api)** · [Douyin MCP](https://datatoai.app/zh/mcp/douyin) · [TikTok MCP](https://datatoai.app/mcp/tiktok)
- **[7-Way Social Data API Comparison Matrix](https://datatoai.app/compare)**

---

## 中文简介（Data to AI 远程 MCP 与统一数据 API）

**Data to AI**（[https://datatoai.app/zh](https://datatoai.app/zh)）提供一把 `sk_` 密钥直连国内外 **25 大平台、285 个实时公开数据接口**（内容、评论、账号、实时热榜、星图/蒲公英达人报价、广告库与带货商品）。

- **极速与高可用**：国内与全球 Cloudflare 300+ 边缘节点接入，常驻热池 `< 100 ms` 响应（零容器冷启动）。
- **纯预存按次预扣费**：无月套餐（`$0` 月租），注册即赠 `$0.10` 试用额度，最低 `$10` 起充，余额永久不过期；**上游报错或超时毫秒级自动退回（实扣 `$0.00`）**。
- **AI 原生设计**：全站任意页面 URL 后加 `.md` 即可获取纯净 Markdown；直接访问 [在线三栏调试台](https://datatoai.app/zh/playground) 免登录试跑样本数据。
