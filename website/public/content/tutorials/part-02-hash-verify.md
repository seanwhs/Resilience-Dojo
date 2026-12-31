# Part 2 — Hash & Verify (Evidence Integrity)

> **Status:** Completed Part 0–8 | **Active:** Part 2 | **Next:** Part 3 — Log Parsing

## The Target

`app/src/core/hash.ts` — SHA-256 and SHA-1 digests over arbitrary bytes, with the exact reference values from Chapter 3 proven by tests: hash the evidence, hash the image, compare.

## The Concept

Web Crypto's `crypto.subtle.digest` does the actual work; the engineering subtlety is **what** you hash. In the app, evidence often arrives as a `Uint8Array` *view* into a larger buffer (the sample case concatenates a blob and a log). Calling `digest` on the view would hash the entire backing buffer, producing a digest of evidence you never meant to include. The module therefore copies the view into an exact-sized buffer first:

```ts
const view = data instanceof Uint8Array ? data : new Uint8Array(data);
const copy = new Uint8Array(view.byteLength);
copy.set(view);
const digest = await crypto.subtle.digest(algorithm, copy);
```

The second subtlety is output format. `digest` returns an `ArrayBuffer` of raw bytes; investigators need lowercase hex. The `toHex` helper pads each byte to two characters — and the test suite pins the known SHA-256 of the empty string (`e3b0c4…`) and of `"abc"` (`ba7816bf…`) so a formatting bug cannot hide.

## The Implementation

The full module is ~50 lines (`app/src/core/hash.ts`). Its public surface is deliberately small:

```ts
export type HashAlgorithm = 'SHA-256' | 'SHA-1';
export interface HashResult { algorithm: HashAlgorithm; hex: string; byteLength: number; }

export async function hashBytes(
  data: ArrayBuffer | Uint8Array,
  algorithm: HashAlgorithm = 'SHA-256',
): Promise<HashResult> { /* copy → digest → hex, as above */ }

export async function sha256Hex(data: ArrayBuffer | Uint8Array): Promise<string>;

export function digestsMatch(a: string, b: string): boolean {
  return a.toLowerCase() === b.toLowerCase();
}
```

`digestsMatch` is the tiny function that keeps verification honest: every compare in the app — and in the workbook's Lab 3 answer key — goes through it, case-insensitively, because a capitalized hex string is still the same digest.

## The Verification

`app/src/tests/hash.test.ts` asserts the four properties that matter:

1. **Known-answer test** — SHA-256 of empty input and of `"abc"` equal the published digests (this catches algorithm or encoding mistakes immediately).
2. **View safety** — hashing a 4-byte view of a 16-byte buffer yields the digest of those 4 bytes only.
3. **Determinism** — identical input, identical digest.
4. **Case-insensitive compare** — `digestsMatch('ABCDEF', 'abcdef')` is `true`.

```bash
npm test -- hash
```

Both hash tests pass in the reference repository. Notice the test for `byteLength === 4`: that single assertion is what proves the copy-then-digest strategy — delete the `copy.set(view)` lines and it fails.

Next: [Part 3 — Log Parsing](./part-03-log-parsing.md).
