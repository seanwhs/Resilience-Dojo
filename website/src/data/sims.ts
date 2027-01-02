/**
 * Crisis Command scenarios — playable, phase-based incident simulations.
 * Pure step data; the engine lives in lib/sim.ts and is pinned by tests.
 * Each step marks exactly one `best` choice: the reference play.
 */

import type { Sim } from '../lib/sim';

export const SIMS: Sim[] = [
  {
    "id": "sim-ransomware",
    "name": "Sixty hours: ransomware",
    "track": "dfir",
    "blurb": "Encryption is spreading on a Saturday morning. You are incident commander until the cavalry arrives.",
    "difficulty": "foundations",
    "phases": [
      {
        "name": "Phase 1 — Detect & declare",
        "steps": [
          {
            "inject": "03:12 — EDR raises 40 “file modification storm” alerts on the file servers. One user reports their desktop wallpaper changed to a ransom note.",
            "context": "On-call engineer paged you as incident commander. The CEO is asleep. It is the first Saturday of the month.",
            "choices": [
              {
                "text": "Declare a major incident, open the bridge, start the decision log",
                "best": true,
                "note": "Declaration costs nothing; hesitation costs hours. The decision log becomes your regulator, insurer and court record.",
                "effect": {
                  "clock": 1,
                  "trust": 5,
                  "budget": 0,
                  "integrity": 5
                }
              },
              {
                "text": "Wait for the EDR vendor to confirm it is really ransomware",
                "note": "Two hours gone and the encryption finished while you waited for confirmation nobody needed.",
                "effect": {
                  "clock": 3,
                  "trust": -10,
                  "budget": 0,
                  "integrity": -15
                }
              },
              {
                "text": "Power off every affected server immediately",
                "note": "Spreading stops, but you just killed the memory you needed and froze the picture — and unpowered systems may corrupt databases mid-write.",
                "effect": {
                  "clock": 2,
                  "trust": -5,
                  "budget": 0,
                  "integrity": -10
                }
              }
            ]
          },
          {
            "inject": "The bridge opens. HR asks whether staff should keep working. Two people are already logged into the encrypted share from laptops.",
            "choices": [
              {
                "text": "Shut down the VPN concentrator entirely",
                "note": "Blunt and disruptive: remote staff lose access before you know what needs access, and you lose the logs from it.",
                "effect": {
                  "clock": 4,
                  "trust": -5,
                  "budget": 0,
                  "integrity": -5
                }
              },
              {
                "text": "Freeze: staff off the estate except the response team; disable the compromised accounts; revoke sessions",
                "best": true,
                "note": "Identity is the attacker’s favourite door. Freezing and revoking sessions stops the re-entry everyone forgets about.",
                "effect": {
                  "clock": 2,
                  "trust": 5,
                  "budget": 0,
                  "integrity": 5
                }
              },
              {
                "text": "Let staff carry on — only the servers are hit",
                "note": "Laptops with live sessions to the encrypted share are exactly how the attacker walks back in.",
                "effect": {
                  "clock": 6,
                  "trust": -10,
                  "budget": 0,
                  "integrity": -15
                }
              }
            ]
          }
        ]
      },
      {
        "name": "Phase 2 — Contain & communicate",
        "steps": [
          {
            "inject": "You need the backups. The backup console shows jobs “healthy” — but the console is domain-joined and the domain controller is showing suspicious logins.",
            "choices": [
              {
                "text": "Start a full restore to production now — speed is everything",
                "note": "Restoring into an unswept estate is how Monday morning happens twice. Re-encryption followed.",
                "effect": {
                  "clock": 18,
                  "trust": -15,
                  "budget": -5,
                  "integrity": -20
                }
              },
              {
                "text": "Delete the suspicious accounts and reboot the domain controller",
                "note": "You destroyed the session memory and the logs that would have told you how deep the intrusion went.",
                "effect": {
                  "clock": 8,
                  "trust": -5,
                  "budget": 0,
                  "integrity": -15
                }
              },
              {
                "text": "Touch backups last: snapshot evidence, verify an immutable copy out-of-band, restore into a clean room",
                "best": true,
                "note": "The clean-room rule: never restore into an estate you have not swept, and never trust the console the attacker may be watching.",
                "effect": {
                  "clock": 4,
                  "trust": 5,
                  "budget": 0,
                  "integrity": 10
                }
              }
            ]
          },
          {
            "inject": "A national newspaper has the story. The contact centre is fielding 200 calls an hour. Marketing wants to “wait until we know more”.",
            "choices": [
              {
                "text": "Publish the holding statement with a next-update time; comms lead owns every word",
                "best": true,
                "note": "A holding statement with a promise to update is honesty you can schedule. Silence is what makes headlines worse.",
                "effect": {
                  "clock": 2,
                  "trust": 10,
                  "budget": 0,
                  "integrity": 0
                }
              },
              {
                "text": "Say nothing until systems are restored",
                "note": "Three hours of silence became the story. Trust is now the second incident.",
                "effect": {
                  "clock": 5,
                  "trust": -20,
                  "budget": -5,
                  "integrity": 0
                }
              },
              {
                "text": "Deny there is an attack",
                "note": "Denial that unravels publicly is worse than any outage. It converts a technical incident into a credibility crisis.",
                "effect": {
                  "clock": 6,
                  "trust": -30,
                  "budget": 0,
                  "integrity": 0
                }
              }
            ]
          },
          {
            "inject": "The insurer’s counsel wants a call. Legal reminds you the estate holds customer personal data.",
            "choices": [
              {
                "text": "Notify the regulator immediately with what you have",
                "note": "Better late-never than never — but notifying with an unassessed, wrong scope creates its own follow-up investigation.",
                "effect": {
                  "clock": 3,
                  "trust": 0,
                  "budget": -5,
                  "integrity": 0
                }
              },
              {
                "text": "Bring counsel, insurer and IR retainer into one call; start the 72-hour assessment clock with counsel",
                "best": true,
                "note": "Notification duties are assessed, not guessed. Awareness starts the clock; counsel owns the assessment.",
                "effect": {
                  "clock": 2,
                  "trust": 5,
                  "budget": 0,
                  "integrity": 5
                }
              },
              {
                "text": "Tell legal you will update them when the IT team has a full picture",
                "note": "“Full picture” never arrives inside 72 hours. The regulator read your silence as the answer.",
                "effect": {
                  "clock": 4,
                  "trust": -10,
                  "budget": -10,
                  "integrity": -5
                }
              }
            ]
          }
        ]
      },
      {
        "name": "Phase 3 — Recover & decide",
        "steps": [
          {
            "inject": "The forensic image is complete: initial access was a help-desk password reset for an administrator, six days ago.",
            "choices": [
              {
                "text": "Patch the affected servers and move on",
                "note": "Patching does not close a help-desk door. The attacker still holds valid reset stories.",
                "effect": {
                  "clock": 4,
                  "trust": -5,
                  "budget": 0,
                  "integrity": -10
                }
              },
              {
                "text": "Blame the help-desk agent in the closing report",
                "note": "The blameless review finds the system that let one convincing call reset an admin. Blame teaches nobody anything.",
                "effect": {
                  "clock": 3,
                  "trust": -10,
                  "budget": 0,
                  "integrity": -5
                }
              },
              {
                "text": "Rebuild identity: rotate every privileged secret, verify the reset workflow, add verification callbacks",
                "best": true,
                "note": "The point of compromise is a process, not just a machine. Fix the workflow or the next incident starts the same way.",
                "effect": {
                  "clock": 6,
                  "trust": 10,
                  "budget": -5,
                  "integrity": 10
                }
              }
            ]
          },
          {
            "inject": "The attacker offers a decrypter for 8 figures and says the exfiltrated data will be published in 48 hours.",
            "choices": [
              {
                "text": "Route the payment question through counsel, insurer and the board — assess sanctions and value of the stolen data first",
                "best": true,
                "note": "The pay/don’t-pay decision is a legal and ethical one made deliberately, with sanctions screening — never a rushed midnight deal.",
                "effect": {
                  "clock": 2,
                  "trust": 5,
                  "budget": 0,
                  "integrity": 5
                }
              },
              {
                "text": "Pay immediately to end it",
                "note": "Paying funds the next attack, invites a second demand, and delivers a decrypter that often restores files badly.",
                "effect": {
                  "clock": 1,
                  "trust": -5,
                  "budget": -40,
                  "integrity": -5
                }
              },
              {
                "text": "Refuse publicly and dare them",
                "note": "Grandstanding escalates a business decision into a personal feud with a criminal enterprise.",
                "effect": {
                  "clock": 2,
                  "trust": -10,
                  "budget": 0,
                  "integrity": -5
                }
              }
            ]
          }
        ]
      }
    ],
    "debrief": [
      "Declare early: the decision log and the declaration cost nothing and buy coordination.",
      "Identity is the battlefield: most intrusions end when every privileged secret is rotated and the reset process is fixed.",
      "The clean-room rule survives every variant of ransomware — never restore into an unswept estate.",
      "Communication is a deliverable: a holding statement with a next-update time is scheduled honesty.",
      "The pay decision is legal, sanctioned and deliberate — or it is a mistake."
    ]
  },
  {
    "id": "sim-region",
    "name": "Region down at peak",
    "track": "resilience",
    "blurb": "Black Friday. Your primary cloud region goes dark with the trading day 40% complete.",
    "difficulty": "foundations",
    "phases": [
      {
        "name": "Phase 1 — The first ten minutes",
        "steps": [
          {
            "inject": "Monitoring lights up: checkout error rate 95% in the primary region. The provider status page still shows green. DNS is cached at 24h TTL.",
            "choices": [
              {
                "text": "Restart all the application servers",
                "note": "A restart storm on a dying region burns compute quota and does nothing about the region.",
                "effect": {
                  "clock": 3,
                  "trust": -5,
                  "budget": -5,
                  "integrity": -5
                }
              },
              {
                "text": "Declare, start the failover runbook, flip traffic at the edge/traffic manager",
                "best": true,
                "note": "Pre-agreed triggers make failover a decision, not a debate. Edge controls beat cached DNS records.",
                "effect": {
                  "clock": 1,
                  "trust": 5,
                  "budget": 0,
                  "integrity": 5
                }
              },
              {
                "text": "Wait for the provider status page to change",
                "note": "The provider’s page is not your monitoring. Status pages lag reality by design.",
                "effect": {
                  "clock": 4,
                  "trust": -10,
                  "budget": 0,
                  "integrity": -10
                }
              }
            ]
          },
          {
            "inject": "The runbook says failover takes 20 minutes. Finance asks whether they should hold the marketing email due to 4 million customers at 14:00.",
            "choices": [
              {
                "text": "Send it — the failover will finish in time",
                "note": "Four million customers meet the error page at peak. The most expensive email in company history.",
                "effect": {
                  "clock": 2,
                  "trust": -25,
                  "budget": -10,
                  "integrity": 0
                }
              },
              {
                "text": "Cancel the campaign entirely",
                "note": "Defensible, but irreversible — and decided without the checkpoint discipline that lets you recover the option.",
                "effect": {
                  "clock": 1,
                  "trust": 0,
                  "budget": -20,
                  "integrity": 0
                }
              },
              {
                "text": "Hold the send, update the runbook ETA hourly, decide the send at a set checkpoint",
                "best": true,
                "note": "Marketing holds are recoverable; customer trust lost on a dead link is not. Checkpoints keep the decision fresh.",
                "effect": {
                  "clock": 1,
                  "trust": 10,
                  "budget": -5,
                  "integrity": 0
                }
              }
            ]
          }
        ]
      },
      {
        "name": "Phase 2 — The dirty failover",
        "steps": [
          {
            "inject": "Failover completes — but order writes from the last 11 minutes are missing. The secondary is 400 orders behind the primary.",
            "choices": [
              {
                "text": "Reconcile from the primary’s durable queue when it returns; publish honest next-update times",
                "best": true,
                "note": "Reconciliation is a planned activity with owners. Honest ETAs beat a silent 400-order hole.",
                "effect": {
                  "clock": 3,
                  "trust": 5,
                  "budget": 0,
                  "integrity": 10
                }
              },
              {
                "text": "Accept the gap and close the incident",
                "note": "Four hundred customers paid for nothing. That is a regulator and ombudsman story, not a footnote.",
                "effect": {
                  "clock": 2,
                  "trust": -20,
                  "budget": -10,
                  "integrity": -25
                }
              },
              {
                "text": "Manually re-key the 400 orders from payment provider records tonight",
                "note": "Heroic, error-prone and unbounded — the work-recovery plan exists so nobody has to do this at 1 AM.",
                "effect": {
                  "clock": 6,
                  "trust": -5,
                  "budget": -5,
                  "integrity": -5
                }
              }
            ]
          },
          {
            "inject": "Revenue recovers to 70% and stalls. Checkout is healthy; card authorisation is not. The dependency map shows why.",
            "choices": [
              {
                "text": "Blame the payment provider in the status update",
                "note": "Public blame of a supplier invites their lawyers and reveals your architecture in the worst light.",
                "effect": {
                  "clock": 2,
                  "trust": -10,
                  "budget": -5,
                  "integrity": 0
                }
              },
              {
                "text": "Trace the dependency map — the payment gateway still points at the dead region; re-point it",
                "best": true,
                "note": "Partial recovery is the norm. The dependency map finds the straggler integrations nobody remembered.",
                "effect": {
                  "clock": 2,
                  "trust": 10,
                  "budget": 0,
                  "integrity": 5
                }
              },
              {
                "text": "Declare victory — 70% is most of the way there",
                "note": "Every minute at 70% is 30% of peak revenue leaking. The map had the answer for a year.",
                "effect": {
                  "clock": 5,
                  "trust": -10,
                  "budget": -15,
                  "integrity": 0
                }
              }
            ]
          }
        ]
      },
      {
        "name": "Phase 3 — The failback",
        "steps": [
          {
            "inject": "The provider announces the region is restored. Sales wants normal service back now.",
            "choices": [
              {
                "text": "Fail back immediately",
                "note": "Split-brain writes on the order tables — the recovery of the recovery becomes the outage.",
                "effect": {
                  "clock": 10,
                  "trust": -15,
                  "budget": -5,
                  "integrity": -20
                }
              },
              {
                "text": "Stay on the secondary indefinitely and review in January",
                "note": "Doubles your cloud bill quietly for months and leaves the estate living on the recovery path.",
                "effect": {
                  "clock": 1,
                  "trust": 0,
                  "budget": -25,
                  "integrity": -5
                }
              },
              {
                "text": "Planned failback in a quiet window, after reconciliation and a dependency re-point audit",
                "best": true,
                "note": "Failback is the second disaster plan. Rushing it risks split-brain writes and a second outage at peak.",
                "effect": {
                  "clock": 3,
                  "trust": 5,
                  "budget": 0,
                  "integrity": 10
                }
              }
            ]
          },
          {
            "inject": "The board asks: why did a region outage cost us two hours of peak trade when we pay for high availability?",
            "choices": [
              {
                "text": "Present the blameless review: HA covers component loss, DR covers region loss — and the gap was dependency re-pointing",
                "best": true,
                "note": "HA is not DR. Explaining the difference honestly is how the next budget line gets funded.",
                "effect": {
                  "clock": 1,
                  "trust": 10,
                  "budget": 0,
                  "integrity": 5
                }
              },
              {
                "text": "Blame the cloud provider’s status page",
                "note": "The board hears “we outsourced our judgement to someone else’s dashboard”.",
                "effect": {
                  "clock": 1,
                  "trust": -10,
                  "budget": 0,
                  "integrity": 0
                }
              },
              {
                "text": "Propose active-active everywhere, effective immediately",
                "note": "Right instinct, wrong arithmetic — the cost ladder tool exists to size the ask.",
                "effect": {
                  "clock": 2,
                  "trust": 0,
                  "budget": -20,
                  "integrity": 0
                }
              }
            ]
          }
        ]
      }
    ],
    "debrief": [
      "Pre-agreed triggers turn failover from a debate into a decision.",
      "Edge controls and traffic managers beat DNS TTLs you cannot shorten during an incident.",
      "Partial recovery is the norm — the dependency map finds the stragglers.",
      "Failback is a second plan, run in a window, after reconciliation.",
      "HA is not DR: the board conversation names the gap and prices the fix."
    ]
  },
  {
    "id": "sim-breach-clock",
    "name": "The 72-hour clock",
    "track": "dfir",
    "blurb": "Personal data is leaking from a misconfigured storage bucket. The GDPR clock started when you opened the ticket.",
    "difficulty": "advanced",
    "phases": [
      {
        "name": "Phase 1 — Awareness",
        "steps": [
          {
            "inject": "A researcher emails: 180,000 customer records are readable from the internet. Your ticket for the misconfiguration was opened five days ago.",
            "choices": [
              {
                "text": "Fix the bucket first and decide about notification later",
                "note": "Containment is right; “later” is not. Fixing destroys the access logs you need for the assessment.",
                "effect": {
                  "clock": 3,
                  "trust": -5,
                  "budget": 0,
                  "integrity": -20
                }
              },
              {
                "text": "Treat today as awareness day, log the 72-hour clock, brief counsel within the hour",
                "best": true,
                "note": "The clock runs from awareness of the breach, not from the misconfiguration. Document the moment and the reasoning.",
                "effect": {
                  "clock": 1,
                  "trust": 5,
                  "budget": 0,
                  "integrity": 5
                }
              },
              {
                "text": "Argue the clock started five days ago when the ticket was opened",
                "note": "Wrong either way: the ticket proves earlier awareness. The regulator does the maths for you next.",
                "effect": {
                  "clock": 2,
                  "trust": -10,
                  "budget": -10,
                  "integrity": -10
                }
              }
            ]
          },
          {
            "inject": "Legal asks what you actually know. Engineering has partial access logs and a list of affected records still rebuilding.",
            "choices": [
              {
                "text": "Wait for the complete rebuild before assessing anything",
                "note": "The rebuild takes longer than the clock. Parallel tracks exist for exactly this.",
                "effect": {
                  "clock": 6,
                  "trust": -5,
                  "budget": 0,
                  "integrity": -10
                }
              },
              {
                "text": "Ask the researcher to delete their download and sign an NDA",
                "note": "You cannot NDA your way out of a breach. The request reads as concealment if it ever surfaces.",
                "effect": {
                  "clock": 2,
                  "trust": -20,
                  "budget": -10,
                  "integrity": -15
                }
              },
              {
                "text": "Snapshot the access logs now; assess scope in parallel with containment",
                "best": true,
                "note": "Who accessed what, when — that is the notification assessment. It needs the logs before they rotate.",
                "effect": {
                  "clock": 2,
                  "trust": 5,
                  "budget": 0,
                  "integrity": 10
                }
              }
            ]
          }
        ]
      },
      {
        "name": "Phase 2 — Assess & notify",
        "steps": [
          {
            "inject": "Hour 40: the logs show three known scrapers plus one IP your intel flags as a ransomware affiliate. Records include financial data.",
            "choices": [
              {
                "text": "Notify: high-risk criteria met — data subjects, lead supervisory authority, and the affected financial partner",
                "best": true,
                "note": "High risk to individuals means telling the people, not just the regulator. The affiliate access makes it a security incident too.",
                "effect": {
                  "clock": 3,
                  "trust": 10,
                  "budget": -5,
                  "integrity": 5
                }
              },
              {
                "text": "Notify only the regulator and omit the financial-data detail",
                "note": "Inaccurate notifications compound: the correction becomes a second investigation.",
                "effect": {
                  "clock": 4,
                  "trust": -15,
                  "budget": -15,
                  "integrity": -10
                }
              },
              {
                "text": "Use hour 70 to build the perfect report first",
                "note": "Perfect is the enemy of filed. Regulators accept staged updates; they punish silence.",
                "effect": {
                  "clock": 5,
                  "trust": -10,
                  "budget": -5,
                  "integrity": -5
                }
              }
            ]
          },
          {
            "inject": "A partner asks whether they must notify their own customers. DORA applies to them; NIS2 to you.",
            "choices": [
              {
                "text": "Send them your raw logs and let them figure it out",
                "note": "Raw logs without assessment push your workload onto partners and leak scope you have not verified.",
                "effect": {
                  "clock": 3,
                  "trust": -5,
                  "budget": 0,
                  "integrity": -5
                }
              },
              {
                "text": "Each entity notifies under its own regime — share assessed facts, not conclusions",
                "best": true,
                "note": "One incident, many clocks: each regulated entity runs its own notification duty on shared facts.",
                "effect": {
                  "clock": 2,
                  "trust": 5,
                  "budget": 0,
                  "integrity": 5
                }
              },
              {
                "text": "Tell them they are covered by your notification",
                "note": "They are not. Your filing does not discharge their duty — the omission surfaces in their audit.",
                "effect": {
                  "clock": 3,
                  "trust": -10,
                  "budget": -10,
                  "integrity": -5
                }
              }
            ]
          }
        ]
      },
      {
        "name": "Phase 3 — After the filing",
        "steps": [
          {
            "inject": "The regulator asks follow-up questions at hour 90: who accessed, what retention applied, and why monitoring missed an open internet bucket.",
            "choices": [
              {
                "text": "Say the data was encrypted and not really at risk",
                "note": "The bucket was publicly readable. A wrong technical claim in writing is the fastest route to a fine.",
                "effect": {
                  "clock": 4,
                  "trust": -20,
                  "budget": -20,
                  "integrity": -10
                }
              },
              {
                "text": "Slow-walk the response until the audit period passes",
                "note": "Non-cooperation converts a data breach into an obstruction finding.",
                "effect": {
                  "clock": 6,
                  "trust": -15,
                  "budget": -25,
                  "integrity": -5
                }
              },
              {
                "text": "Answer from the assessed fact base; state honestly what monitoring will be changed",
                "best": true,
                "note": "Regulators respond to precise honesty and concrete fixes. Hedges invite deeper inquiries.",
                "effect": {
                  "clock": 2,
                  "trust": 10,
                  "budget": 0,
                  "integrity": 5
                }
              }
            ]
          },
          {
            "inject": "The board asks what changes. Engineering proposes mandatory guardrails: block public buckets org-wide, alert on exceptions, and a weekly exposure review.",
            "choices": [
              {
                "text": "Fund the guardrails; write the residual risk into the risk register with an owner and a date",
                "best": true,
                "note": "Systemic fixes funded and owned — that is what turns an incident into a programme.",
                "effect": {
                  "clock": 1,
                  "trust": 10,
                  "budget": -10,
                  "integrity": 10
                }
              },
              {
                "text": "Note it in the incident report and close it",
                "note": "An unfunded “lesson learned” is a re-occurrence with a date.",
                "effect": {
                  "clock": 1,
                  "trust": -5,
                  "budget": 0,
                  "integrity": -15
                }
              },
              {
                "text": "Ask engineering to evaluate it next quarter",
                "note": "Next quarter is four sprints away from the same headline.",
                "effect": {
                  "clock": 1,
                  "trust": -10,
                  "budget": 0,
                  "integrity": -10
                }
              }
            ]
          }
        ]
      }
    ],
    "debrief": [
      "The clock starts at awareness — document the moment and the reasoning.",
      "Snapshot access logs before containment destroys them.",
      "One incident, many clocks: every regulated entity files under its own regime.",
      "Regulators accept staged updates; they punish silence and inaccuracy.",
      "Systemic fixes get funding, an owner and a date — or they are just notes."
    ]
  },
  {
    "id": "sim-supplier",
    "name": "Supplier collapse",
    "track": "resilience",
    "blurb": "Your payments processor disconnects mid-morning after a breach of its own. Your cash flow has a hole shaped like their outage.",
    "difficulty": "foundations",
    "phases": [
      {
        "name": "Phase 1 — Their incident, your problem",
        "steps": [
          {
            "inject": "09:40 — the processor emails: they have disconnected all systems following a security incident. Card authorisations are failing. They cannot give a restore date.",
            "choices": [
              {
                "text": "Wait — payments always come back quickly",
                "note": "Ransomware recoveries run for weeks. Every day of optimism is a day of manual workarounds.",
                "effect": {
                  "clock": 8,
                  "trust": -15,
                  "budget": -5,
                  "integrity": -10
                }
              },
              {
                "text": "Invoke the supplier playbook: sever integrations, activate the alternate route, set the cadence",
                "best": true,
                "note": "You cannot see how deep their intrusion reaches. Reconnecting later is cheaper than cleaning up.",
                "effect": {
                  "clock": 1,
                  "trust": 5,
                  "budget": -5,
                  "integrity": 5
                }
              },
              {
                "text": "Keep the links open until they confirm the scope",
                "note": "Their uncertainty is now your exposure. “No confirmed breach” is not a clean bill.",
                "effect": {
                  "clock": 4,
                  "trust": -10,
                  "budget": 0,
                  "integrity": -15
                }
              }
            ]
          },
          {
            "inject": "Finance models the exposure: three days of card revenue is stuck. The alternate processor offers to onboard you today.",
            "choices": [
              {
                "text": "Send the whole backlog through the new provider now",
                "note": "The backlog hits an untested integration. Duplicates and losses land on the same day as the outage.",
                "effect": {
                  "clock": 2,
                  "trust": -15,
                  "budget": -15,
                  "integrity": -20
                }
              },
              {
                "text": "Switch to invoice-only trading until the old provider returns",
                "note": "Defensible short-term; quietly kills a week of revenue and confuses customers without an announcement.",
                "effect": {
                  "clock": 1,
                  "trust": -5,
                  "budget": -20,
                  "integrity": 0
                }
              },
              {
                "text": "Onboard with a small reconciled test batch before moving any volume",
                "best": true,
                "note": "An untested route can duplicate or lose transactions at the worst possible moment. Test, reconcile, then scale.",
                "effect": {
                  "clock": 3,
                  "trust": 10,
                  "budget": -5,
                  "integrity": 10
                }
              }
            ]
          }
        ]
      },
      {
        "name": "Phase 2 — Workarounds and honesty",
        "steps": [
          {
            "inject": "You can trade manually with pre-approved limits. Staff want to improvise “whatever works”. Two branches already did.",
            "choices": [
              {
                "text": "Publish the manual trading rule with limits and reconciliation steps; log every manual transaction",
                "best": true,
                "note": "Pre-agreed limits bound the losses and treat customers consistently. Reconciliation is what makes manual workarounds survivable.",
                "effect": {
                  "clock": 2,
                  "trust": 5,
                  "budget": 0,
                  "integrity": 10
                }
              },
              {
                "text": "Let branches decide locally — they know their customers",
                "note": "Divergent workarounds create inconsistent customer treatment and unreconcilable records.",
                "effect": {
                  "clock": 4,
                  "trust": -10,
                  "budget": -10,
                  "integrity": -15
                }
              },
              {
                "text": "Stop manual trading; wait for the provider",
                "note": "You just paused the business voluntarily while the regulator expected you to run on tolerances.",
                "effect": {
                  "clock": 2,
                  "trust": -5,
                  "budget": -20,
                  "integrity": 0
                }
              }
            ]
          },
          {
            "inject": "Customers ask openly on social media. The regulator’s expectations say important services must run within impact tolerances.",
            "choices": [
              {
                "text": "Blame the processor publicly and name them",
                "note": "Their lawyers call yours. The joint recovery becomes a joint legal exercise.",
                "effect": {
                  "clock": 3,
                  "trust": -10,
                  "budget": -10,
                  "integrity": 0
                }
              },
              {
                "text": "Status updates on the agreed cadence; explain the workaround honestly",
                "best": true,
                "note": "Honest, scheduled updates keep trust while the tolerance story keeps the regulator comfortable.",
                "effect": {
                  "clock": 2,
                  "trust": 10,
                  "budget": 0,
                  "integrity": 0
                }
              },
              {
                "text": "Say payments are “experiencing minor delays”",
                "note": "Cards are fully down. Understatement discovered is a trust and compliance double hit.",
                "effect": {
                  "clock": 2,
                  "trust": -15,
                  "budget": -5,
                  "integrity": 0
                }
              }
            ]
          }
        ]
      },
      {
        "name": "Phase 3 — Return and lessons",
        "steps": [
          {
            "inject": "Day 9: the processor says it is safe to reconnect and offers a goodwill credit.",
            "choices": [
              {
                "text": "Reconnect immediately and take the credit",
                "note": "The credit refunds money, not assurance. If their estate is still dirty, you are patient zero of round two.",
                "effect": {
                  "clock": 2,
                  "trust": -10,
                  "budget": 0,
                  "integrity": -20
                }
              },
              {
                "text": "Stay on the alternate processor permanently, untested",
                "note": "A recovery path that silently becomes production has no tested failback — that is how second outages start.",
                "effect": {
                  "clock": 1,
                  "trust": 0,
                  "budget": -15,
                  "integrity": -10
                }
              },
              {
                "text": "Ask for independent assurance evidence and reconnect in stages with reconciliation",
                "best": true,
                "note": "A supplier’s own word is not evidence. Staged reconnect with reconciliation is the credible path.",
                "effect": {
                  "clock": 3,
                  "trust": 10,
                  "budget": 0,
                  "integrity": 10
                }
              }
            ]
          },
          {
            "inject": "The board review asks the only question that matters: was the supplier plan real or a binder?",
            "choices": [
              {
                "text": "Show what worked, what didn’t, and fund: quarterly alternate-route tests, exit clauses in renewal, concentration cap",
                "best": true,
                "note": "Concentration risk is a decision, not an accident. Exit plans get tested or they get discovered.",
                "effect": {
                  "clock": 1,
                  "trust": 10,
                  "budget": -10,
                  "integrity": 10
                }
              },
              {
                "text": "Mark the plan effective and move on",
                "note": "The binder passed; the business nearly didn’t. Auditors read outcomes, not binders.",
                "effect": {
                  "clock": 1,
                  "trust": -5,
                  "budget": 0,
                  "integrity": -10
                }
              },
              {
                "text": "Propose dropping the supplier entirely next quarter",
                "note": "Migration is a project with its own outages — decided calmly, not in the afterglow.",
                "effect": {
                  "clock": 2,
                  "trust": 0,
                  "budget": -20,
                  "integrity": -5
                }
              }
            ]
          }
        ]
      }
    ],
    "debrief": [
      "A supplier’s incident is your incident: sever first, verify later.",
      "Test batches before volume: untested recovery routes multiply losses.",
      "Manual workarounds need pre-approved limits and reconciliation, or they become their own disaster.",
      "A supplier’s own word is not evidence — ask for independent assurance.",
      "Concentration risk gets a cap, an exit plan and a test date."
    ]
  },
  {
    "id": "sim-bad-update",
    "name": "Friday 18:47: the bad update",
    "track": "resilience",
    "blurb": "A routine content update takes every Windows endpoint down worldwide. It is not an attack — it is worse: it is us.",
    "difficulty": "advanced",
    "phases": [
      {
        "name": "Phase 1 — What is happening?",
        "steps": [
          {
            "inject": "18:47 — blue screens cascade across the estate: airports, hospitals, banks all reporting. Someone says “nation-state attack”. Social media agrees loudly.",
            "choices": [
              {
                "text": "Shut the internet edge down defensively",
                "note": "You just took a self-inflicted second outage while looking for the first one.",
                "effect": {
                  "clock": 3,
                  "trust": -10,
                  "budget": 0,
                  "integrity": -10
                }
              },
              {
                "text": "Check what changed in the last hour alongside attack indicators — including vendor content updates",
                "best": true,
                "note": "The first theory is a hypothesis, not a finding. Automated vendor updates go out unannounced.",
                "effect": {
                  "clock": 1,
                  "trust": 5,
                  "budget": 0,
                  "integrity": 5
                }
              },
              {
                "text": "Commit the whole team to the attack hypothesis",
                "note": "Half your team hunts an intruder that does not exist while the real cause ships to more machines.",
                "effect": {
                  "clock": 5,
                  "trust": -10,
                  "budget": -10,
                  "integrity": -10
                }
              }
            ]
          },
          {
            "inject": "Confirmed: a vendor endpoint agent pushed a channel file at 18:09. Every machine that received it blue-screens on boot. More are still pulling it.",
            "choices": [
              {
                "text": "Start safe-mode recovery on affected machines first",
                "note": "Recovery churns machines one by one while thousands more keep fetching the poison file.",
                "effect": {
                  "clock": 6,
                  "trust": -10,
                  "budget": 0,
                  "integrity": -10
                }
              },
              {
                "text": "Wait for the vendor to publish a full fix",
                "note": "Vendors publish workarounds late; machines keep crash-looping and your healthy pool shrinks.",
                "effect": {
                  "clock": 8,
                  "trust": -15,
                  "budget": 0,
                  "integrity": -5
                }
              },
              {
                "text": "Stop the distribution: pin the channel, cut agent update traffic, protect what is still healthy",
                "best": true,
                "note": "Stopping the bleeding before rescuing the wounded. The healthy fleet is the recovery capacity.",
                "effect": {
                  "clock": 1,
                  "trust": 10,
                  "budget": 0,
                  "integrity": 10
                }
              }
            ]
          }
        ]
      },
      {
        "name": "Phase 2 — Recover at scale",
        "steps": [
          {
            "inject": "The vendor posts a manual fix: boot to safe mode, delete one file, reboot. Across 30,000 endpoints. No fleet management on the crashed ones.",
            "choices": [
              {
                "text": "Script the fix into your own fleet tools for managed hosts; prioritise critical services and page the field teams for the rest",
                "best": true,
                "note": "Scale recovery is an operations exercise: prioritise by service criticality, script what you can, mobilise what you cannot.",
                "effect": {
                  "clock": 4,
                  "trust": 10,
                  "budget": -5,
                  "integrity": 10
                }
              },
              {
                "text": "Fix executives’ laptops first",
                "note": "Priority by rank recovers nothing the business runs on and sets the story for the after-action.",
                "effect": {
                  "clock": 6,
                  "trust": -15,
                  "budget": 0,
                  "integrity": -5
                }
              },
              {
                "text": "Reimage every affected machine from scratch",
                "note": "Days of work and hours of per-machine user restore — brute force where a script would do.",
                "effect": {
                  "clock": 24,
                  "trust": -5,
                  "budget": -20,
                  "integrity": -5
                }
              }
            ]
          },
          {
            "inject": "A hospital customer is on paper systems. An airline asks for a letter confirming root cause for their regulator. Journalists call you, not the vendor.",
            "choices": [
              {
                "text": "Say the outage is the vendor’s fault entirely",
                "note": "Partly true, wholly unhelpful: your staged-rollout gap is visible in the same post-mortem.",
                "effect": {
                  "clock": 2,
                  "trust": -15,
                  "budget": -5,
                  "integrity": 0
                }
              },
              {
                "text": "Publish technical root cause when verified; give customers the facts they need for their own regulators",
                "best": true,
                "note": "Your incident is their outage. The evidence letter and honest RCA are deliverables, not favours.",
                "effect": {
                  "clock": 2,
                  "trust": 15,
                  "budget": 0,
                  "integrity": 5
                }
              },
              {
                "text": "Refer everyone to the vendor’s statements",
                "note": "Customers bought resilience from you. “Ask our vendor” is not a statement of your own control.",
                "effect": {
                  "clock": 2,
                  "trust": -10,
                  "budget": 0,
                  "integrity": 0
                }
              }
            ]
          }
        ]
      },
      {
        "name": "Phase 3 — The system that let it happen",
        "steps": [
          {
            "inject": "Service restored. The review finds: agent updates had no staged ring, no canary group, and the vendor could write to every endpoint.",
            "choices": [
              {
                "text": "Fire the person who approved the agent contract",
                "note": "The system let one file reach 30,000 machines. A dismissal fixes no ring, no canary, nothing.",
                "effect": {
                  "clock": 1,
                  "trust": -10,
                  "budget": 0,
                  "integrity": -15
                }
              },
              {
                "text": "Drop the vendor and run everything in-house",
                "note": "A procurement decision made in the afterglow, with its own multi-year risk profile.",
                "effect": {
                  "clock": 2,
                  "trust": 0,
                  "budget": -25,
                  "integrity": -5
                }
              },
              {
                "text": "Staged rings for vendor agents, canary fleet, change freeze windows — funded with owners",
                "best": true,
                "note": "Validation and staged rollout are the two controls this outage was missing. They get budgets, not bullets.",
                "effect": {
                  "clock": 1,
                  "trust": 10,
                  "budget": -10,
                  "integrity": 10
                }
              }
            ]
          },
          {
            "inject": "Regulators in three countries ask what you are changing. The board asks what this cost.",
            "choices": [
              {
                "text": "One control map, three regulator answers, one honest cost figure with the avoided-cost case for the fixes",
                "best": true,
                "note": "Answer many regulators from one map. The cost figure includes what staged rollout would have saved.",
                "effect": {
                  "clock": 2,
                  "trust": 10,
                  "budget": 0,
                  "integrity": 5
                }
              },
              {
                "text": "Send each regulator a tailored optimistic summary",
                "note": "Three inconsistent stories guarantee at least one follow-up investigation.",
                "effect": {
                  "clock": 4,
                  "trust": -15,
                  "budget": -15,
                  "integrity": -5
                }
              },
              {
                "text": "Refuse to quantify the impact",
                "note": "Boards fund fixes they can price. Vagueness is how budgets for staged rollout die.",
                "effect": {
                  "clock": 1,
                  "trust": -5,
                  "budget": -10,
                  "integrity": 0
                }
              }
            ]
          }
        ]
      }
    ],
    "debrief": [
      "The first theory is a hypothesis: check what changed before you hunt attackers.",
      "Stop the distribution before you rescue the wounded — protect the healthy fleet.",
      "Recovery at scale is prioritisation plus scripting plus field mobilisation.",
      "Your outage is your customers’ outage: RCA and evidence letters are deliverables.",
      "Staged rollout and validation are the controls whose absence turned one file into a world event."
    ]
  },
  {
    "id": "sim-insider",
    "name": "The quiet leaver",
    "track": "dfir",
    "blurb": "A resigned engineer copied the customer list on their way out. HR wants them gone by Friday; counsel wants evidence that survives court.",
    "difficulty": "advanced",
    "phases": [
      {
        "name": "Phase 1 — The tip-off",
        "steps": [
          {
            "inject": "Friday 15:00 — the manager reports seeing the engineer copy files to a personal USB stick two days before their last day. DLP raised nothing.",
            "choices": [
              {
                "text": "Disable all their accounts immediately and lock them out",
                "note": "Lockout is justified — but without preservation you may never prove what they took while access existed.",
                "effect": {
                  "clock": 2,
                  "trust": 0,
                  "budget": 0,
                  "integrity": -15
                }
              },
              {
                "text": "Preserve silently: image the laptop and capture cloud audit logs before anyone speaks to them",
                "best": true,
                "note": "Preservation before confrontation. A tipped-off subject deletes, wipes and “loses” devices.",
                "effect": {
                  "clock": 3,
                  "trust": 5,
                  "budget": 0,
                  "integrity": 10
                }
              },
              {
                "text": "Call the engineer in for a chat right away",
                "note": "Confrontation first, evidence later: by Monday the personal device is conveniently reformatted.",
                "effect": {
                  "clock": 2,
                  "trust": -10,
                  "budget": 0,
                  "integrity": -25
                }
              }
            ]
          },
          {
            "inject": "HR wants to accelerate the exit and revoke everything today. Legal points out the employment contract and the evidence you do not yet have.",
            "choices": [
              {
                "text": "Let HR run their process and IR run theirs in parallel",
                "note": "Two unsynchronised processes contradict each other under oath — and each destroys what the other needs.",
                "effect": {
                  "clock": 4,
                  "trust": -10,
                  "budget": 0,
                  "integrity": -15
                }
              },
              {
                "text": "Wait for the exit interview to gather more information first",
                "note": "The exit interview is not evidence collection, and it tips the subject to the investigation.",
                "effect": {
                  "clock": 5,
                  "trust": -5,
                  "budget": 0,
                  "integrity": -10
                }
              },
              {
                "text": "One coordinated plan: HR, legal, IT and the manager agree actions and sequencing before any interview",
                "best": true,
                "note": "Employment action and evidence handling run on one plan, not three clocks.",
                "effect": {
                  "clock": 2,
                  "trust": 5,
                  "budget": 0,
                  "integrity": 5
                }
              }
            ]
          }
        ]
      },
      {
        "name": "Phase 2 — Evidence that survives",
        "steps": [
          {
            "inject": "The laptop image is acquired. The USB trail shows a 2 GB archive copied to a personal drive. Counsel asks the question: would this stand up?",
            "choices": [
              {
                "text": "Acquire with hashes and chain of custody; document every hand-off and tool",
                "best": true,
                "note": "An unverified copy may be inadmissible. Process is the proof — hashes and custody do the arguing.",
                "effect": {
                  "clock": 3,
                  "trust": 5,
                  "budget": -5,
                  "integrity": 15
                }
              },
              {
                "text": "Have IT “just copy the Documents folder” to a share",
                "note": "Unverified, partial, undocumented: defence counsel dismantles it in one cross-examination.",
                "effect": {
                  "clock": 1,
                  "trust": -5,
                  "budget": 0,
                  "integrity": -25
                }
              },
              {
                "text": "Keep the original laptop running and connected for “more evidence”",
                "note": "Live systems change under you; antiforensics and spoliation arguments follow.",
                "effect": {
                  "clock": 3,
                  "trust": -5,
                  "budget": 0,
                  "integrity": -15
                }
              }
            ]
          },
          {
            "inject": "The archive contains the full customer list and pricing. Recipient activity suggests upload to a competitor’s file-sharing domain.",
            "choices": [
              {
                "text": "Publish internally that “the leaver stole the customer list”",
                "note": "Accusations before findings harm the case and the presumption of innocence — and leak.",
                "effect": {
                  "clock": 1,
                  "trust": -10,
                  "budget": 0,
                  "integrity": -10
                }
              },
              {
                "text": "Hand the assessed facts to counsel; legal steps (injunction, breach letter) follow the evidence",
                "best": true,
                "note": "Legal remedies ride on assessed facts. Investigators supply them; lawyers deploy them.",
                "effect": {
                  "clock": 2,
                  "trust": 10,
                  "budget": -10,
                  "integrity": 5
                }
              },
              {
                "text": "Email the competitor a warning letter yourself",
                "note": "Contacting third parties mid-investigation can breach duties, spook the evidence and poison the case.",
                "effect": {
                  "clock": 2,
                  "trust": -15,
                  "budget": -10,
                  "integrity": -15
                }
              }
            ]
          }
        ]
      },
      {
        "name": "Phase 3 — Close without breaking",
        "steps": [
          {
            "inject": "Staff are gossiping. Someone posts “corporate spying drama” on an internal forum. Productivity dips.",
            "choices": [
              {
                "text": "Share partial details to show leadership is acting",
                "note": "Leaks compound: the case weakens and the workforce learns investigations are theatre.",
                "effect": {
                  "clock": 1,
                  "trust": -15,
                  "budget": 0,
                  "integrity": -10
                }
              },
              {
                "text": "Say nothing at all until the case ends",
                "note": "Silence lets rumour fill the vacuum for weeks; a neutral reminder costs one paragraph.",
                "effect": {
                  "clock": 2,
                  "trust": -5,
                  "budget": 0,
                  "integrity": 0
                }
              },
              {
                "text": "Neutral reminder of the acceptable-use and leaver policies; no case details",
                "best": true,
                "note": "Confidentiality protects the process and the person. Policy reminders answer the gossip without feeding it.",
                "effect": {
                  "clock": 1,
                  "trust": 5,
                  "budget": 0,
                  "integrity": 5
                }
              }
            ]
          },
          {
            "inject": "Post-case review: DLP never saw the USB copy because policy excluded engineering laptops, and leaver access review is manual.",
            "choices": [
              {
                "text": "Fund DLP coverage for all laptops, automate leaver access revocation, add USB egress alerting — with owners",
                "best": true,
                "note": "Systemic fixes with owners: the next quiet leaver meets controls, not chance.",
                "effect": {
                  "clock": 1,
                  "trust": 10,
                  "budget": -10,
                  "integrity": 10
                }
              },
              {
                "text": "Accept: insider risk is unfixable",
                "note": "Resignation in a risk register is a choice — and an auditable one.",
                "effect": {
                  "clock": 1,
                  "trust": -5,
                  "budget": 0,
                  "integrity": -20
                }
              },
              {
                "text": "Search every leaver’s laptop going forward, no policy change",
                "note": "Blanket suspicion without policy, notification or governance is its own legal exposure.",
                "effect": {
                  "clock": 2,
                  "trust": -10,
                  "budget": -5,
                  "integrity": -5
                }
              }
            ]
          }
        ]
      }
    ],
    "debrief": [
      "Preserve before confrontation: tipped-off subjects destroy evidence.",
      "HR, legal and IR run one plan — sequencing is everything.",
      "Hashes and custody make evidence admissible; shortcuts make it theatre.",
      "Legal remedies ride on assessed facts, delivered by investigators.",
      "Systemic fixes: DLP coverage, automated leaver revocation, egress alerting."
    ]
  },

  {
    "id": "sim-blackout",
    "name": "Blackout: the city goes dark",
    "track": "resilience",
    "blurb": "A national power failure at midday. Generators, fuel, cash, comms and a workforce that cannot get home.",
    "difficulty": "advanced",
    "phases": [
      {
        "name": "Phase 1 — Detect & declare",
        "steps": [
          {
            "inject": "14:07 — power fails across the metropolitan grid. Your UPS picks up the data hall; three branch offices go dark; mobile networks report congestion.",
            "context": "The utility says restoration time is “unknown”. Your generator has roughly 30 hours of fuel at current load.",
            "choices": [
              {
                "text": "Move everything to another cloud region immediately",
                "note": "A mass migration under pressure, on degraded power and congested networks, is a second outage with better branding.",
                "effect": {
                  "clock": 3,
                  "trust": -5,
                  "budget": -15,
                  "integrity": -15
                }
              },
              {
                "text": "Declare a continuity incident, start the fuel and runtime log, shed non-essential load",
                "best": true,
                "note": "Declaration is free and buys decision speed; the runtime log turns fuel into a managed clock, and early load-shedding stretches it.",
                "effect": {
                  "clock": 1,
                  "trust": 5,
                  "budget": -1,
                  "integrity": 3
                }
              },
              {
                "text": "Wait an hour — grid failures usually resolve quickly",
                "note": "Every branch decision made in that hour was improvised, and your 30 hours of runtime quietly became 29.",
                "effect": {
                  "clock": 2,
                  "trust": -10,
                  "budget": 0,
                  "integrity": -10
                }
              }
            ]
          },
          {
            "inject": "The national mobile-data network degrades; chat and video tools are unreliable. Staff in transit cannot reach the bridge.",
            "context": "Your call tree was written assuming mobile data works. Half the roster has not checked in.",
            "choices": [
              {
                "text": "Create a new chat group and hope congestion clears",
                "note": "Improvised channels on degraded networks gather half the people and none of the roles; two hours later you are doing roll-call from memory.",
                "effect": {
                  "clock": 2,
                  "trust": -12,
                  "budget": 0,
                  "integrity": -5
                }
              },
              {
                "text": "Tell staff to keep trying the normal tools",
                "note": "“Keep trying” is not an instruction — and staff standing in car parks refreshing a dead app is a safety problem.",
                "effect": {
                  "clock": 1,
                  "trust": -15,
                  "budget": 0,
                  "integrity": -5
                }
              },
              {
                "text": "Switch to the pre-agreed fallback channel — SMS tree plus physical check-in points — and account for people first",
                "best": true,
                "note": "People before servers. A fallback nobody practised is not a fallback; the SMS tree and check-in points were rehearsed, so they work.",
                "effect": {
                  "clock": 1,
                  "trust": 8,
                  "budget": 0,
                  "integrity": 2
                }
              }
            ]
          },
          {
            "inject": "Card payments fail across your retail estate. Branches that kept power ask what to do with customers at the till.",
            "context": "A power cut is also a payments crisis: authorisation routes, store networks and cash logistics all move together.",
            "choices": [
              {
                "text": "Activate the pre-approved manual trading rule: cash with enforced limits, receipts above the limit, no branch-level exceptions",
                "best": true,
                "note": "Limits set in calm hours keep losses bounded and customers treated consistently; branches cannot improvise policy in the dark.",
                "effect": {
                  "clock": 1,
                  "trust": 7,
                  "budget": -1,
                  "integrity": 3
                }
              },
              {
                "text": "Let each branch decide how to trade",
                "note": "Some branches will be generous, some will refuse, and social media will reconcile the difference into a trust problem.",
                "effect": {
                  "clock": 1,
                  "trust": -15,
                  "budget": -10,
                  "integrity": -5
                }
              },
              {
                "text": "Suspend trading until power returns",
                "note": "Defensible for safety, but it is a business decision — make it deliberately, with revenue and staff-pay implications on the record.",
                "effect": {
                  "clock": 1,
                  "trust": -5,
                  "budget": -15,
                  "integrity": 0
                }
              }
            ]
          }
        ]
      },
      {
        "name": "Phase 2 — Keep it running",
        "steps": [
          {
            "inject": "Hour 4: the utility warns of rotating blackouts overnight. Your fuel supplier says its own depot pumps are electric.",
            "context": "Your runtime math just changed: the generator needs a fuel plan that does not depend on the grid.",
            "choices": [
              {
                "text": "Shut the data hall gracefully and wait for the grid",
                "note": "Sometimes right — but make it a decision: which services survive on the sites with power, and who re-verifies data on restart?",
                "effect": {
                  "clock": 2,
                  "trust": -8,
                  "budget": 5,
                  "integrity": 5
                }
              },
              {
                "text": "Dispatch the contracted fuel courier (manual dispensing clause) and reorder the priority list from the runtime log",
                "best": true,
                "note": "The fuel contract with manual dispensing exists for this exact hour; the runtime log tells you which loads to drop first.",
                "effect": {
                  "clock": 2,
                  "trust": 4,
                  "budget": -3,
                  "integrity": 3
                }
              },
              {
                "text": "Ask staff to bring generators from home",
                "note": "Improvised generation wired into your electrics is a fire, backfeed and safety incident. Nobody does this twice.",
                "effect": {
                  "clock": 2,
                  "trust": -10,
                  "budget": -5,
                  "integrity": -20
                }
              }
            ]
          },
          {
            "inject": "Hour 7: a national broadcaster quotes “a major employer” whose staff were told to sleep at the office. It is you, and no such instruction was given.",
            "context": "A mishearing has become a headline; staff families are calling; the story is now about duty of care.",
            "choices": [
              {
                "text": "Ignore it — the broadcaster will move on",
                "note": "It will not. Duty-of-care stories attract regulators before they attract corrections.",
                "effect": {
                  "clock": 1,
                  "trust": -20,
                  "budget": 0,
                  "integrity": -5
                }
              },
              {
                "text": "Have the facility manager “clarify” from his personal account",
                "note": "Two voices, one uncontrolled, and his account now owns a corporate story he cannot unsay.",
                "effect": {
                  "clock": 1,
                  "trust": -15,
                  "budget": 0,
                  "integrity": -5
                }
              },
              {
                "text": "Correct the record now via the comms lead: facts, next update time, and where families can reach information",
                "best": true,
                "note": "Fast, factual correction from the single approved voice stops the story calcifying; the family information line is duty of care made visible.",
                "effect": {
                  "clock": 1,
                  "trust": 8,
                  "budget": 0,
                  "integrity": 2
                }
              }
            ]
          },
          {
            "inject": "Hour 9: power returns to two of your four sites. The utility warns of further cuts tonight. The backlog is growing.",
            "context": "Everything wants to come back at once: applications, backlog processing, and people who have not slept.",
            "choices": [
              {
                "text": "Restart in dependency order (identity, network, storage, apps) with data-integrity checks between tiers",
                "best": true,
                "note": "Power returning is not recovery; ordered restarts with integrity checks are. Tonight's forecast is why the standby plan stays armed.",
                "effect": {
                  "clock": 2,
                  "trust": 6,
                  "budget": 0,
                  "integrity": 5
                }
              },
              {
                "text": "Switch everything on together and clear the backlog",
                "note": "Simultaneous boot floods the circuits that survived; split-brain data is a night-two incident you wrote yourself.",
                "effect": {
                  "clock": 2,
                  "trust": -10,
                  "budget": -5,
                  "integrity": -20
                }
              },
              {
                "text": "Declare victory — power is back",
                "note": "The watch stands down at your command, not the utility's. Declared incidents close declared, with checks.",
                "effect": {
                  "clock": 1,
                  "trust": -15,
                  "budget": 0,
                  "integrity": -10
                }
              }
            ]
          }
        ]
      },
      {
        "name": "Phase 3 — Restore & stand down",
        "steps": [
          {
            "inject": "Hour 20: power is stable. Reconciliation shows 300 manually-recorded cash transactions that never entered the ledger.",
            "context": "The manual trading rule worked; the reconciliation step is what makes it survive the audit.",
            "choices": [
              {
                "text": "Write the 300 off as rounding error",
                "note": "Customers notice write-offs, auditors notice them faster, and neither forgives them.",
                "effect": {
                  "clock": 1,
                  "trust": -15,
                  "budget": 0,
                  "integrity": -20
                }
              },
              {
                "text": "Time-boxed catch-up: reconcile in batches, publish customer corrections, keep the manual rule until zero-drift",
                "best": true,
                "note": "Batched reconciliation with customer corrections converts improvisation into an auditable story; zero-drift is the exit criterion.",
                "effect": {
                  "clock": 2,
                  "trust": 6,
                  "budget": -2,
                  "integrity": 5
                }
              },
              {
                "text": "Enter all 300 at once and move on",
                "note": "Uncoordinated catch-up duplicates records and buries the two genuinely wrong ones.",
                "effect": {
                  "clock": 2,
                  "trust": -5,
                  "budget": -5,
                  "integrity": -15
                }
              }
            ]
          },
          {
            "inject": "Stand-down review: the runtime log shows you survived on 26 of 30 hours of fuel. The board asks what changes now.",
            "context": "Flawless improvisation is luck wearing a lanyard. Fund the fixes, or rehearse the next blackout.",
            "choices": [
              {
                "text": "Accept the risk: national blackouts are rare",
                "note": "Rare is what every register says in the year before the risk register is quoted back to you.",
                "effect": {
                  "clock": 1,
                  "trust": -5,
                  "budget": 0,
                  "integrity": -15
                }
              },
              {
                "text": "Buy diesel generators for every site",
                "note": "Generators need fuel, transfer switches, load tests and maintenance — hardware without an operating model is a rusting liability.",
                "effect": {
                  "clock": 1,
                  "trust": -5,
                  "budget": -20,
                  "integrity": -5
                }
              },
              {
                "text": "Fund the gaps with owners: fuel contract with manual dispensing, fallback-channel drill, manual-trading limits review — and schedule the exercise",
                "best": true,
                "note": "Systemic fixes with owners and a scheduled exercise turn this blackout into the last unrehearsed one.",
                "effect": {
                  "clock": 1,
                  "trust": 10,
                  "budget": -3,
                  "integrity": 5
                }
              }
            ]
          }
        ]
      }
    ],
    "debrief": [
      "Fuel, runtime and load are one clock — manage it from minute one.",
      "People before servers: fallback comms must be rehearsed, not invented.",
      "Limits decided in calm hours keep manual trading bounded and consistent.",
      "One approved voice corrects the record; improvised voices amplify it.",
      "Power restored is not service restored — restart in dependency order, reconcile, then stand down."
    ]
  },
  {
    "id": "sim-ai-agent",
    "name": "The agent ran amok",
    "track": "resilience",
    "blurb": "An AI agent with production credentials mass-deletes and mis-sends overnight. New failure mode, same discipline — plus a recovery of its own.",
    "difficulty": "advanced",
    "phases": [
      {
        "name": "Phase 1 — Detect & contain",
        "steps": [
          {
            "inject": "06:40 — the AI operations agent, deployed last week to “automate data hygiene”, has deleted 180,000 records flagged as duplicates and emailed 12,000 customers a “correction” notice. It started at 03:00.",
            "context": "The agent runs with a service account holding read-write on the customer database and send rights on the notification service. Its weekly eval was skipped.",
            "choices": [
              {
                "text": "Let it finish — maybe the deduplication logic is fine",
                "note": "Every minute is 400 more records. Hope is not a containment strategy, and “maybe” is doing a lot of work in that sentence.",
                "effect": {
                  "clock": 3,
                  "trust": -20,
                  "budget": 0,
                  "integrity": -25
                }
              },
              {
                "text": "Pause the agent and freeze its service account — preserve prompt, completion and tool-call logs before anything else",
                "best": true,
                "note": "Contain first, evidence second: the logs are both your undo script and your regulator record, and they vanish with the next log rotation.",
                "effect": {
                  "clock": 1,
                  "trust": 5,
                  "budget": 0,
                  "integrity": 4
                }
              },
              {
                "text": "Delete the agent's deployment so it can never run again",
                "note": "That destroys the configuration and audit trail you need to answer “what exactly did it touch?” — pausing is reversible, destroying is not.",
                "effect": {
                  "clock": 2,
                  "trust": -5,
                  "budget": 0,
                  "integrity": -15
                }
              }
            ]
          },
          {
            "inject": "Bounding the damage: which systems could the agent's credentials reach, and did it actually use all of them?",
            "context": "The service account was granted broadly “so it wouldn't hit permission walls”. Nobody has a precise map.",
            "choices": [
              {
                "text": "Ask the vendor's support chat what the agent did",
                "note": "Useful eventually, but the authoritative record is your own audit trail — and vendors answer in days, not hours.",
                "effect": {
                  "clock": 2,
                  "trust": -8,
                  "budget": 0,
                  "integrity": -5
                }
              },
              {
                "text": "Assume it only touched the database it was pointed at",
                "note": "“Pointed at” and “entitled to” are different sets. The first wrong downstream report will teach you the difference publicly.",
                "effect": {
                  "clock": 2,
                  "trust": -15,
                  "budget": 0,
                  "integrity": -15
                }
              },
              {
                "text": "Reconstruct the blast radius from the tool-call trace and credential audit logs, then enumerate downstream consumers of every touched dataset",
                "best": true,
                "note": "Logs answer what memory cannot; the consumer list is what turns “data is wrong” into an actionable correction programme.",
                "effect": {
                  "clock": 2,
                  "trust": 4,
                  "budget": -1,
                  "integrity": 4
                }
              }
            ]
          },
          {
            "inject": "The 12,000 correction emails contain a statement that is wrong for about 8% of recipients. Three of them have replied angrily on social media.",
            "context": "The comms lead is asking whether to send a follow-up. Legal wants to know if this is a notification event.",
            "choices": [
              {
                "text": "Hold a follow-up until the error list is exact, then send a targeted, reviewed correction with a named contact",
                "best": true,
                "note": "A correction with errors is a second incident; target the affected recipients, review the wording, give humans to contact.",
                "effect": {
                  "clock": 2,
                  "trust": 5,
                  "budget": -1,
                  "integrity": 3
                }
              },
              {
                "text": "Send an immediate blanket apology to all 12,000",
                "note": "Fast, but it re-contacts people who were never wrong, admits errors you have not enumerated, and invites a second wave of replies you cannot answer.",
                "effect": {
                  "clock": 1,
                  "trust": -10,
                  "budget": -5,
                  "integrity": -5
                }
              },
              {
                "text": "Reply individually to the three angry customers only",
                "note": "Quiet fixes for the loud, silence for the quiet 960 who are also wrong — that asymmetry becomes the story later.",
                "effect": {
                  "clock": 1,
                  "trust": -15,
                  "budget": 0,
                  "integrity": -5
                }
              }
            ]
          }
        ]
      },
      {
        "name": "Phase 2 — Undo & reconcile",
        "steps": [
          {
            "inject": "Recovery: 180,000 deleted records, some legitimately duplicated, some not. The “duplicates” judgement is gone with the agent's session.",
            "context": "Point-in-time restore is possible to 02:55 — before the agent started. Everything since is suspect.",
            "choices": [
              {
                "text": "Re-run the deduplication manually with a better script",
                "note": "Same blast radius, same judgement problem, now without the guardrails — the definition of doing it again harder.",
                "effect": {
                  "clock": 3,
                  "trust": -10,
                  "budget": -5,
                  "integrity": -20
                }
              },
              {
                "text": "Restore the dataset to 02:55 in a clean room, then replay only verified-good writes forward, reconciling agent actions from its trace",
                "best": true,
                "note": "Clean-room restore plus traced replay is the same discipline as any rogue-automation recovery — the agent is just a script with vocabulary.",
                "effect": {
                  "clock": 3,
                  "trust": 6,
                  "budget": -3,
                  "integrity": 5
                }
              },
              {
                "text": "Restore the whole database to 02:55 in production",
                "note": "You would lose 15 hours of legitimate customer activity to save 8 hours of recovery work — and the trade must be conscious, not reflexive.",
                "effect": {
                  "clock": 2,
                  "trust": -10,
                  "budget": -10,
                  "integrity": -10
                }
              }
            ]
          },
          {
            "inject": "Root cause: the agent's retrieval scope included HR records and test data; a poisoned test document injected instructions; the eval that would have caught it was skipped to “ship the demo”.",
            "context": "The team that deployed it is in the room. The CEO asks how this was allowed.",
            "choices": [
              {
                "text": "Name and discipline whoever skipped the eval",
                "note": "The finding will be “nobody was required to run it” — a process failure wearing a person. Discipline closes the conversation, not the gap.",
                "effect": {
                  "clock": 1,
                  "trust": -15,
                  "budget": 0,
                  "integrity": -5
                }
              },
              {
                "text": "Ban AI tools company-wide",
                "note": "Unenforceable and untargeted: the problem was permissions and gates, which you would need for the next AI tool anyway.",
                "effect": {
                  "clock": 1,
                  "trust": -5,
                  "budget": -10,
                  "integrity": -5
                }
              },
              {
                "text": "Blameless review, then governance with owners: least-privilege per agent, human approval gates for irreversible actions, logged tool calls, a mandatory eval",
                "best": true,
                "note": "The system let a skipped eval become a 180,000-record deletion — fix the system: permissions, gates, logs and an eval that cannot be skipped.",
                "effect": {
                  "clock": 2,
                  "trust": 8,
                  "budget": -3,
                  "integrity": 5
                }
              }
            ]
          }
        ]
      },
      {
        "name": "Phase 3 — Verify & stand down",
        "steps": [
          {
            "inject": "Verification: the reconciled dataset looks right, but the finance team reports two customer balances still disagree with the ledger.",
            "context": "You are one meeting from closing. The temptation is to close anyway.",
            "choices": [
              {
                "text": "Hold the incident open until every consumer of the touched data re-verifies — finance included — with a zero-drift criterion",
                "best": true,
                "note": "Downstream consumers define done. Two known-wrong balances closing the incident is how wrong numbers become precedent.",
                "effect": {
                  "clock": 2,
                  "trust": 6,
                  "budget": 0,
                  "integrity": 5
                }
              },
              {
                "text": "Close and file the balances as a normal finance ticket",
                "note": "The link to the incident disappears with the incident, and the pattern — AI-touched data needs re-verification — is lost.",
                "effect": {
                  "clock": 1,
                  "trust": -10,
                  "budget": 0,
                  "integrity": -15
                }
              },
              {
                "text": "Ask the rebuilt agent to verify the balances",
                "note": "The tool that misjudged the data cannot be the judge of its own repair — verification needs an independent method.",
                "effect": {
                  "clock": 2,
                  "trust": -10,
                  "budget": 0,
                  "integrity": -10
                }
              }
            ]
          },
          {
            "inject": "Board question: the regulator has published guidance on AI governance and a customer asks whether an AI made decisions about their account.",
            "context": "You now have one incident of evidence, an angry press cycle, and a board meeting on Thursday.",
            "choices": [
              {
                "text": "Delay the answer until the meeting",
                "note": "The customer asked today. Delay reads as cover-up in an AI story, which is the one genre where ambiguity always gets priced against you.",
                "effect": {
                  "clock": 1,
                  "trust": -12,
                  "budget": 0,
                  "integrity": -5
                }
              },
              {
                "text": "Disclose plainly: what the agent did, what was restored, the controls now in place — and register the AI estate in the supplier and risk registers",
                "best": true,
                "note": "Plain disclosure plus governance evidence is how an AI incident becomes a maturity story; hiding the fact is how it becomes the second one.",
                "effect": {
                  "clock": 1,
                  "trust": 8,
                  "budget": -2,
                  "integrity": 3
                }
              },
              {
                "text": "Confirm that “a human reviewed every decision”",
                "note": "Only if it is true. If it is not, this sentence becomes the story — and the evidence file makes it checkable.",
                "effect": {
                  "clock": 1,
                  "trust": -20,
                  "budget": 0,
                  "integrity": -10
                }
              }
            ]
          }
        ]
      }
    ],
    "debrief": [
      "Pause and preserve: agent logs are the undo script and the regulator record.",
      "The blast radius is what the credentials could reach, not what the agent was pointed at.",
      "Clean-room restore plus traced replay — recovery discipline is the same for scripts and agents.",
      "Least privilege, approval gates for irreversible actions, logged tool calls, an eval that cannot be skipped.",
      "Downstream consumers define done: verify with zero drift before you close."
    ]
  },
  {
    "id": "sim-wiper",
    "name": "The wiper",
    "track": "dfir",
    "blurb": "A destructive attack with the fingerprints of a state actor wipes hosts and backups. Nothing to ransom — everything to rebuild.",
    "difficulty": "advanced",
    "phases": [
      {
        "name": "Phase 1 — Detect & declare",
        "steps": [
          {
            "inject": "05:20 — monitoring shows mass file overwrites on file servers, master boot records corrupted on a dozen hosts, and event logs being cleared. There is no ransom note.",
            "context": "Attribution chatter on threat intel feeds points at a state-linked group. The finance system is dark. So is the plant's reporting link.",
            "choices": [
              {
                "text": "Wait for the security vendor to confirm attribution",
                "note": "Destruction is underway; attribution can arrive later. Waiting treats an opinion as a containment prerequisite.",
                "effect": {
                  "clock": 3,
                  "trust": -15,
                  "budget": 0,
                  "integrity": -20
                }
              },
              {
                "text": "Declare a major incident, treat as destructive attack, isolate IT/OT boundaries and start the evidence capture",
                "best": true,
                "note": "No ransom note means no negotiation track — recovery and attribution are the whole game, and the IT/OT boundary decides whether it stays an IT incident.",
                "effect": {
                  "clock": 1,
                  "trust": 5,
                  "budget": 0,
                  "integrity": 4
                }
              },
              {
                "text": "Reboot the affected servers and see if they come back",
                "note": "Corrupted boot records mean many will not — and each reboot overwrites memory evidence while the wiper may still be spreading.",
                "effect": {
                  "clock": 2,
                  "trust": -10,
                  "budget": 0,
                  "integrity": -15
                }
              }
            ]
          },
          {
            "inject": "The backup catalogue shows the last full backup completed — but three of five restore points were deleted at 04:50, just before the wiping began.",
            "context": "Someone walked the recovery path before firing the wiper. The immutable copy is your last clean point.",
            "choices": [
              {
                "text": "Start restoring the latest full backup to production immediately",
                "note": "Restoring into an estate you have not scoped re-exposes whatever path the attacker used — and a half-clean restore of a wiped domain is its own disaster.",
                "effect": {
                  "clock": 3,
                  "trust": -10,
                  "budget": -5,
                  "integrity": -15
                }
              },
              {
                "text": "Pay the extortion message that arrives an hour later",
                "note": "There is no decrypter — the data is destroyed, not encrypted. This is extortion riding an outage, and it funds the next one.",
                "effect": {
                  "clock": 1,
                  "trust": -20,
                  "budget": -20,
                  "integrity": 0
                }
              },
              {
                "text": "Freeze backup jobs, verify the immutable copy's integrity and hash the catalogue before touching anything",
                "best": true,
                "note": "The immutable copy is the lifeline — verify before you lean on it, and the catalogue hash becomes evidence of what was deleted.",
                "effect": {
                  "clock": 1,
                  "trust": 4,
                  "budget": -1,
                  "integrity": 4
                }
              }
            ]
          },
          {
            "inject": "Scope check: wiping started on the file servers, but the hypervisor management plane shows logins from the same account hours earlier.",
            "context": "Whoever holds the hypervisor holds every guest — and the backups on it.",
            "choices": [
              {
                "text": "Isolate the management plane, assume all guests compromised, and snapshot surviving hosts for evidence before any rebuild",
                "best": true,
                "note": "The management plane is the crown jewel in a wiper event; snapshots preserve what the wiper missed and scope what must be rebuilt clean.",
                "effect": {
                  "clock": 2,
                  "trust": 5,
                  "budget": -2,
                  "integrity": 3
                }
              },
              {
                "text": "Rebuild wiped servers first — the management plane looks fine",
                "note": "“Looks fine” is what it is designed to look like. Rebuilding onto a compromised plane re-wipes your work by schedule.",
                "effect": {
                  "clock": 3,
                  "trust": -10,
                  "budget": -10,
                  "integrity": -15
                }
              },
              {
                "text": "Disconnect everything including the plant link, all at once",
                "note": "Blanket disconnection may be right eventually — but the plant decision needs the safety conversation first, not a reflex.",
                "effect": {
                  "clock": 2,
                  "trust": -8,
                  "budget": -5,
                  "integrity": 0
                }
              }
            ]
          }
        ]
      },
      {
        "name": "Phase 2 — Contain & rebuild",
        "steps": [
          {
            "inject": "The national CERT calls: three peer organisations hit overnight with the same tooling. They ask what your telemetry shows.",
            "context": "Sharing indicators could slow the campaign — and every disclosure decision now has legal and trust consequences.",
            "choices": [
              {
                "text": "Post the raw logs on your public status page",
                "note": "Raw logs contain personal data and operational detail; disclosure needs assessment, not a firehose.",
                "effect": {
                  "clock": 1,
                  "trust": -10,
                  "budget": 0,
                  "integrity": -10
                }
              },
              {
                "text": "Share assessed indicators under the CERT's rules with counsel's nod; join the coordination call",
                "best": true,
                "note": "CERTs exist for this exact hour; shared indicators protect peers and buy you goodwill and intel you cannot buy.",
                "effect": {
                  "clock": 2,
                  "trust": 5,
                  "budget": -3,
                  "integrity": 3
                }
              },
              {
                "text": "Share nothing until the investigation closes",
                "note": "Weeks of silence during an active campaign — regulators and peers both remember who sat it out.",
                "effect": {
                  "clock": 1,
                  "trust": -15,
                  "budget": 0,
                  "integrity": -5
                }
              }
            ]
          },
          {
            "inject": "Rebuild planning: identity, 200 servers, the plant reporting link, and the finance system. The board asks for a date.",
            "context": "Rebuild-from-clean is the only path: identity first, then the golden images, then data from the verified immutable copy.",
            "choices": [
              {
                "text": "Promise everything back in three days",
                "note": "You cannot rebuild identity, 200 hosts and a plant link in three days on a good week — the promise becomes the second crisis.",
                "effect": {
                  "clock": 1,
                  "trust": -20,
                  "budget": 0,
                  "integrity": -5
                }
              },
              {
                "text": "Refuse to give any date until every system is verified",
                "note": "Silence cedes the narrative; give the plan and the checkpoints, not a shrug.",
                "effect": {
                  "clock": 1,
                  "trust": -12,
                  "budget": 0,
                  "integrity": -5
                }
              },
              {
                "text": "Give a staged plan with confidence ranges: identity day 2, core services day 4, full estate in two weeks — honest about what cannot be rushed",
                "best": true,
                "note": "A staged, confidence-ranged plan survives contact with reality; a single optimistic date becomes the story when it slips.",
                "effect": {
                  "clock": 2,
                  "trust": 5,
                  "budget": -2,
                  "integrity": 4
                }
              }
            ]
          }
        ]
      },
      {
        "name": "Phase 3 — Restore & report",
        "steps": [
          {
            "inject": "Day 3: identity is rebuilt, core services are returning from the immutable copy. The plant asks when its reporting link returns — the plant itself never stopped running.",
            "context": "The OT side ran on local control, as designed. Now IT must reconnect without introducing risk into a working process.",
            "choices": [
              {
                "text": "Reconnect the OT link through the verified DMZ only, with the plant's own change-control sign-off on every step",
                "best": true,
                "note": "The process is safe and running — the reconnection is a change to a working system, so plant change-control owns the gate.",
                "effect": {
                  "clock": 2,
                  "trust": 6,
                  "budget": 0,
                  "integrity": 4
                }
              },
              {
                "text": "Reconnect directly to speed up reporting",
                "note": "A flat reconnection defeats the segmentation that kept the wiper out of the plant — the one control that worked.",
                "effect": {
                  "clock": 1,
                  "trust": -10,
                  "budget": -5,
                  "integrity": -20
                }
              },
              {
                "text": "Keep the plant isolated indefinitely",
                "note": "Safe but drifting: the longer the isolation, the bigger the blind spot over the process — reconnection is a plan, not a taboo.",
                "effect": {
                  "clock": 1,
                  "trust": -8,
                  "budget": -5,
                  "integrity": -5
                }
              }
            ]
          },
          {
            "inject": "Day 14: services are restored. The regulator, the insurer and the board all want the final report, and journalists ask whether a state attacked you.",
            "context": "Attribution is intelligence agencies' work. Your report is about what happened, what you fixed, and what remains.",
            "choices": [
              {
                "text": "Say nothing until litigation ends",
                "note": "Years of silence for an event everyone watched happen — the vacuum fills with worse.",
                "effect": {
                  "clock": 1,
                  "trust": -20,
                  "budget": 0,
                  "integrity": -5
                }
              },
              {
                "text": "Publish the factual report: timeline, impact, remediation — leave attribution to the authorities and let the regulator have the detail first",
                "best": true,
                "note": "Facts you can evidence, attribution you decline to guess — that report satisfies regulators, insurers and courts, and it ages well.",
                "effect": {
                  "clock": 1,
                  "trust": 8,
                  "budget": -2,
                  "integrity": 3
                }
              },
              {
                "text": "Name the state actor to control the story",
                "note": "Attribution you cannot evidence becomes the headline's error — and a geopolitical statement you did not mean to make.",
                "effect": {
                  "clock": 1,
                  "trust": -15,
                  "budget": 0,
                  "integrity": -10
                }
              }
            ]
          }
        ]
      }
    ],
    "debrief": [
      "No ransom note means no negotiation track — recovery and evidence are the whole game.",
      "Verify the immutable copy before you lean on it; the catalogue hash is evidence.",
      "The hypervisor management plane is the crown jewel; assume all guests compromised.",
      "Rebuild-from-clean in stages: identity first, honest ranges over optimistic dates.",
      "The plant stayed safe because segmentation worked — reconnect through the DMZ, under plant change-control."
    ]
  }
];
