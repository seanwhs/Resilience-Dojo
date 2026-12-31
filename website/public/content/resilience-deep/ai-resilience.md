# Deep dive — AI & operational resilience

Two questions are now on every resilience agenda: *what happens when the AI we depend on goes down?* and *what does AI change about how we respond?* Both deserve the same discipline you apply to any other dependency.

## AI as a dependency

The estate already runs on models: coding assistants, support chatbots, document summarisation, fraud scoring, marketing generation, and increasingly, decision support in operations. Treating them like any other Tier-1 dependency means answering the boring questions honestly:

- **Where does the model run, and who else fails with it?** A single-model API outage is a concentration event — the [dependency mapper](/tools/dependencies) question "who shares this platform?" now applies to your AI vendor.
- **What is the degraded mode?** If the chatbot is down, does support fall back to trained humans with documentation, or does nothing exist below it? Resilience of an AI-augmented service = the plan for running *without* the AI.
- **What is the blast radius of a wrong answer?** A summariser error is an annoyance; a fraud-scoring error is a regulatory event. Classify AI outputs by consequence, and keep humans on the consequential path.
- **RPO for knowledge.** Retrieval systems drift; indexes rebuild; context caches expire. The data-freshness question is an RPO question wearing a new coat.

## Shadow AI: the unmanaged dependency

IBM's *Cost of a Data Breach Report 2025* found that **one in five organisations** reported breaches linked to **shadow AI** — unsanctioned AI tools and implementations — and that breaches involving shadow AI cost roughly **$670,000 more** on average. The pattern is familiar from every unmanaged technology wave: employees route real data through ungoverned services, nobody owns the outage or the incident, and governance exists only on paper. The controls that tame it are the classics: an approved-tools list, data-handling rules that apply to AI inputs, and a register that includes AI services (the DORA register of information is a natural home).

## AI in response: force multiplier, with guardrails

Used well, AI changes response economics. Used carelessly, it changes nothing and adds risk.

**Where it helps:**

- **Triage and correlation** — clustering thousands of alerts into a coherent incident narrative; drafting the timeline while humans verify the pivots.
- **Documentation** — incident log shaping, notification drafts, status-page updates with the next-update-time discipline intact (humans still approve every external word).
- **Forensics prep** — parsing logs at volume, suggesting ATT&CK mappings for artefact patterns, summarising malware reports. MITRE's recent ATT&CK releases (v18's detection strategies, October 2025; v19's AI-related social-engineering coverage) show the field formally absorbing AI-era techniques — your hunt hypotheses should too.

**Guardrails that keep it honest:**

1. **Verify before external.** No AI-drafted statement, notification or report leaves the organisation without named human review — the comms lead owns words, as always.
2. **Evidence discipline.** AI summarisation of forensic material is analysis, not evidence: the underlying artefacts and hashes remain the record.
3. **Prompt-injection awareness.** Incident data comes from compromised systems; anything that "reads" that data with an AI assistant is exposed to the same injection risks your other tooling has. Treat AI outputs as untrusted input.
4. **Log the use.** If AI assisted a decision, record it — regulators increasingly ask, and your own review will want the trail.

## The resilience-office agenda for AI

A one-page plan the BC/DR office can own this quarter: register AI dependencies alongside other ICT services; define degraded modes for each; add an AI scenario to the exercise year (an outage of the primary AI vendor mid-incident is a superb tabletop); extend the supplier exit-plan review to model/API providers; and brief staff on shadow AI with the $670K number — it lands.

## Practise it

- Add your AI vendors to the [dependency mapper](/tools/dependencies) and check for concentration.
- Run [Crisis Command](/sim) scenarios and try drafting your next status update with an assistant — then notice what still needs a human.
- [Readiness check](/tools/readiness): "Plans reachable without company sign-in" now includes the AI tools your crisis team actually uses.

## Sources

- IBM, *Cost of a Data Breach Report 2025*: shadow AI in 20% of orgs; ~$670K cost premium; global average $4.44M.
- MITRE ATT&CK release notes: v18 (Oct 2025) detection strategies; v19 AI social-engineering coverage (attack.mitre.org/versions).
- Model-outage and degraded-mode guidance: standard SRE/BC dependency practice; see also NIST AI RMF for governance framing.
