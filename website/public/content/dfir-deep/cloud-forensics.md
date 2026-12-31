# Deep dive — Cloud & container forensics

Disk forensics assumes a machine you can image. Cloud forensics assumes a machine someone else owns, running somewhere you cannot see, whose "disk" might be a snapshot in a different region. A 2026 systematic mapping study of cloud forensic tooling identified three recurring challenges — **evidence volatility, data scale, and trust in provider-controlled infrastructure** — and they organise everything else you need to know.

## Challenge 1: Evidence volatility, at cloud speed

On premises, a powered-off server keeps its disk for months. In the cloud, infrastructure is ephemeral by design: autoscaled instances appear, serve, and vanish; serverless functions live for milliseconds; managed services overwrite constantly; and the *actual* evidence often lives in **provider-held logs** with retention windows measured in days unless you extended them last quarter.

Order of volatility still applies, but the sources change:

- **Instance memory** — still the richest source; capture it from the OS if the instance is live.
- **Snapshots/AMIs** — the cloud equivalent of imaging, *before* the instance is terminated.
- **Control-plane logs** — CloudTrail-type audit logs, provider-side resource logs, and access logs on object storage: who created what, who modified what, who *deleted* what. This is cloud evidence with no disk equivalent.
- **Application and identity logs** — SaaS audit logs and IdP sign-in logs decide most cloud incidents.

## Challenge 2: Scale

The estate's logs exceed what a single analyst reads in a career. Practically, cloud DFIR is a query discipline: define the time window, the principals, and the resource identifiers, then aggregate. The unit of analysis shifts from "the file" to "the API call" — and the timeline you build is an API-call timeline, like the [super-timeline lesson](/learn/dfir/tutorials/part-04-timeline) teaches, but sourced from audit logs instead of a disk.

Containers sharpen the problem: pods are disposable, image layers are shared, and "the compromised host" may have been recycled an hour ago. Evidence anchors become **image digests, registry logs, node memory, and the orchestrator's audit trail** (who exec'd into which pod, who mounted what). Preserve the image digest; rebuild the layer history from it.

## Challenge 3: Trust in provider-controlled infrastructure

You are asking the platform to give you evidence about itself. Three disciplines keep that honest:

1. **Independence where possible.** Pull logs through APIs into your own retention, with your own access controls, at incident time — do not rely on viewing them in the provider's console later.
2. **Metadata integrity.** Record the API call, the response envelope, and the time — the cloud equivalent of the acquisition hash. Your chain-of-custody log should have an entry per provider API pull (the [custody builder](/tools/custody) handles this).
3. **Know the shared responsibility line.** What the provider logs vs what you must log is contract detail that must be settled *before* the incident — it is a supplier-review question, not an incident-time discovery.

## The workflow that works

1. **Contain without destroying**: revoke tokens and sessions (identity is the new perimeter), quarantine instances, *then* snapshot.
2. **Capture in volatility order**: memory → snapshots → control-plane logs → application logs. Extend log retention immediately; retention windows do not wait for your response call.
3. **Build the two timelines**: one for the workload (process, file, network) and one for the control plane (who created, modified, deleted, assumed which role). The intersection is usually the intrusion story.
4. **Assume the attacker read the logs too**: cloud consoles are readable by whoever holds the credentials — another reason isolated, out-of-band retention matters.

## Practise it

- [Crisis Command: *The 72-hour clock*](/sim) — a cloud storage misconfiguration with an evidence-capture decision early.
- [Chain-of-custody builder](/tools/custody) — log provider API pulls as custody events.
- [IOC validator](/tools/ioc) — classify the indicators your audit-log timeline produces.

## Sources

- Idugboe, F., *Cloud Forensic Tools and Storage: A Systematic Mapping Study* (2026): volatility, scale and provider trust as the three major challenges.
- Cloud provider audit-log documentation (CloudTrail/GCP/Azure activity logs); shared-responsibility guidance.
- DFIR community practice: CSIRT cloud playbooks; O'REILLY *Cloud Forensics* literature.
