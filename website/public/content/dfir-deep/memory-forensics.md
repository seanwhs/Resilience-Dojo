# Deep dive — Memory forensics in practice

Disk shows you what was saved. Memory shows you what was *running*: the process list before it was forged, the network connections that outlived their logs, the injection nobody's EDR caught, and the decryption keys that exist nowhere else. When an attacker lives entirely off stolen credentials and in-memory execution, RAM is the only place the intrusion still exists.

## Why RAM wins in 2026

- **Fileless execution.** PowerShell payloads, DLL-less loading, and in-memory implants never write a disk artefact to find.
- **Living-off-the-land.** `lolbins` — signed, legitimate binaries — leave few disk traces; their command lines live in memory.
- **Fork-and-run malware** rewrites its own image; the on-disk file is benign, the running code is not.
- **Encryption state.** Keys for ransomware, for C2 channels, and for the user's password vault exist in RAM while the process runs.

## Volatility 3: the working set

The modern toolchain is [Volatility 3](https://github.com/volatilityfoundation/volatility3) (the Python 3 rewrite; Volatility 2 is end-of-life and increasingly wrong for modern Windows builds). A practical first-hour sequence on a Windows capture:

```
vol -f mem.raw windows.info                 # build, architecture — sanity first
vol -f mem.raw windows.pslist               # the honest process list
vol -f mem.raw windows.pstree               # parent-child view — orphaned parents tell stories
vol -f mem.raw windows.cmdline              # command lines: LOLBins in the act
vol -f mem.raw windows.netscan              # sockets + their owning processes
vol -f mem.raw windows.malfind              # injected/private-memory regions
vol -f mem.raw windows.hivelist             # registry hives in memory
vol -f mem.raw windows.printkey --key "Software\Microsoft\Windows\CurrentVersion\Run"
```

What each answers: `pslist/pstree` establish ground truth against EDR's view; `cmdline` catches living-off-the-land behaviour; `netscan` recovers C2 destinations even when host logs rotated; `malfind` finds code where code should not be (VAD regions marked executable with anomalous headers); registry plugins recover persistence from hives the attacker thought were gone with the disk.

## The capture, done right

Memory evidence is destroyed by the capture itself. The order:

1. **Least invasive first.** Native OS capture (via an approved tool) for a live, responsive host.
2. **Agent capture** via EDR/management tooling when remote — often the *only* option, and good enough for the plugins above.
3. **Full physical access**: hardware acquisition for locked or heavily compromised endpoints.
4. **Then** disk/snapshot, then network logs. Write down the capture tool, version, and time in the custody log — the [custody builder](/tools/custody) models the entries.

Size expectations: a server capture runs 32–512 GB; plan storage and transfer before you need it. Hash the capture immediately (the [hash-and-verify tutorial](/learn/dfir/tutorials/part-02-hash-verify) shows the discipline).

## Telling the story

Memory rarely closes the case alone — it *aims* the rest of the investigation. The typical chain: `malfind` flags a suspicious region → dump it → the embedded C2 domain goes into the [IOC scanner](/tools/ioc) → `netscan` timestamps show beacon cadence → the beacon window bounds the disk artefact search → the Windows artifact timeline (Prefetch, event logs, $MFT) corroborates. One RAM finding turns a hunch into a hunt.

## Practise it

- Work the DFIR Lab modules on memory artefacts under [Lab](/lab).
- Run the timeline discipline from [Part 4 — Super Timeline](/learn/dfir/tutorials/part-04-timeline) against memory-derived timestamps.
- Classify the indicators you extract with the [IOC validator](/tools/ioc).

## Sources

- Volatility Foundation, Volatility 3 documentation and plugin reference.
- The Art of Memory Forensics (Hale, Ligh, Case, Levy) — foundational, still current in method.
- DFIR community practice: SANS FOR526/GCFA course material on memory-first triage.
