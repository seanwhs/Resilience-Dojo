# Foundations
**BIA** finds what hurts and how fast. **BC** keeps the business serving while normal work is broken. **DR**, a part of BC, restores systems and data. **Crisis management** leads above both.
```mermaid
flowchart LR
  Govern --> Risk --> BIA --> Strategy --> Plans --> Exercise --> Improve --> Govern
```
| Metric | Question | Pitfall |
|---|---|---|
| RTO | How long may it stay down? | Zero for everything, unfunded |
| RPO | How much recent data may we lose? | Assuming backup frequency equals RPO |
| MTPD / MAO | When is the harm unacceptable? | No buffer below it |
| MBCO | What minimum service must continue? | Expecting 100% at once |
| WRT | How long to verify data and clear backlog? | Forgetting it |

**Rule:** RTO + WRT must not exceed MTPD. These targets are business decisions that need funding.
