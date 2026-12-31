# Part 5 — File Carving (signatures from raw bytes)

> **Status:** Completed Part 0–8 | **Active:** Part 5 | **Next:** Part 6 — IOC Scanner

## The Target

`app/src/core/carver.ts` — recover JPEG and PNG segments from raw evidence buffers, hash every carve, and flag truncation instead of failing.

## The Concept

Carving ignores the file system entirely: scan bytes for a start signature, find the matching end signature, extract the range between them. The signatures live in the module as constant patterns:

```text
JPEG: FF D8 FF ............. FF D9          (SOI + marker byte ... EOI)
PNG:  89 50 4E 47 0D 0A 1A 0A ............. 49 45 4E 44 AE 42 60 82
      └── 8-byte signature ──┘              └── IEND chunk + CRC ──┘
```

Teaching-grade honesty is built in: end markers can also occur inside compressed payload regions, so this carver reports what it finds rather than pretending to be heuristically perfect — and every carve is SHA-256 hashed so a result can be re-verified later, exactly like any other piece of evidence. A segment with a start marker but no end marker is **still reported**, with `complete: false` — in the workbook's Lab 5 that finding is the anti-forensics lesson: something overwrote the tail.

## The Implementation

The scanner walks the buffer once. On a JPEG SOI match it searches forward for the nearest `FF D9`, slices the range, hashes it, records a `CarvedFile`, and resumes scanning *after* the carve (so ranges never overlap). PNG works the same with its 8-byte signature and IEND pattern:

```ts
export interface CarvedFile {
  index: number;              // 1-based ordinal
  type: 'jpeg' | 'png';
  offsetBytes: number;
  sizeBytes: number;
  sha256: string;
  previewHex: string;         // first 32 bytes for quick triage
  complete: boolean;
}

export async function carveImages(
  data: ArrayBuffer,
  options?: CarveOptions,
): Promise<CarvedFile[]>;
```

`carveImages` is async only because it hashes each slice — a nice consequence of the design is that the carve report is self-verifying out of the box.

## The Verification

`app/src/tests/carver.test.ts` builds synthetic buffers byte-by-byte and asserts:

1. A JPEG between filler bytes is found at the right offset with the right size, and its `sha256` equals `sha256Hex` of the exact slice.
2. A PNG carve includes the IEND chunk **plus CRC** in `sizeBytes`.
3. A start-marker-only JPEG comes back `complete: false` with the full remaining length.
4. Multiple segments are found and never overlap (`a.offset + a.size <= b.offset`).
5. A signature-free buffer yields `[]`.

Run `npm test -- carver` (five tests pass). The fixtures test then carves the sample USB blob and asserts the real teaching scenario: at least two complete JPEGs, one PNG, and one deliberately truncated JPEG — Case 2026-DFIR-0042's wipe attempt.

Next: [Part 6 — IOC Scanner](./part-06-ioc-scanner.md).
