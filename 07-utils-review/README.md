# Utils

This folder contains a small TypeScript module of shared helpers. Each helper lives in its own file in `src/` (`slugify.ts`, `formatDuration.ts`, `parseIsoDate.ts`, `chunk.ts`) with a matching `*.test.ts`. `src/utils.ts` re-exports them all.

How to run (Node 22.12+): `npm install` then `npm test`
