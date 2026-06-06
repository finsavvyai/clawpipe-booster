// Wrap the Anthropic SDK with @clawpipe/booster.
// Booster.tryResolve() runs locally; if it returns null, fall through to Claude.
import Anthropic from '@anthropic-ai/sdk';
import { Booster } from '@clawpipe/booster';

const booster = new Booster();
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

async function ask(prompt) {
  const local = booster.tryResolve(prompt);
  if (local !== null) {
    return { source: 'booster', text: local };
  }
  const res = await anthropic.messages.create({
    model: 'claude-3-5-haiku-latest',
    max_tokens: 1024,
    messages: [{ role: 'user', content: prompt }],
  });
  return { source: 'anthropic', text: res.content[0].text };
}

console.log(await ask('Generate a UUID'));               // booster
console.log(await ask('Base64 encode hello'));           // booster
console.log(await ask('What is the capital of France')); // anthropic
