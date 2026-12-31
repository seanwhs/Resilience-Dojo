# Deep dive — Ransomware economics

Payment decisions improve dramatically when you know what the market actually looks like. The on-chain record gives us better data on extortion than most industries have on themselves.

## What attackers actually received

Chainalysis tracks payments to addresses attributed to ransomware actors:

- **2022:** ~$567 million on-chain
- **2023:** ~$1.25 billion — the record year
- **2024:** ~$813.55 million — a **35% decline**, the first fall since 2022
- **2025:** ~$820 million — a further **~8% decline**, *even as claimed attacks rose ~50%* (Chainalysis 2026 Crypto Crime Report)

Read that carefully: **attacks up, revenue down**. The market is fragmenting into more, smaller attacks — and more victims are refusing to pay.

## The median moved the other way

Aggregate revenue fell while the **median ransom payment rose ~368%**, from roughly $12,738 in 2024 to about **$59,556 in 2025**. The story behind the numbers: big-game hunting (large, negotiated extortion) has become riskier and less reliably paid, so actors shifted toward higher-volume attacks on mid-market organisations, and the large demands that *are* paid carry seven-figure sums that skew the average.

Meanwhile Chainalysis' X-Forcible dataset shows the **payment rate dropping to a record low** — in 2022 around 79% of victims paid; by 2024 the recorded rate had roughly halved, and 2025 continued the slide. Less than a third of victims now pay, by most industry estimates. Two forces drive it: prepared organisations (immutable backups that actually restore) and the growing legal exposure around paying — sanctions screening under OFAC and equivalent regimes makes paying a regulated decision, not a business one.

## What a ransomware incident costs, with or without payment

IBM's *Cost of a Data Breach Report 2025* put the **global average breach cost at $4.44 million** and the US average at **$10.22 million** — with the **breach lifecycle at 241 days** (158 to identify, 83 to contain), the shortest in nine years. Faster detection pays: breaches contained under 200 days cost materially less. Ransomware specifically is the costliest attack class it tracks.

The operating-cost side is visible in public cases:

- **Marks & Spencer (2025):** a help-desk social-engineering intrusion over the Easter weekend; M&S reported a hit of roughly **£300 million** to operating profit, online orders paused for weeks, and empty shelves through May.
- **Jaguar Land Rover (2025):** production halted from 31 August into October; JLR booked **£196 million** of costs in the September quarter, an underlying **£485 million** loss, and the Bank of England cited the attack as a measurable drag on UK activity in its November 2025 Monetary Policy Report.
- **Change Healthcare (2024):** UnitedHealth disclosed costs in the billions; clinical workflows across the US reverted to paper for weeks.

## The pay decision, armed with the numbers

If less than a third pay, if decrypters frequently restore data badly, if payment invites a second demand (a large share of payers are asked again), and if sanctions exposure can convert your payment into your own legal problem — then the reference decision is structural, not emotional: **restore beats ransom** when restore is real.

That makes the ransomware economics argument for three unglamorous investments:

1. **The immutable, offline copy** — the single control that converts "we must pay" into "we never needed to".
2. **Timed, application-verified restores** — a backup that has never been restored is a hope, not a control. See the [restore-gap deep dive](/learn/resilience/resilience-deep/restore-reality).
3. **Isolated credentials** — the most common kill mechanism for backups is stolen domain/SSO credentials, not storage corruption.

## Practise it

- Run the [3-2-1-1-0 backup audit](/tools/backup) — it prices your ransomware exposure in gaps.
- Play [Crisis Command: *Sixty hours*](/sim) — the pay decision arrives at hour forty-something.
- Check your reporting clocks with the [deadline planner](/tools/deadlines) — extortion adds obligations, it does not remove them.

## Sources

- Chainalysis, *Crypto Crime Report* 2025 & 2026 (crypto-crime-ransomware posts): $813.55M (2024, −35%), $820M (2025, −8%), claimed attacks +50%, median $12,738→$59,556 (+368%); BleepingComputer on the record-low payment rate.
- IBM, *Cost of a Data Breach Report 2025*: global average $4.44M, US $10.22M, lifecycle 241 days (158 identify / 83 contain).
- Jaguar Land Rover cyberattack — Wikipedia/press: £196M quarterly cost, £485M underlying loss; Bank of England MPR (Nov 2025) reference. M&S impact ~£300M — supplychaindigital and 2025 press coverage.
