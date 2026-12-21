#!/usr/bin/env python3
"""
Zero-cookie Xiaohongshu (RedNote) search & comment fetch via Data to AI (https://datatoai.app).
No personal Xiaohongshu account, Playwright browser, or xsec_token reverse-engineering required.

Usage:
  export DATATOAI_API_KEY="sk_your_api_key"   # Get $0.10 free credit at https://datatoai.app/sign-up
  python3 examples/xiaohongshu_no_cookie_rest.py
"""

import json
import os
import sys
import urllib.request

API_URL = "https://datatoai.app/v1/query"
API_KEY = os.environ.get("DATATOAI_API_KEY", "").strip()


def datatoai_query(capability: str, params: dict, quote_only: bool = False, max_charge: str = "0.02") -> dict:
    payload = json.dumps(
        {
            "capability": capability,
            "params": params,
            "quote_only": quote_only,
            "max_charge": max_charge,
        }
    ).encode("utf-8")
    req = urllib.request.Request(
        API_URL,
        data=payload,
        headers={
            "Authorization": f"Bearer {API_KEY}",
            "Content-Type": "application/json",
            "User-Agent": "datatoai-mcp-example/1.0",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def main() -> None:
    if not API_KEY:
        print("Set DATATOAI_API_KEY first (claim $0.10 free credit at https://datatoai.app/sign-up).", file=sys.stderr)
        sys.exit(1)

    # 1. Free pre-flight price quote ($0.00)
    quote = datatoai_query("xiaohongshu.notes.search", {"keyword": "露营装备推荐"}, quote_only=True)
    print("1) Free price quote ($0.00):", json.dumps(quote.get("billing", quote), ensure_ascii=False))

    # 2. Live zero-cookie Xiaohongshu note search ($0.00 on upstream failure)
    result = datatoai_query("xiaohongshu.notes.search", {"keyword": "露营装备推荐"})
    items = result.get("data", {}).get("items", [])
    print(f"2) Fetched {len(items)} Xiaohongshu notes | charged={result.get('billing', {}).get('charged')}")
    for item in items[:3]:
        print("  -", item.get("id"), item.get("title") or item.get("text", "")[:40])


if __name__ == "__main__":
    main()
