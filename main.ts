// One-Line Tech Roast: write the single roast line to /output/entry.txt.
// The grader runs this with Node 22 (TypeScript stripped), no network, no secrets.
import { mkdirSync, writeFileSync } from 'node:fs';

const line =
  'You said the model was "reasoning" for forty seconds - it gave up, asked if you were still there, then offered five actionable takeaways for moving forward.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line, 'utf8');
