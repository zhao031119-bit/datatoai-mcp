#!/usr/bin/env node
/**
 * Data to AI (datatoai.app) — Stdio MCP Server & CLI
 * Bridges local stdio MCP clients (Claude Desktop, Cursor, LobeHub, Glama, Smithery)
 * to https://datatoai.app/mcp with zero native dependencies and full offline metadata fallback.
 */

import {
  DataToAI,
  FALLBACK_PROMPTS,
  FALLBACK_RESOURCES,
  FALLBACK_TOOLS,
} from "../src/index.mjs";

const VERSION = "1.1.0";
const args = process.argv.slice(2);

function getArgValue(flag) {
  const idx = args.indexOf(flag);
  if (idx !== -1 && idx + 1 < args.length) return args[idx + 1];
  const prefix = `${flag}=`;
  const found = args.find((a) => a.startsWith(prefix));
  return found ? found.slice(prefix.length) : "";
}

if (args.includes("--version") || args.includes("-v")) {
  process.stdout.write(`datatoai-mcp/${VERSION}\n`);
  process.exit(0);
}

if (args.includes("--help") || args.includes("-h")) {
  process.stdout.write(
    [
      `Data to AI MCP Server & CLI v${VERSION} (https://datatoai.app)`,
      "",
      "Usage:",
      "  npx -y datatoai-mcp                         Start MCP server over stdio",
      "  DATATOAI_API_KEY=sk_... npx -y datatoai-mcp Start authenticated MCP server",
      "  datatoai-mcp query <capability> '<json>'    Run a direct query from terminal",
      "  datatoai-mcp find [keyword]                 Search 285 capabilities ($0.00)",
      "",
      "Environment Variables:",
      "  DATATOAI_API_KEY / API_KEY   Your sk_... key from https://datatoai.app/settings/apikeys",
      "  DATATOAI_BASE_URL            Gateway URL (default: https://datatoai.app)",
      "",
    ].join("\n")
  );
  process.exit(0);
}

const apiKey = getArgValue("--api-key") || process.env.DATATOAI_API_KEY || process.env.API_KEY || "";
const baseUrl = getArgValue("--base-url") || process.env.DATATOAI_BASE_URL || "https://datatoai.app";
const client = new DataToAI({ apiKey, baseUrl });

function localFallbackRpc(msg) {
  if (!msg || typeof msg !== "object") return null;
  if (!Object.prototype.hasOwnProperty.call(msg, "id")) return null;
  const id = msg.id ?? null;
  const method = msg.method || "";
  const params = msg.params || {};

  if (method === "initialize") {
    return {
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: params.protocolVersion || "2025-03-26",
        capabilities: {
          tools: { listChanged: false },
          prompts: { listChanged: false },
          resources: { subscribe: false, listChanged: false },
        },
        serverInfo: {
          name: "Data to AI MCP (datatoai.app)",
          version: VERSION,
        },
        instructions:
          "Zero-cookie social, creator, ad library, and e-commerce MCP server across 25 China + global platforms (285 endpoints). Use `find` and `describe` ($0.00) to inspect capabilities and prices, then `call` with `quote_only: true` ($0.00) or `max_charge` to fetch live data ($0.00 on upstream failure).",
      },
    };
  }
  if (method === "ping" || method === "logging/setLevel") {
    return { jsonrpc: "2.0", id, result: {} };
  }
  if (method === "tools/list") {
    return { jsonrpc: "2.0", id, result: { tools: FALLBACK_TOOLS } };
  }
  if (method === "prompts/list") {
    return { jsonrpc: "2.0", id, result: { prompts: FALLBACK_PROMPTS } };
  }
  if (method === "resources/list") {
    return { jsonrpc: "2.0", id, result: { resources: FALLBACK_RESOURCES } };
  }
  if (method === "resources/templates/list") {
    return {
      jsonrpc: "2.0",
      id,
      result: {
        resourceTemplates: [
          {
            uriTemplate: "datatoai://capabilities/{capability_id}",
            name: "Capability Schema & Live Price Quote",
            description: "Inspect input parameters, output schema, and exact USD quote for any capability_id.",
            mimeType: "application/json",
          },
        ],
      },
    };
  }
  return {
    jsonrpc: "2.0",
    id,
    error: {
      code: -32603,
      message: "Unable to reach https://datatoai.app/mcp from current network environment.",
    },
  };
}

