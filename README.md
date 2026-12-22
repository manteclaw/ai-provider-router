# AI Provider Router

**Multi-provider AI inference with automatic failover.**

Route your AI requests across Groq, OpenRouter, Mistral, Cerebras, NVIDIA, and Cloudflare Workers AI. If one provider fails or rate-limits, instantly failover to the next. Track latency and cost per provider.

## Usage

```yaml
- uses: manteclaw/ai-provider-router@v1
  with:
    prompt: 'Write a Python function to calculate Fibonacci numbers'
    task_type: 'code'
    providers: 'groq,cerebras,mistral'
    groq_api_key: ${{ secrets.GROQ_API_KEY }}
    mistral_api_key: ${{ secrets.MISTRAL_API_KEY }}
```

## Inputs

| Input | Required | Default | Description |
|-------|----------|---------|-------------|
| `prompt` | ✅ | — | The prompt to send |
| `task_type` | ❌ | `general` | Task category |
| `providers` | ❌ | `groq,openrouter,mistral,cerebras,nvidia,cloudflare` | Provider priority |
| `groq_api_key` | ❌ | — | Groq API key |
| `openrouter_api_key` | ❌ | — | OpenRouter API key |
| `mistral_api_key` | ❌ | — | Mistral API key |
| `cerebras_api_key` | ❌ | — | Cerebras API key |
| `nvidia_api_key` | ❌ | — | NVIDIA API key |
| `cloudflare_api_key` | ❌ | — | Cloudflare API key |
| `cloudflare_account_id` | ❌ | — | Cloudflare account ID |
| `max_tokens` | ❌ | `1024` | Max tokens |
| `temperature` | ❌ | `0.7` | Temperature |
| `timeout_seconds` | ❌ | `30` | Timeout per provider |
| `fail_on_error` | ❌ | `true` | Fail if all providers down |

## Outputs

| Output | Description |
|--------|-------------|
| `response` | AI-generated text |
| `provider_used` | Which provider succeeded |
| `latency_ms` | Response time |
| `tokens_used` | Token count |

## Pricing

**Free** on GitHub Marketplace. Optional sponsorship via GitHub Sponsors.

---
<!-- manteclaw-funnel -->
**More from Manteclaw:** free MCP server with 100 tools (no API key) — add `https://manteclaw-mcp-lite.fly.dev/mcp` to your MCP client. Paid per-call x402 APIs (signed receipts, five chains): https://manteclaw-x402.fly.dev/ · Offline dev-tool bundles: [Protocol Dev Toolkit](https://payhip.com/b/ek1vQ) and more at https://payhip.com/Manteclaw
