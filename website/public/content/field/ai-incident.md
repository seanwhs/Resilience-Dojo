# Field card — AI system incident

> Your copilot hallucinated, leaked, deleted, or the AI vendor had a bad day. New failure mode, same discipline — plus a few moves of its own.

## What is actually failing? (four classes)

1. **The AI service is down** (vendor outage, quota, region loss) — treat as [supplier collapse](supplier-collapse): fallback workflow, comms, plan for weeks.
2. **The AI output is wrong** (hallucination, stale data, bad code) — quality incident: contain outputs, roll back the prompt/model/version, review what was published.
3. **The AI leaked or over-shared** (prompt injection, excessive permissions, cross-tenant data) — treat as a **data incident**: preserve logs, bound exposure, run the breach clocks.
4. **The AI took an action** (agent with tool access deleted data, mass-emailed, moved money) — treat as an **unauthorised change/incident**: the recovery question is "what did it touch, and can we reverse it?"

## First hour

1. **Contain the blast radius:** pause the feature/agent, revoke or freeze the credentials it used, stop scheduled pipelines. An AI with production credentials is a superuser with unpredictable judgement.
2. **Preserve:** conversation logs, prompt/completion records, tool-call traces, audit logs of actions taken. These are your evidence and your undo script.
3. **Bound the truth:** for wrong output — what did it publish/decide, for how long, who consumed it? Enumerate from logs, not from memory.
4. **Undo deliberately:** list every action the agent took; reverse in reverse order; reconcile like you would after any rogue automation — never trust "it should be fine now".

## AI-specific traps

- **Shared tenancy:** the same assistant serving every department means one bad retrieval scope leaks across departments. Check what data the runtime could reach, not what you intended it to reach.
- **Prompt injection is an attack surface:** if it read a poisoned document/webpage, everything after is untrusted. Find the injection source — that's patient zero.
- **Nobody knows the eval:** if there is no regression set for the assistant, you cannot prove the fix works. Build the eval from this incident's examples.
- **Vendor claims:** "fixed in the latest version" needs your own test set, like any supplier change.

## Governance after

- Per-agent permission model, least privilege, human approval gates for irreversible actions, logged tool calls, and a named owner. Update the [dependency mapper](/tools/dependencies): the AI vendor is a supplier; the agent's credentials are a single point of failure.
