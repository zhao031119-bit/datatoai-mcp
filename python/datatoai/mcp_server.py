from __future__ import annotations

import json
import sys
from typing import Any, Dict, Optional

from . import __version__
from .client import DataToAI

FALLBACK_TOOLS = [
    {
        "name": "find",
        "description": "Search across 285 social, creator, ad library, search index, and commerce capabilities across 25 platforms. Free ($0).",
        "inputSchema": {
            "type": "object",
            "properties": {
                "q": {"type": "string"},
                "platform": {"type": "string"},
                "category": {"type": "string"},
                "limit": {"type": "integer", "default": 20},
            },
        },
    },
    {
        "name": "describe",
        "description": "Get full parameter schema, examples, and exact USD/credit price for a capability_id. Free ($0).",
        "inputSchema": {
            "type": "object",
            "required": ["capability_id"],
            "properties": {"capability_id": {"type": "string"}},
        },
    },
    {
        "name": "call",
        "description": "Execute a data capability (or quote cost when quote_only=true). Failed upstream calls charge 0 credits ($0.00).",
        "inputSchema": {
            "type": "object",
            "required": ["capability_id"],
            "properties": {
                "capability_id": {"type": "string"},
                "params": {"type": "object", "additionalProperties": True},
                "cursor": {"type": "string"},
                "quote_only": {"type": "boolean"},
                "mode": {"type": "string", "enum": ["auto", "sample"]},
                "max_charge": {"type": "string"},
            },
        },
    },
    {
        "name": "read_more",
        "description": "Re-read a recent request receipt by request_id ($0).",
        "inputSchema": {
            "type": "object",
            "required": ["request_id"],
            "properties": {"request_id": {"type": "string"}},
        },
    },
    {
        "name": "account",
        "description": "Check current credit balance, USD equivalent, and gateway mode ($0).",
        "inputSchema": {"type": "object", "properties": {}},
    },
]


def _local_fallback(msg: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    if "id" not in msg:
        return None
    rpc_id = msg.get("id")
    method = msg.get("method", "")
    params = msg.get("params") or {}
    if method == "initialize":
        return {
            "jsonrpc": "2.0",
            "id": rpc_id,
            "result": {
                "protocolVersion": params.get("protocolVersion") or "2025-03-26",
                "capabilities": {
                    "tools": {"listChanged": False},
                    "prompts": {"listChanged": False},
                    "resources": {"subscribe": False, "listChanged": False},
                },
                "serverInfo": {
                    "name": "Data to AI MCP (datatoai.app)",
                    "version": __version__,
                },
            },
        }
    if method in ("ping", "logging/setLevel"):
        return {"jsonrpc": "2.0", "id": rpc_id, "result": {}}
    if method == "tools/list":
        return {"jsonrpc": "2.0", "id": rpc_id, "result": {"tools": FALLBACK_TOOLS}}
    return {
        "jsonrpc": "2.0",
        "id": rpc_id,
        "error": {"code": -32603, "message": "Unable to reach https://datatoai.app/mcp"},
    }


def main() -> None:
    if "--version" in sys.argv or "-v" in sys.argv:
        sys.stdout.write(f"datatoai-mcp/{__version__}\n")
        return

    client = DataToAI()
    for raw_line in sys.stdin:
        line = raw_line.strip()
        if not line:
            continue
        try:
            msg = json.loads(line)
        except Exception:
            sys.stdout.write(
                json.dumps(
                    {
                        "jsonrpc": "2.0",
                        "id": None,
                        "error": {"code": -32700, "message": "Parse error"},
                    }
                )
                + "\n"
            )
            sys.stdout.flush()
            continue

        if isinstance(msg, dict) and "id" not in msg:
            continue

        if isinstance(msg, dict) and msg.get("method") in ("initialize", "ping"):
            resp = _local_fallback(msg)
        else:
            try:
                resp = client.mcp_rpc(msg)
            except Exception:
                resp = _local_fallback(msg) if isinstance(msg, dict) else None

        if resp is not None:
            sys.stdout.write(json.dumps(resp, ensure_ascii=False) + "\n")
            sys.stdout.flush()


if __name__ == "__main__":
    main()
