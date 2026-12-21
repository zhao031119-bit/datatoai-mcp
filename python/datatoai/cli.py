from __future__ import annotations

import argparse
import json
import sys

from . import __version__
from .client import DataToAI, DataToAIError
from .mcp_server import main as mcp_main


def main() -> None:
    parser = argparse.ArgumentParser(
        prog="datatoai",
        description="Data to AI (https://datatoai.app) — Unified 25-Platform Social & Commerce CLI & MCP Server",
    )
    parser.add_argument("--version", "-v", action="version", version=f"datatoai/{__version__}")
    sub = parser.add_subparsers(dest="cmd")

    sub.add_parser("mcp", help="Run the Data to AI MCP server over stdio")

    p_find = sub.add_parser("find", help="Search 285 capabilities across 25 platforms ($0.00)")
    p_find.add_argument("query", nargs="?", default="", help="Search keyword")
    p_find.add_argument("--platform", default="", help="Platform filter (e.g. xiaohongshu, douyin, tiktok)")

    p_desc = sub.add_parser("describe", help="Inspect parameter schema and exact USD price ($0.00)")
    p_desc.add_argument("capability_id", help="Capability ID (e.g. xiaohongshu.notes.search)")

    p_quote = sub.add_parser("quote", help="Run a free ($0.00) price quote")
    p_quote.add_argument("capability_id", help="Capability ID")
    p_quote.add_argument("params_json", nargs="?", default="{}", help="JSON params object")

    p_query = sub.add_parser("query", help="Execute a live query ($0.00 on upstream errors)")
    p_query.add_argument("capability_id", help="Capability ID")
    p_query.add_argument("params_json", nargs="?", default="{}", help="JSON params object")
    p_query.add_argument("--max-charge", default=None, help="Optional max USD spend cap (e.g. 0.02)")

    sub.add_parser("account", help="Check current credit balance ($0.00)")

    args = parser.parse_args()
    if args.cmd in (None, "mcp"):
        if args.cmd == "mcp":
            sys.argv = [sys.argv[0]]
            mcp_main()
            return
        parser.print_help()
        return

    client = DataToAI()
    try:
        if args.cmd == "find":
            out = client.find(args.query, platform=args.platform)
        elif args.cmd == "describe":
            out = client.describe(args.capability_id)
        elif args.cmd == "quote":
            out = client.quote(args.capability_id, json.loads(args.params_json))
        elif args.cmd == "query":
            out = client.query(
                args.capability_id,
                json.loads(args.params_json),
                max_charge=args.max_charge,
            )
        elif args.cmd == "account":
            out = client.account()
        else:
            parser.print_help()
            return
        sys.stdout.write(json.dumps(out, ensure_ascii=False, indent=2) + "\n")
    except DataToAIError as exc:
        sys.stderr.write(f"DataToAIError ({exc.status} {exc.code}): {exc}\n")
        sys.exit(1)


if __name__ == "__main__":
    main()
