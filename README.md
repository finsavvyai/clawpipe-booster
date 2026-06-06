# @clawpipe/booster

**Skip unnecessary LLM calls.** A deterministic skip layer for production AI traffic.

Math, dates, regex, encoding, unit conversions, UUIDs, JSON formatting — and 240+ more deterministic prompts — resolved locally in microseconds. Zero LLM tokens. Zero runtime dependencies. Works with any provider SDK or gateway.

```
246 default rules · 268 tests · 0 runtime deps · 32 kB packed
```

## Why

A meaningful slice of production LLM traffic is deterministic. "Calculate 2 + 3", "Convert 10 km to miles", "Generate a UUID", "Format this JSON {...}", "Base64 encode hello". Sending those to GPT-4o or Claude costs tokens, latency, and dollars for an answer you can compute exactly with code.

`@clawpipe/booster` is the layer that catches those before they leave your machine.

## Install

```bash
npm install @clawpipe/booster
```

## Hello world — OpenAI SDK

```ts
import OpenAI from 'openai';
import { Booster } from '@clawpipe/booster';

const booster = new Booster();
const openai = new OpenAI();

async function ask(prompt: string) {
  const local = booster.tryResolve(prompt);
  if (local !== null) return local;       // skipped LLM
  const r = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
  });
  return r.choices[0].message.content;
}
```

## Hello world — Anthropic SDK

```ts
import Anthropic from '@anthropic-ai/sdk';
import { Booster } from '@clawpipe/booster';

const booster = new Booster();
const anthropic = new Anthropic();

async function ask(prompt: string) {
  const local = booster.tryResolve(prompt);
  if (local !== null) return local;       // skipped LLM
  const r = await anthropic.messages.create({
    model: 'claude-3-5-haiku-latest',
    max_tokens: 1024,
    messages: [{ role: 'user', content: prompt }],
  });
  return r.content[0].text;
}
```

## Works with any gateway

The Booster runs locally — it does not care what comes after it. Drop it in front of:

- **LiteLLM** — `const local = booster.tryResolve(prompt); if (local) return local; else fetch(LITELLM_URL, ...)`
- **Portkey** — same pattern; wrap `portkey.chat.completions.create(...)`
- **OpenRouter** — same pattern; wrap your OpenAI-compatible client
- **Cloudflare AI Gateway** — wrap `fetch(GATEWAY_URL, ...)`
- **Vanilla `fetch`** — wrap any HTTP call to any provider

The contract is one method: `booster.tryResolve(prompt) → string | null`. If non-null, the prompt is resolved locally and you have nothing to send.

## Public API

```ts
import { Booster, allDefaultRules, type BoosterRule } from '@clawpipe/booster';

const b = new Booster();            // loads all default rules
b.tryResolve('Calculate 2 + 3');    // '5'
b.tryResolve('Generate a UUID');    // 'a1b2...-...'
b.tryResolve('Tell me a joke');     // null  → call your LLM
b.ruleCount;                        // 246 (verified by build of v0.1.0)
b.addRule({                         // register your own
  name: 'ping',
  test: (i) => i === 'ping',
  resolve: () => 'pong',
});
```

You can also import individual rule packs and assemble your own Booster:

```ts
import { Booster, mathRules, encodingRules } from '@clawpipe/booster';

const minimal = new Booster();
// (Or construct one with just the packs you want — see source.)
```

## What's bundled

28 default rule packs: core (math/date/uuid/base64/json/unit-conversion), string, text, data, datetime, math, code, stats, encoding, finance, regex, format, color, dev, time, science, logic, misc, iso, crypto, aws, markup, geometry, string-extra, math-extra, physics, chemistry, music, finance-extra. Plus an M365 intent classifier (`classifyM365Intent`) for tenant-scoped tools.

All rules are pure functions. No network calls. No filesystem access. No `eval()` or `new Function()`.

## What's NOT bundled

By design, anything that needs side effects or external dispatch lives in opt-in companion packages:

- **`clawpipe-booster-browsing`** — natural-language → browser action descriptors (for browsing-skills, Playwright, etc.).

If you need one of those, install it explicitly and merge its rules into your Booster.

## Benchmark

The independent, reproducible benchmark of the Booster against a real prompt corpus lives at:

https://github.com/finsavvyai/clawpipe-booster-benchmark

It measures hit rate, latency saved, and token cost avoided per bucket. We do not claim a single headline percentage — your traffic distribution determines your savings.

## Verified facts (v0.1.0)

Every number on this page is reproducible from a clean checkout:

- **268 tests pass** — `npx vitest run` output: `Test Files 15 passed (15) · Tests 268 passed (268)`
- **246 rules at construction** — `node -e "console.log(new (require('@clawpipe/booster').Booster)().ruleCount)"`
- **Zero runtime dependencies** — `package.json` has no `dependencies` field
- **32.1 kB packed / 129.7 kB unpacked / 72 files** — `npm pack --dry-run`
- **35 source `.ts` files, all ≤ 200 lines** — `find src -name "*.ts" ! -name "*.test.ts" | xargs wc -l`

## License

MIT. Use it anywhere.

## Companion

`@clawpipe/booster` is the open-source skip layer. The managed [ClawPipe](https://clawpipe.ai) gateway adds telemetry, cost analytics, and multi-provider routing on top — optional, not required.
