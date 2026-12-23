import { writeFileSync, mkdirSync } from 'node:fs';

// One line: a review left by your house keys. Gate: at most 160 characters.
const LINE =
  '1 star. Left in the bowl by the door for three days, forgotten during a thunderstorm, and still expected to open the lock on the first try. Do not recommend.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', LINE + '\n');
