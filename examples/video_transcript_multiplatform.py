#!/usr/bin/env python3
"""
Multi-platform video transcript extraction (Bilibili BV1 / Douyin / YouTube / TikTok)
via Data to AI (https://datatoai.app/v1/query).

Usage:
  export DATATOAI_API_KEY="sk_your_api_key"
  python3 examples/video_transcript_multiplatform.py bilibili BV1GJ411x7h7
  python3 examples/video_transcript_multiplatform.py youtube dQw4w9WgXcQ
"""

import json
import os
import sys
import urllib.request

CAPABILITY_BY_PLATFORM = {
    "bilibili": "bilibili.videos.transcript.get",
    "douyin": "douyin.videos.transcript.get",
    "youtube": "youtube.videos.transcript.get",
    "tiktok": "tiktok.videos.transcript.get",
}


def fetch_transcript(platform: str, video_id_or_url: str, api_key: str) -> dict:
    capability = CAPABILITY_BY_PLATFORM[platform]
    body = json.dumps(
        {
            "capability": capability,
            "params": {"id": video_id_or_url},
            "max_charge": "0.02",
        }
    ).encode("utf-8")
    req = urllib.request.Request(
        "https://datatoai.app/v1/query",
        data=body,
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            "User-Agent": "datatoai-mcp-example/1.0",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


if __name__ == "__main__":
    key = os.environ.get("DATATOAI_API_KEY", "").strip()
    if not key:
        print("Set DATATOAI_API_KEY first (https://datatoai.app/sign-up).", file=sys.stderr)
        sys.exit(1)
    plat = sys.argv[1] if len(sys.argv) > 1 else "bilibili"
    vid = sys.argv[2] if len(sys.argv) > 2 else "BV1GJ411x7h7"
    res = fetch_transcript(plat, vid, key)
    print(json.dumps(res, ensure_ascii=False, indent=2)[:2000])