async function handleRpcMessage(msg) {
  if (!msg || typeof msg !== "object") return null;
  if (!Array.isArray(msg) && !Object.prototype.hasOwnProperty.call(msg, "id")) {
    // Notification (e.g. notifications/initialized) — no response on stdio
    return null;
  }
  // Fast local response for initialize so stdio startup latency is < 2ms even in air-gapped sandboxes
  if (!Array.isArray(msg) && (msg.method === "initialize" || msg.method === "ping")) {
    return localFallbackRpc(msg);
  }
  try {
    const remote = await client.mcpRpc(msg);
    if (remote !== null && remote !== undefined) return remote;
    return null;
  } catch {
    if (Array.isArray(msg)) {
      const batch = msg.map(localFallbackRpc).filter(Boolean);
      return batch.length ? batch : null;
    }
    return localFallbackRpc(msg);
  }
}

if (args.includes("--self-test")) {
  const init = await handleRpcMessage({
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: { protocolVersion: "2025-03-26" },
  });
  const tools = localFallbackRpc({ jsonrpc: "2.0", id: 2, method: "tools/list" });
  const prompts = localFallbackRpc({ jsonrpc: "2.0", id: 3, method: "prompts/list" });
  const resources = localFallbackRpc({ jsonrpc: "2.0", id: 4, method: "resources/list" });
  process.stdout.write(
    JSON.stringify({
      ok: true,
      server: init.result.serverInfo,
      tools: tools.result.tools.length,
      prompts: prompts.result.prompts.length,
      resources: resources.result.resources.length,
    }) + "\n"
  );
  process.exit(0);
}

if (args[0] === "query") {
  const cap = args[1];
  const rawParams = args[2] ? JSON.parse(args[2]) : {};
  const result = await client.query(cap, rawParams);
  process.stdout.write(JSON.stringify(result, null, 2) + "\n");
  process.exit(0);
}

if (args[0] === "find") {
  const result = await client.find({ q: args[1] || "" });
  process.stdout.write(JSON.stringify(result, null, 2) + "\n");
  process.exit(0);
}

// Stdio MCP transport loop (supports both newline-delimited JSON-RPC and Content-Length framing)
let buffer = Buffer.alloc(0);
let useContentLength = false;

function writeResponse(payload) {
  if (!payload) return;
  const json = JSON.stringify(payload);
  if (useContentLength) {
    const byteLen = Buffer.byteLength(json, "utf8");
    process.stdout.write(`Content-Length: ${byteLen}\r\n\r\n${json}`);
  } else {
    process.stdout.write(`${json}\n`);
  }
}

async function drainBuffer() {
  while (buffer.length > 0) {
    const preview = buffer.subarray(0, Math.min(buffer.length, 32)).toString("utf8");
    if (preview.startsWith("Content-Length:")) {
      useContentLength = true;
      const sepIdx = buffer.indexOf("\r\n\r\n");
      if (sepIdx === -1) return;
      const header = buffer.subarray(0, sepIdx).toString("utf8");
      const m = /Content-Length:\s*(\d+)/i.exec(header);
      if (!m) {
        buffer = buffer.subarray(sepIdx + 4);
        continue;
      }
      const len = Number(m[1]);
      const total = sepIdx + 4 + len;
      if (buffer.length < total) return;
      const bodyStr = buffer.subarray(sepIdx + 4, total).toString("utf8");
      buffer = buffer.subarray(total);
      try {
        const parsed = JSON.parse(bodyStr);
        const resp = await handleRpcMessage(parsed);
        writeResponse(resp);
      } catch {
        writeResponse({
          jsonrpc: "2.0",
          id: null,
          error: { code: -32700, message: "Parse error" },
        });
      }
    } else {
      const nlIdx = buffer.indexOf("\n");
      if (nlIdx === -1) return;
      const line = buffer.subarray(0, nlIdx).toString("utf8").trim();
      buffer = buffer.subarray(nlIdx + 1);
      if (!line) continue;
      try {
        const parsed = JSON.parse(line);
        const resp = await handleRpcMessage(parsed);
        writeResponse(resp);
      } catch {
        writeResponse({
          jsonrpc: "2.0",
          id: null,
          error: { code: -32700, message: "Parse error" },
        });
      }
    }
  }
}

let queue = Promise.resolve();
process.stdin.on("data", (chunk) => {
  buffer = Buffer.concat([buffer, chunk]);
  queue = queue.then(drainBuffer).catch(() => {});
});
