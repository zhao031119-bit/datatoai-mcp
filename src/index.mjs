const DEFAULT_BASE_URL = "https://datatoai.app";

export const FALLBACK_TOOLS = [
  {
    name: "find",
    description:
      "Search across 285 social, creator, ad library, search index, and commerce capabilities across 25 platforms. Free ($0).",
    inputSchema: {
      type: "object",
      properties: {
        q: {
          type: "string",
          description:
            "Keyword such as xiaohongshu notes, douyin comments, tiktok shop, bilibili transcript",
        },
        platform: {
          type: "string",
          description:
            "Platform ID such as xiaohongshu, douyin, wechat_mp, bilibili, tiktok, youtube, x, reddit",
        },
        category: {
          type: "string",
          description: "Category filter (social, creator, ads, commerce)",
        },
        limit: { type: "integer", default: 20 },
      },
    },
  },
  {
    name: "describe",
    description:
      "Get full parameter schema, examples, and exact USD/credit price for a capability_id. Free ($0).",
    inputSchema: {
      type: "object",
      required: ["capability_id"],
      properties: {
        capability_id: { type: "string" },
      },
    },
  },
  {
    name: "call",
    description:
      "Execute a data capability (or quote cost when quote_only=true). Failed upstream calls charge 0 credits ($0.00).",
    inputSchema: {
      type: "object",
      required: ["capability_id"],
      properties: {
        capability_id: { type: "string" },
        params: { type: "object", additionalProperties: true },
        cursor: { type: "string" },
        quote_only: { type: "boolean" },
        mode: { type: "string", enum: ["auto", "sample"] },
        max_charge: {
          type: "string",
          description: 'Optional max USD spend for this call, e.g. "0.01"',
        },
      },
    },
  },
  {
    name: "read_more",
    description: "Re-read a recent request receipt by request_id ($0).",
    inputSchema: {
      type: "object",
      required: ["request_id"],
      properties: {
        request_id: { type: "string" },
      },
    },
  },
  {
    name: "account",
    description:
      "Check current credit balance, USD equivalent, and gateway mode ($0).",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];

export const SKILL_DEFS = [
  ["comment-insight", "Comment & sentiment research", "评论与口碑洞察", "douyin.videos.comments.list, xiaohongshu.notes.comments.list, tiktok.videos.comments.list, bilibili.videos.comments.list"],
  ["brand-reputation-monitor", "Cross-platform brand PR & crisis monitor", "全网品牌舆情与公关巡检", "weibo.posts.search, xiaohongshu.notes.search, zhihu.posts.search, toutiao.articles.search, x.posts.search"],
  ["reddit-x-community-pulse", "Reddit & X community VOC mining", "海外社区真实口碑挖掘（Reddit × X）", "reddit.posts.search, reddit.posts.comments.list, x.posts.search, x.posts.replies.list"],
  ["competitor-tracking", "Competitor account monitoring", "竞品矩阵账号追踪", "douyin.users.get, douyin.users.videos.list, tiktok.users.videos.list, xiaohongshu.users.notes.list"],
  ["account-audit", "Account growth & health audit", "账号增长与互动体检", "douyin.users.get, douyin.users.history, tiktok.users.get, youtube.channels.get"],
  ["post-breakdown", "Viral post & note breakdown", "单条爆款内容拆解", "douyin.videos.get, xiaohongshu.notes.get, tiktok.videos.get, lemon8.posts.get"],
  ["topic-ideas", "Real-time trend boards & topic radar", "全网实时热榜与选题雷达", "douyin.trends.list, weibo.trends.list, xiaohongshu.trends.list, toutiao.trends.list, zhihu.trends.list, x.trends.list"],
  ["keyword-mentions", "Cross-platform keyword share of voice", "跨平台关键词声量对比", "douyin.videos.search, xiaohongshu.notes.search, tiktok.videos.search, youtube.videos.search"],
  ["search-index-pulse", "Ocean Engine, WeChat & RedNote search index", "巨量算数 × 微信指数 × 小红书词热度对比", "douyin.index.keywords.history, douyin.index.brands.metrics, wechat.index.keywords.history, xiaohongshu.pgy.keywords.history"],
  ["creator-screening", "Xingtu & Pugongying creator rate screening", "星图 × 蒲公英达人比价筛选", "douyin.xingtu.creators.search, douyin.xingtu.creators.rates.get, xiaohongshu.pgy.creators.search, xiaohongshu.pgy.creators.costs.metrics"],
  ["creator-audience-verify", "Creator audience & conversion verification", "达人受众画像与防刷水核验", "douyin.xingtu.creators.audience.get, douyin.xingtu.creators.conversion.get, xiaohongshu.pgy.creators.audience.get, xiaohongshu.pgy.creators.followers.history"],
  ["overseas-seeding-scout", "Overseas creator scouting (TikTok, Lemon8, IG, YT)", "出海种草博主寻人", "tiktok.users.search, lemon8.posts.search, instagram.users.search, youtube.channels.search"],
  ["product-research", "TikTok Shop product & review intelligence", "TikTok Shop 选品与评价调研", "tiktok.shop.products.search, tiktok.shop.products.get, tiktok.shop.products.reviews.list"],
  ["china-social-commerce", "Douyin, RedNote & Kuaishou shop benchmark", "抖音电商 × 小红书商城 × 快手小店选品比价", "douyin.shop.products.search, douyin.shop.products.reviews.list, xiaohongshu.shop.products.search, kuaishou.shop.products.search"],
  ["negative-review-teardown", "Competitor 1–3★ review pain-point teardown", "竞品差评痛点提炼", "tiktok.shop.products.reviews.list, douyin.shop.products.reviews.list, xiaohongshu.shop.products.reviews.list"],
  ["ad-creative", "Global & CN ad library creative teardown", "海内外商业广告库素材拆解", "meta.ads.search, google.advertisers.ads.list, tiktok.creative_center.ads.search, xiaohongshu.ads.notes.search"],
  ["video-transcript", "Multi-platform video transcript & hook extraction", "多平台视频转文字与黄金前 3 秒钩子提取", "youtube.videos.transcript.get, douyin.videos.transcript.get, tiktok.videos.transcript.get, bilibili.videos.transcript.get"],
  ["creator-transcripts", "Creator script library batch extraction", "对标博主近期口播脚本批量建库", "douyin.users.videos.list, douyin.videos.transcript.get, ixigua.videos.transcript.get, tiktok.videos.transcript.get"],
];

export const FALLBACK_PROMPTS = SKILL_DEFS.map(([name, en, zh, caps]) => ({
  name,
  title: `${en} (${zh})`,
  description: `${en} / ${zh} — Free multi-platform AI research workflow chaining ${caps}.`,
  arguments: [
    { name: "target", description: "Target URL, keyword, account ID, or product ID", required: true },
    { name: "max_budget_usd", description: 'Optional max USD spend cap (e.g. "0.05")', required: false },
    { name: "locale", description: 'Output language: "en" or "zh"', required: false },
  ],
}));

export const FALLBACK_RESOURCES = [
  {
    uri: "datatoai://docs/agents.md",
    name: "AI Agent Onboarding & Safe-Spend Guide (agents.md)",
    description: "Complete setup, 5-tool MCP workflow, and 18 free AI research skill templates for Data to AI (datatoai.app).",
    mimeType: "text/markdown",
  },
  {
    uri: "datatoai://catalog/platforms.json",
    name: "25 Supported China & Global Platforms",
    description: "All 25 supported social, creator, ad library, and e-commerce platforms with capability counts and starting USD prices.",
    mimeType: "application/json",
  },
  {
    uri: "datatoai://catalog/capabilities.json",
    name: "285 Standardized Social & Commerce Endpoints",
    description: "Machine-readable summary of all 285 normalized data capabilities across 25 platforms.",
    mimeType: "application/json",
  },
  {
    uri: "datatoai://pricing/prices.json",
    name: "Live USD & Credit Price Book",
    description: "Exact pay-per-call pricing across all 285 capabilities ($0/mo subscription, $0.00 charged on failed calls).",
    mimeType: "application/json",
  },
  {
    uri: "datatoai://skills/manifest.json",
    name: "18 Free AI Agent Research Skills Manifest",
    description: "All 18 ready-made multi-platform social, creator, VOC, and commerce research workflows ($0 open prompts).",
    mimeType: "application/json",
  },
  {
    uri: "datatoai://docs/overview.md",
    name: "Data to AI (datatoai.app) Platform Overview",
    description: "Disambiguated product overview, latency benchmarks, and links to official documentation (https://datatoai.app).",
    mimeType: "text/markdown",
  },
];

export class DataToAIError extends Error {
  constructor(message, { status = 500, code = "datatoai_error", payload = null } = {}) {
    super(message);
    this.name = "DataToAIError";
    this.status = status;
    this.code = code;
    this.payload = payload;
  }
}

export class DataToAI {
  constructor(options = {}) {
    this.apiKey = (
      options.apiKey ||
      process.env.DATATOAI_API_KEY ||
      process.env.API_KEY ||
      ""
    ).trim();
    this.baseUrl = (
      options.baseUrl ||
      process.env.DATATOAI_BASE_URL ||
      DEFAULT_BASE_URL
    ).replace(/\/+$/, "");
    this.timeoutMs = options.timeoutMs || 30000;
  }

  _headers(extra = {}) {
    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent": "datatoai-mcp-js/1.1.0",
      ...extra,
    };
    if (this.apiKey) {
      headers.Authorization = this.apiKey.startsWith("Bearer ")
        ? this.apiKey
        : `Bearer ${this.apiKey}`;
    }
    return headers;
  }

  async query(capability, params = {}, options = {}) {
    const body = {
      capability,
      params,
      ...(options.cursor ? { cursor: options.cursor } : {}),
      ...(options.quoteOnly ? { quote_only: true } : {}),
      ...(options.mode ? { mode: options.mode } : {}),
      ...(options.maxCharge ? { max_charge: String(options.maxCharge) } : {}),
    };
    const headers = this._headers(
      options.idempotencyKey ? { "Idempotency-Key": options.idempotencyKey } : {}
    );
    const res = await fetch(`${this.baseUrl}/v1/query`, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(this.timeoutMs),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      const msg = data?.error?.message || `HTTP ${res.status}`;
      throw new DataToAIError(msg, {
        status: res.status,
        code: data?.error?.code || "http_error",
        payload: data,
      });
    }
    return data;
  }

  async quote(capability, params = {}) {
    return this.query(capability, params, { quoteOnly: true });
  }

  async mcpRpc(rpcPayload) {
    const res = await fetch(`${this.baseUrl}/mcp`, {
      method: "POST",
      headers: this._headers(),
      body: JSON.stringify(rpcPayload),
      signal: AbortSignal.timeout(this.timeoutMs),
    });
    if (res.status === 202 || res.status === 204) return null;
    return res.json();
  }

  async find(filters = {}) {
    const resp = await this.mcpRpc({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name: "find", arguments: filters },
    });
    const text = resp?.result?.content?.[0]?.text;
    return text ? JSON.parse(text) : resp;
  }

  async describe(capabilityId) {
    const resp = await this.mcpRpc({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name: "describe", arguments: { capability_id: capabilityId } },
    });
    const text = resp?.result?.content?.[0]?.text;
    return text ? JSON.parse(text) : resp;
  }

  async account() {
    const resp = await this.mcpRpc({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name: "account", arguments: {} },
    });
    const text = resp?.result?.content?.[0]?.text;
    return text ? JSON.parse(text) : resp;
  }
}

export default DataToAI;
