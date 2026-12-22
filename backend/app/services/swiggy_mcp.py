
import asyncio
import json
import threading
import webbrowser

from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

import httpx

from mcp import ClientSession
from mcp.client.auth import OAuthClientProvider, TokenStorage
from mcp.client.streamable_http import streamable_http_client
from mcp.shared.auth import (
    OAuthClientInformationFull,
    OAuthClientMetadata,
    OAuthToken,
)

SERVER_URL = "https://mcp.swiggy.com/food"
REDIRECT_URI = "http://localhost:3030/callback"
TOKEN_DIR = Path(__file__).resolve().parents[2] / ".swiggy_tokens"
TOKEN_FILE = TOKEN_DIR / "oauth.json"


class FileTokenStorage(TokenStorage):
    def __init__(self):
        TOKEN_DIR.mkdir(parents=True, exist_ok=True)
        self.tokens = None
        self.client_info = None

        if TOKEN_FILE.exists():
            data = json.loads(TOKEN_FILE.read_text(encoding="utf-8"))

            if data.get("tokens"):
                self.tokens = OAuthToken.model_validate(data["tokens"])

            if data.get("client_info"):
                self.client_info = OAuthClientInformationFull.model_validate(
                    data["client_info"]
                )

    def save(self):
        TOKEN_FILE.write_text(
            json.dumps(
                {
                    "tokens": (
                        self.tokens.model_dump(mode="json")
                        if self.tokens else None
                    ),
                    "client_info": (
                        self.client_info.model_dump(mode="json")
                        if self.client_info else None
                    ),
                },
                indent=2,
            ),
            encoding="utf-8",
        )

    async def get_tokens(self):
        return self.tokens

    async def set_tokens(self, tokens):
        self.tokens = tokens
        self.save()

    async def get_client_info(self):
        return self.client_info

    async def set_client_info(self, client_info):
        self.client_info = client_info
        self.save()


class OAuthCallbackServer:
    def __init__(self):
        self.event = threading.Event()
        self.data = {}
        callback = self

        class Handler(BaseHTTPRequestHandler):
            def do_GET(self):
                parsed = urlparse(self.path)

                if parsed.path != "/callback":
                    self.send_error(404)
                    return

                params = parse_qs(parsed.query)

                callback.data = {
                    "code": params.get("code", [None])[0],
                    "state": params.get("state", [None])[0],
                    "error": params.get("error", [None])[0],
                }

                self.send_response(200)
                self.send_header("Content-Type", "text/html")
                self.end_headers()
                self.wfile.write(
                    b"<h2>Swiggy authorization received. You can close this tab.</h2>"
                )
                callback.event.set()

            def log_message(self, *args):
                pass

        self.server = HTTPServer(("localhost", 3030), Handler)
        self.thread = threading.Thread(
            target=self.server.serve_forever,
            daemon=True,
        )

    def start(self):
        self.thread.start()

    def stop(self):
        self.server.shutdown()
        self.server.server_close()

    async def wait_for_callback(self):
        received = await asyncio.to_thread(self.event.wait, 300)

        if not received:
            raise TimeoutError("Swiggy authorization timed out.")

        if self.data.get("error") or not self.data.get("code"):
            raise RuntimeError("Swiggy authorization failed.")

        return self.data["code"], self.data["state"]


def build_search_arguments(schema, query):
    properties = schema.get("properties", {})
    required = schema.get("required", [])
    arguments = {}

    for name in properties:
        key = name.lower()

        if key in (
            "query",
            "search_query",
            "searchterm",
            "search_term",
        ):
            arguments[name] = query

        elif key in ("latitude", "lat"):
            arguments[name] = 21.1458

        elif key in ("longitude", "lng", "lon"):
            arguments[name] = 79.0882

        elif key in ("page", "page_number"):
            arguments[name] = 1

        elif key in ("limit", "page_size"):
            arguments[name] = 10

    missing = [name for name in required if name not in arguments]

    if missing:
        raise RuntimeError(
            "Restaurant search requires unsupported parameters: "
            + ", ".join(missing)
        )

    return arguments


def serialize_result(result):
    structured = getattr(result, "structuredContent", None)

    if structured is None:
        structured = getattr(result, "structured_content", None)

    if structured is not None:
        return structured

    output = []

    for item in result.content or []:
        if hasattr(item, "text"):
            raw_text = item.text

            try:
                output.append(json.loads(raw_text))
            except (TypeError, ValueError):
                output.append(raw_text)

        elif hasattr(item, "model_dump"):
            output.append(item.model_dump(mode="json"))

        else:
            output.append(str(item))

    return output


async def search_restaurants(query: str):
    callback = OAuthCallbackServer()
    callback.start()

    async def open_browser(url):
        print("Opening Swiggy authorization in your browser...")
        webbrowser.open(url)

    oauth = OAuthClientProvider(
        server_url=SERVER_URL,
        client_metadata=OAuthClientMetadata(
            client_name="CampusBatch",
            redirect_uris=[REDIRECT_URI],
            grant_types=["authorization_code", "refresh_token"],
            response_types=["code"],
        ),
        storage=FileTokenStorage(),
        redirect_handler=open_browser,
        callback_handler=callback.wait_for_callback,
    )

    try:
        async with httpx.AsyncClient(
            auth=oauth,
            timeout=httpx.Timeout(30, read=300),
        ) as http_client:

            async with streamable_http_client(
                SERVER_URL,
                http_client=http_client,
            ) as (read_stream, write_stream, _):

                async with ClientSession(
                    read_stream,
                    write_stream,
                ) as session:

                    await session.initialize()

                    tools = await session.list_tools()

                    search_tool = next(
                        (
                            tool for tool in tools.tools
                            if tool.name == "search_restaurants"
                        ),
                        None,
                    )

                    if search_tool is None:
                        raise RuntimeError(
                            "Swiggy restaurant search tool is unavailable."
                        )

                    arguments = build_search_arguments(
                        search_tool.inputSchema,
                        query,
                    )

                    result = await session.call_tool(
                        "search_restaurants",
                        arguments=arguments,
                    )

                    if result.isError:
                        raise RuntimeError(
                            "Swiggy restaurant search failed."
                        )

                    return serialize_result(result)

    finally:
        if callback.thread.is_alive():
            callback.stop()


if __name__ == "__main__":
    results = asyncio.run(search_restaurants("pizza"))
    print(json.dumps(results, indent=2, ensure_ascii=False, default=str))
