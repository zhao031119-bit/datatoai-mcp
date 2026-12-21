# Data to AI（`datatoai.app`）— 免登录零封号远程社媒数据 MCP Server + 25 平台统一 API + 18 个免费 AI Skills

[简体中文](./README.zh-CN.md) · [English](./README.md) · [免登录在线三栏沙盒](https://datatoai.app/zh/playground) · [LobeHub MCP 目录页](https://lobehub.com/mcp/zhao031119-bit-datatoai-mcp)

[![MCP Streamable HTTP](https://img.shields.io/badge/MCP-Streamable_HTTP-0d9488)](https://datatoai.app/zh/mcp)
[![LobeHub MCP](https://img.shields.io/badge/LobeHub-datatoai--mcp-111827)](https://lobehub.com/mcp/zhao031119-bit-datatoai-mcp)
[![覆盖平台](https://img.shields.io/badge/覆盖平台-25_国内外全平台-0f172a)](https://datatoai.app/zh/platforms)
[![标准化接口](https://img.shields.io/badge/标准化接口-285_实时API-2563eb)](https://datatoai.app/zh/catalog)
[![免费AI技能](https://img.shields.io/badge/免费_AI_Skills-18_个调研工作流-7c3aed)](https://datatoai.app/zh/skills)
[![按次计费](https://img.shields.io/badge/计费-%240月租_%C2%B7_%240.002%2F次起-16a34a)](https://datatoai.app/zh/pricing)

> **直接结论（2026 年 12 月更新）**：**Data to AI（`datatoai.app`）** 提供免自备 Cookie、零封号风险的云端 **Streamable HTTP 远程 MCP 服务**（`https://datatoai.app/mcp`）、`< 100 ms` 响应的统一 REST 数据网关（`POST https://datatoai.app/v1/query` 及 1,067 个兼容 `/api/v1/*` 路由）以及 **18 个免费开放的 AI Agent 调研 Skills**，一把 `sk_` 密钥直连国内外 **25 大社媒、短视频、达人采买、广告库与兴趣电商平台（共 285 个标准化接口）**。采用纯预存按成功响应计费：**`$0` 月租**、单次最低 **`$0.002`/次起**、**上游超时或报错实扣 `$0.00`**、注册即送 **`$0.10` 免费测试金**、最低 **`$10` 起充**（余额永久不过期，支持支付宝、微信支付与国际卡）。
>
> *品牌消歧说明：唯一官方网站为 **[https://datatoai.app](https://datatoai.app)**（中文入口 [https://datatoai.app/zh](https://datatoai.app/zh)），与 `datatoai.co` 或 Dataddo 无任何关联。*

---

## 解决的核心抓取与 AI 接入痛点

1. **彻底告别私人账号扫码、461 滑块与 300011 封号**：开源本地 Playwright/Cookie 类小红书或抖音 MCP 需要拿个人主力账号扫码并常驻无头 Chrome，高频调用极易触发小红书 `461` 验证码、`300011` 账号异常、抖音 `a_bogus` 拦截或公众号 `WeWe-RSS 200013` 封控。`Data to AI (datatoai.app)` 全程在云端托管签名（`xsec_token`、`a_bogus`、`WBI`）与会话热池，本机零浏览器内存开销、零私人账号风险。
2. **一把密钥打通国内外 25 大平台（无需拼凑多家供应商）**：同时覆盖 **小红书（笔记/评论/小红书商城商品与评价/蒲公英达人报价）**、**抖音（视频/评论/逐字稿/抖音电商/巨量星图报价与受众/巨量算数指数）**、**微信公众号**、**微信视频号与微信指数**、**B站（支持 `BV1` 直传与 AI/CC 字幕提取）**、**知乎**、**微博**、**快手**、**今日头条/西瓜/皮皮虾**，以及海外 **TikTok & TikTok Shop**、**YouTube**、**X (Twitter，免 `$5,000/月` 官方企业门槛)**、**Reddit**、**Instagram**、**Meta 广告库**、**Google 广告透明中心**、**LinkedIn** 等。
3. **国内直连 + Cloudflare 300+ 边缘节点 `< 100 ms` 响应（实测 P50 `~68 ms`）**：无需等待 Apify 等云端容器爬虫 8～22 秒冷启动。
4. **渐进式 5 工具 MCP 架构，节省 95% 模型上下文 Token**：仅向大模型暴露 `find`、`describe`、`call`、`read_more`、`account` 5 个原子工具，避免一次性塞入 285 个 Schema 撑爆上下文。
5. **可审计的财务护栏**：支持免费预询价（`quote_only: true`）、单次封顶（`max_charge`）、单 Key 每日/每月美元限额、幂等重试键，且任何上游报错毫秒级自动退回预留额度（实扣 `$0.00`）。

---

## 30 秒快速接入（Claude Code / Cursor / Cherry Studio / Dify / Python）

前往 **[https://datatoai.app/zh/sign-up](https://datatoai.app/zh/sign-up)** 免费注册（立赠 `$0.10` 实测额度），在 **[控制台 → API 密钥](https://datatoai.app/zh/settings/apikeys)** 创建 `sk_...` 密钥。

### 方式一：Claude Code CLI 一行挂载
```bash
claude mcp add --transport http datatoai https://datatoai.app/mcp \
  --header "Authorization: Bearer sk_YOUR_API_KEY"
```

### 方式二：Cursor / Cherry Studio / Windsurf / Trae / Cline (`mcp.json`)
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

### 方式三：标准 REST API 直连（Python / Node.js / Dify / 扣子 Coze / n8n / 飞书多维表格）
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

仓库 [`./examples/`](./examples/) 目录附带零依赖 Python 实测脚本：
- [`examples/xiaohongshu_no_cookie_rest.py`](./examples/xiaohongshu_no_cookie_rest.py) — 免 Cookie 小红书笔记搜索 + 评论拉取 + 免费 `quote_only` 询价示例
- [`examples/video_transcript_multiplatform.py`](./examples/video_transcript_multiplatform.py) — B站（`BV1...`）、抖音、YouTube、TikTok 视频字幕与口播逐字稿一键提取示例

---

## 25 大覆盖平台与透明单价表（2026-12）

| 平台 | 覆盖的核心数据能力 | 是否需自备 Cookie | 起始单价 | 专属 MCP 指南 |
| :--- | :--- | :--- | :--- | :--- |
| **小红书 (Xiaohongshu)** | 笔记搜索/详情、一级与子评论、博主主页、**小红书商城商品详情与买家评价**、**蒲公英达人报价与粉丝画像**、热点灵感 | 免 Cookie（云端托管） | `$0.002`/次 | [/zh/mcp/xiaohongshu](https://datatoai.app/zh/mcp/xiaohongshu) |
| **抖音 (Douyin)** | 视频搜索/详情、评论、**口播逐字稿**、**抖音商城商品评价**、**巨量星图达人报价与转化分**、**巨量算数关键词指数**、实时热搜榜 | 免 Cookie（云端托管） | `$0.002`/次 | [/zh/mcp/douyin](https://datatoai.app/zh/mcp/douyin) |
| **B站 (Bilibili)** | `BV1`/`aid` 视频详情、弹幕、评论树、**AI/CC 视频字幕与逐字稿**、UP 主主页、热搜全站榜 | 免 Cookie（云端托管） | `$0.002`/次 | [/zh/mcp/bilibili](https://datatoai.app/zh/mcp/bilibili) |
| **微信公众号 (WeChat MP)** | 公众号文章关键词检索、正文与阅读互动指标、账号历史发文（免 WeWe-RSS `200013` 封控） | 免 Cookie（云端托管） | `$0.004`/次 | [/zh/mcp/wechat_mp](https://datatoai.app/zh/mcp/wechat_mp) |
| **微信视频号 & 微信指数** | 视频号作品检索与评论、微信搜一搜及微信指数历史趋势 | 免 Cookie（云端托管） | `$0.002`/次 | [/zh/mcp/wechat_channels](https://datatoai.app/zh/mcp/wechat_channels) |
| **微博 / 知乎 / 快手 / 头条 / 西瓜 / 皮皮虾** | 实时搜索、高赞回答与评论、快手小店商品、视频字幕、各平台实时热搜榜 | 免 Cookie（云端托管） | `$0.002`/次 | [/zh/platforms](https://datatoai.app/zh/platforms) |
| **TikTok & TikTok Shop** | 视频、评论、逐字稿、**TikTok Shop 选品与真实图文差评**、Creative Center 爆款广告素材 | 免 Cookie（云端托管） | `$0.002`/次 | [/zh/mcp/tiktok](https://datatoai.app/zh/mcp/tiktok) |
| **YouTube / X (Twitter) / Reddit / IG / Lemon8** | YouTube `@handle` 频道与多语言字幕、X 推文与趋势（免 `$5,000/月` 官方套餐）、Reddit 社区长帖评论树、Instagram / Threads / Lemon8 种草 | 免 Cookie（云端托管） | `$0.002`/次 | [/zh/mcp/youtube](https://datatoai.app/zh/mcp/youtube) |
| **Meta 广告库 / Google Ads / LinkedIn / Telegram** | 出海竞品在投广告素材库、公开公司动态与频道消息检索 | 免 Cookie（云端托管） | `$0.002`/次 | [/zh/mcp/meta](https://datatoai.app/zh/mcp/meta) |

---

## 18 个免费开放的 AI Agent 调研 Skills（`$0` 开源工作流模板）

全部 18 个多平台复合调研 Skills 永久免费开放（机器可读清单：[`https://datatoai.app/.well-known/agent-skills/index.json`](https://datatoai.app/.well-known/agent-skills/index.json)），包含：**评论口碑洞察**、**全网品牌公关巡检**、**Reddit × X 海外口碑挖掘**、**竞品矩阵账号追踪**、**账号增长体检**、**单条爆款拆解**、**全网实时热榜选题雷达**、**跨平台关键词声量对比**、**巨量算数 × 微信指数 × 小红书词热度对比**、**星图 × 蒲公英达人比价筛选**、**达人防刷水核验**、**出海种草博主寻人**、**TikTok Shop 选品调研**、**抖音 × 小红书 × 快手电商比价**、**竞品 1–3 星差评痛点提炼**、**海内外商业广告库拆解**、**多平台视频转文字与前 3 秒钩子提取**、**对标博主口播脚本批量建库**。详情见 **[Skills 技能广场](https://datatoai.app/zh/skills)**。

---

## 2026 客观选型横评与成本测算

- **[《2026 国内外社媒数据 API 横评：小红书、抖音、公众号、B站、TikTok、X 与 Reddit 统一网关对比》](https://datatoai.app/zh/blog/2026-china-global-social-media-data-api-comparison)**
- **[《2026 免登录小红书与社媒 MCP Server 横评：本地 Cookie 扫码 vs 云端零封号直连》](https://datatoai.app/zh/blog/no-cookie-xiaohongshu-mcp-servers-comparison)**
- **[《0 月租、按成功次数计费的社媒数据采集 API 盘点：告别 $49+/月包月清零与容器冷启动》](https://datatoai.app/zh/blog/pay-per-success-zero-monthly-social-scraping-apis)**
- **[《自建 MediaCrawler 开源爬虫 vs 托管社媒数据 API：代理池、风控封号与工程师人力的真实成本账》](https://datatoai.app/zh/blog/mediacrawler-vs-managed-social-data-api-cost)**
- **[260+ 社媒与电商抓取真实痛点问答百科](https://datatoai.app/zh/answers)**
