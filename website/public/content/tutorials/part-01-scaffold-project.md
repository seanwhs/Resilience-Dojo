# Part 1 — Scaffolding the Project

> **Status:** Completed Part 0–8 | **Active:** Part 1 | **Next:** Part 2 — Hash & Verify

## The Target

A minimal Vite + TypeScript project that (a) fails the build on any type error, (b) runs Vitest with zero configuration surprises, and (c) builds with a **relative** base so it can be embedded anywhere — the foundation for the GitHub Pages deployment in Part 8.

## The Concept

Vite is the builder, `tsc --noEmit` is the type gate, Vitest is the test runner. Keeping the type check as a separate script step (rather than relying on Vite's esbuild transform, which ignores type errors) means a type error can never reach a built artifact. The `base: './'` decision is a forensics-portal constraint: the lab is served from `/app/` inside the portal, so absolute `/assets/...` paths would break the moment the site lives under a GitHub Pages sub-path.

## The Implementation

**`app/package.json`** declares the toolchain and four scripts:

```json
{
  "name": "dfir-lab",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "engines": { "node": ">=22" },
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build",
    "test": "vitest run",
    "preview": "vite preview --port 5175"
  },
  "devDependencies": {
    "@types/node": "^26.6.12",
    "typescript": "^5.9.3",
    "vite": "^7.3.0",
    "vitest": "^3.2.4"
  }
}
```

**`app/tsconfig.json`** turns on the strict set that catches the bugs forensics code cares about (array index access, unchecked narrowing):

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "types": ["vite/client"],
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "isolatedModules": true,
    "skipLibCheck": true,
    "noEmit": true
  },
  "include": ["src", "vite.config.ts", "vitest.config.ts"]
}
```

**`app/vite.config.ts`** pins the relative base and honors an optional override:

```ts
import { defineConfig } from 'vite';

const base = process.env.VITE_BASE ?? './';

export default defineConfig({
  base,
  build: { target: 'es2022', outDir: 'dist', assetsDir: 'assets', sourcemap: false },
  server: { port: 5175, strictPort: true },
});
```

**`app/vitest.config.ts`** keeps tests in a Node environment — the core modules are pure, so they need no browser:

```ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/tests/**/*.test.ts'],
  },
});
```

Finally, **`app/index.html`** mounts the shell (`<div id="app">`) and loads `/src/ui/main.ts` as a module — you will build that file in Part 7.

## The Verification

```bash
npm install && npx tsc --noEmit && echo "TSC PASS"
```

`TSC PASS` with zero test failures after adding a trivial placeholder test file proves the scaffold. In the repository the first real test arrives in Part 2; if you are following along with an empty `src/`, write this one-line sanity check in `src/tests/scaffold.test.ts`, run `npm test`, and delete the file afterward:

```ts
import { expect, it } from 'vitest';
it('scaffold runs', () => expect(true).toBe(true));
```

Next: [Part 2 — Hash & Verify](./part-02-hash-verify.md).
