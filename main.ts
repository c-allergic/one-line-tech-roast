// One-Line Tech Roast: write the single roast line to /output/entry.txt.
// The grader runs this with Node 22 (TypeScript stripped), no network, no secrets.
import { mkdirSync, writeFileSync } from 'node:fs';

const line =
  'I asked AI to write my obituary and it said "As an AI language model, I cannot - but here are five actionable takeaways for your loved ones."';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line, 'utf8');
