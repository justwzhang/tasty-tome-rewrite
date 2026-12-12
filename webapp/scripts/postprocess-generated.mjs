// Post-processes the generated runtime.ts so it compiles under the project's
// strict tsconfig (noImplicitOverride). The typescript-fetch template emits
// `constructor(public cause: Error, ...)` in FetchError, which clashes with the
// ES2022 Error.cause member and triggers TS4115. We add the `override` modifier.
// Run via: npm run update-api

import fs from 'node:fs';
import path from 'node:path';

const runtimeFile = path.join('src', 'app', 'core', 'api', 'generated', 'runtime.ts');

if (!fs.existsSync(runtimeFile)) {
  console.log('runtime.ts not found; skipping post-process');
  process.exit(0);
}

let src = fs.readFileSync(runtimeFile, 'utf8');

// Only patch the FetchError constructor's `cause` parameter property.
const before = src;
src = src.replace(
  /constructor\(public cause: Error, msg\?: string\)/,
  'constructor(public override cause: Error, msg?: string)'
);

if (src !== before) {
  fs.writeFileSync(runtimeFile, src);
  console.log('post-process: added `override` to FetchError.cause');
} else {
  console.log('post-process: no changes needed');
}
