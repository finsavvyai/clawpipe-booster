// Wrap the OpenAI SDK with @clawpipe/booster.
// Booster.tryResolve() runs locally; if it returns null, fall through to OpenAI.
import OpenAI from 'openai';
import { Booster } from '@clawpipe/booster';

const booster = new Booster();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function ask(prompt) {
  const local = booster.tryResolve(prompt);
  if (local !== null) {
    return { source: 'booster', text: local };
  }
  const res = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
  });
  return { source: 'openai', text: res.choices[0].message.content };
}

console.log(await ask('Calculate 2 + 3'));          // booster
console.log(await ask('Convert 10 km to miles'));   // booster
console.log(await ask('Tell me a joke'));           // openai
