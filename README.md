# `giky` — Official CLI & Local Stdio MCP Server for Giky API

Zero-dependency Node.js 18+ CLI and local non-blocking Stdio MCP server for **[Giky API](https://gikyapi.com/)** — one unified async REST API and MCP gateway for **54 live AI image, video, 3D, vector, and music/audio models** (Seedance 2.5, Kling 4.0, HappyWan, Sora 2, Veo 3.1, Nano Banana 3, GPT Image 2.5, Midjourney, Suno, Udio, and more).

## Install

```bash
npm install -g giky
# or run without global install
npx giky models
```

## Quick Start

```bash
# Browse live catalog (no API key required)
giky models
giky models seedance --kind video
giky schema seedance-2-0-fast

# Authenticate (saved with 0600 permissions)
export GIKY_API_KEY="your-api-key"
giky balance

# Dry-run schema validation & micro-USD cost estimate
giky run seedance-2-0-fast -i prompt="Ocean waves at golden hour" -i resolution=720p -i duration_seconds=5 --max-usd 1.00 --validate --json

# Generate, poll, and download safely
giky run seedance-2-0-fast -i prompt="Ocean waves at golden hour" -i resolution=720p -i duration_seconds=5 --max-usd 1.00 --wait --out ./ocean.mp4
```

## Connect to Claude Code, Cursor & Codex (MCP)

```bash
# Hosted Streamable HTTP MCP (https://gikyapi.com/mcp)
giky setup mcp --client all --mode hosted

# Local zero-dependency Stdio MCP (with 20s timeout guard)
giky setup mcp --client claude --mode local --write
```

## Giky API SDK Ecosystem

| Language / Runtime | Package | Repository |
| --- | --- | --- |
| CLI + Local Stdio MCP (Node 18+) | [`giky`](https://www.npmjs.com/package/giky) | [`GikyAPI/giky-cli`](https://github.com/GikyAPI/giky-cli) |
| Dedicated MCP Server (npm) | [`gikyapi-mcp`](https://www.npmjs.com/package/gikyapi-mcp) | [`GikyAPI/gikyapi-mcp`](https://github.com/GikyAPI/gikyapi-mcp) |
| Vercel AI SDK Provider (npm) | [`gikyapi-ai-sdk-provider`](https://www.npmjs.com/package/gikyapi-ai-sdk-provider) | [`GikyAPI/gikyapi-ai-sdk-provider`](https://github.com/GikyAPI/gikyapi-ai-sdk-provider) |
| n8n Community Node (npm) | [`n8n-nodes-gikyapi`](https://www.npmjs.com/package/n8n-nodes-gikyapi) | [`GikyAPI/n8n-nodes-gikyapi`](https://github.com/GikyAPI/n8n-nodes-gikyapi) |
| JavaScript / TypeScript SDK (npm) | [`gikyapi`](https://www.npmjs.com/package/gikyapi) | [`GikyAPI/gikyapi-js`](https://github.com/GikyAPI/gikyapi-js) |
| Universal TypeScript (JSR / Deno / Bun) | [`@GikyAPI/gikyapi`](https://jsr.io/@GikyAPI/gikyapi) | [`GikyAPI/gikyapi-ts`](https://github.com/GikyAPI/gikyapi-ts) |
| Python 3.9+ SDK & CLI (PyPI) | [`gikyapi`](https://pypi.org/project/gikyapi/) | [`GikyAPI/gikyapi-python`](https://github.com/GikyAPI/gikyapi-python) |
| LangChain Integration (PyPI) | [`gikyapi-langchain`](https://pypi.org/project/gikyapi-langchain/) | [`GikyAPI/gikyapi-langchain`](https://github.com/GikyAPI/gikyapi-langchain) |
| Ruby (RubyGems) | [`gikyapi`](https://rubygems.org/gems/gikyapi) | [`GikyAPI/gikyapi-ruby`](https://github.com/GikyAPI/gikyapi-ruby) |
| Go 1.21+ (pkg.go.dev) | [`github.com/GikyAPI/gikyapi-go`](https://pkg.go.dev/github.com/GikyAPI/gikyapi-go) | [`GikyAPI/gikyapi-go`](https://github.com/GikyAPI/gikyapi-go) |
| PHP 8.1+ (Packagist) | [`GikyAPI/gikyapi-php`](https://packagist.org/packages/GikyAPI/gikyapi-php) | [`GikyAPI/gikyapi-php`](https://github.com/GikyAPI/gikyapi-php) |
| Dart / Flutter (pub.dev) | [`gikyapi`](https://pub.dev/packages/gikyapi) | [`GikyAPI/gikyapi-dart`](https://github.com/GikyAPI/gikyapi-dart) |
| .NET / C# (NuGet) | [`GikyApi`](https://www.nuget.org/packages/GikyApi) | [`GikyAPI/gikyapi-dotnet`](https://github.com/GikyAPI/gikyapi-dotnet) |
| D (DUB) | [`gikyapi`](https://code.dlang.org/packages/gikyapi) | [`GikyAPI/gikyapi-d`](https://github.com/GikyAPI/gikyapi-d) |
| Lua (LuaRocks) | [`gikyapi`](https://luarocks.org/modules/ningmengdev/gikyapi) | [`GikyAPI/gikyapi-lua`](https://github.com/GikyAPI/gikyapi-lua) |
| Swift (Swift Package Index) | [`gikyapi-swift`](https://swiftpackageindex.com/GikyAPI/gikyapi-swift) | [`GikyAPI/gikyapi-swift`](https://github.com/GikyAPI/gikyapi-swift) |
| Nim (Nimble) | [`gikyapi`](https://nimble.directory/pkg/gikyapi) | [`GikyAPI/gikyapi-nim`](https://github.com/GikyAPI/gikyapi-nim) |

## Links

- **Homepage:** [https://gikyapi.com/](https://gikyapi.com/)
- **Client Libraries & API Docs:** [https://gikyapi.com/docs/client-libraries/](https://gikyapi.com/docs/client-libraries/)
- **Model Catalog (54 Live Image, Video & Music Models):** [https://gikyapi.com/models/](https://gikyapi.com/models/)
- **Hosted & Local MCP Guide:** [https://gikyapi.com/docs/mcp/](https://gikyapi.com/docs/mcp/)
- **Pay-As-You-Go Pricing:** [https://gikyapi.com/pricing/](https://gikyapi.com/pricing/)

