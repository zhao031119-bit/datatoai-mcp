from __future__ import annotations

import json
import os
import urllib.error
import urllib.request
from typing import Any, Dict, Optional

DEFAULT_BASE_URL = "https://datatoai.app"


class DataToAIError(Exception):
    """Raised when the Data to AI gateway returns a non-2xx HTTP error."""

    def __init__(
        self,
        message: str,
        status: int = 500,
        code: str = "datatoai_error",
        payload: Optional[Dict[str, Any]] = None,
    ) -> None:
        super().__init__(message)
        self.status = status
        self.code = code
        self.payload = payload


class DataToAI:
    """
    Zero-dependency Python SDK for Data to AI (https://datatoai.app).

    Example:
        from datatoai import DataToAI

        client = DataToAI(api_key="sk_...")
        quote = client.quote("xiaohongshu.notes.search", {"keyword": "防晒霜测评"})
        res = client.query("xiaohongshu.notes.search", {"keyword": "防晒霜测评"}, max_charge="0.01")
    """

    def __init__(
        self,
        api_key: Optional[str] = None,
        base_url: Optional[str] = None,
        timeout: float = 30.0,
    ) -> None:
        raw_key = (
            api_key
            if api_key is not None
            else os.environ.get("DATATOAI_API_KEY") or os.environ.get("API_KEY") or ""
        )
        self.api_key = raw_key.strip()
        raw_url = base_url or os.environ.get("DATATOAI_BASE_URL") or DEFAULT_BASE_URL
        self.base_url = raw_url.rstrip("/")
        self.timeout = timeout

    def _headers(self, extra: Optional[Dict[str, str]] = None) -> Dict[str, str]:
        headers: Dict[str, str] = {
            "Content-Type": "application/json",
            "Accept": "application/json",
            "User-Agent": "datatoai-python/1.1.0",
        }
        if self.api_key:
            auth = (
                self.api_key
                if self.api_key.startswith("Bearer ")
                else f"Bearer {self.api_key}"
            )
            headers["Authorization"] = auth
        if extra:
            headers.update(extra)
        return headers

    def query(
        self,
        capability: str,
        params: Optional[Dict[str, Any]] = None,
        *,
        cursor: Optional[str] = None,
        quote_only: bool = False,
        mode: Optional[str] = None,
        max_charge: Optional[str] = None,
        idempotency_key: Optional[str] = None,
    ) -> Dict[str, Any]:
        body: Dict[str, Any] = {
            "capability": capability,
            "params": params or {},
        }
        if cursor is not None:
            body["cursor"] = cursor
        if quote_only:
            body["quote_only"] = True
        if mode is not None:
            body["mode"] = mode
        if max_charge is not None:
            body["max_charge"] = str(max_charge)

        extra = {"Idempotency-Key": idempotency_key} if idempotency_key else None
        req = urllib.request.Request(
            f"{self.base_url}/v1/query",
            data=json.dumps(body).encode("utf-8"),
            headers=self._headers(extra),
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=self.timeout) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as exc:
            raw = exc.read().decode("utf-8", errors="replace")
            try:
                parsed = json.loads(raw)
            except Exception:
                parsed = None
            err_obj = (parsed or {}).get("error") or {}
            raise DataToAIError(
                err_obj.get("message") or f"HTTP {exc.code}",
                status=exc.code,
                code=err_obj.get("code") or "http_error",
                payload=parsed,
            ) from exc

    def quote(
        self, capability: str, params: Optional[Dict[str, Any]] = None
    ) -> Dict[str, Any]:
        """Run a free ($0.00) pre-flight price quote for any capability."""
        return self.query(capability, params, quote_only=True)

    def mcp_rpc(self, rpc_payload: Any) -> Any:
        req = urllib.request.Request(
            f"{self.base_url}/mcp",
            data=json.dumps(rpc_payload).encode("utf-8"),
            headers=self._headers(),
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=self.timeout) as resp:
            if resp.status in (202, 204):
                return None
            return json.loads(resp.read().decode("utf-8"))

    def find(
        self,
        q: str = "",
        *,
        platform: str = "",
        category: str = "",
        limit: int = 20,
    ) -> Dict[str, Any]:
        """Search 285 capabilities across 25 platforms ($0.00)."""
        resp = self.mcp_rpc(
            {
                "jsonrpc": "2.0",
                "id": 1,
                "method": "tools/call",
                "params": {
                    "name": "find",
                    "arguments": {
                        "q": q,
                        "platform": platform,
                        "category": category,
                        "limit": limit,
                    },
                },
            }
        )
        text = (((resp or {}).get("result") or {}).get("content") or [{}])[0].get("text")
        return json.loads(text) if text else resp

    def describe(self, capability_id: str) -> Dict[str, Any]:
        """Inspect parameter schema and USD/credit price for a capability_id ($0.00)."""
        resp = self.mcp_rpc(
            {
                "jsonrpc": "2.0",
                "id": 1,
                "method": "tools/call",
                "params": {
                    "name": "describe",
                    "arguments": {"capability_id": capability_id},
                },
            }
        )
        text = (((resp or {}).get("result") or {}).get("content") or [{}])[0].get("text")
        return json.loads(text) if text else resp

    def account(self) -> Dict[str, Any]:
        """Check current prepaid credit balance and USD equivalent ($0.00)."""
        resp = self.mcp_rpc(
            {
                "jsonrpc": "2.0",
                "id": 1,
                "method": "tools/call",
                "params": {"name": "account", "arguments": {}},
            }
        )
        text = (((resp or {}).get("result") or {}).get("content") or [{}])[0].get("text")
        return json.loads(text) if text else resp
