# Business impact analysis
Ask outcome questions: what breaks first if nobody can log in at 9 AM? What work has a legal deadline? When are the peaks?

Score financial, operational, legal and human impact from 1 to 5 at 1h, 4h, 24h, 72h and 1 week. Challenge "critical" claims: what is lost at 4 hours, and at 48?

Map people, applications and data, infrastructure, facilities and vendors. A checkout cannot recover faster than its sign-in or DNS.

| Tier | RTO | RPO | Example |
|---|---|---|---|
| 0 Foundational | Minutes | Near zero | Identity, DNS |
| 1 Critical | Under 4h | Under 15 min | Payments |
| 2 Essential | 4 to 24h | 1 to 4h | Payroll |
| 3 Deferrable | 24 to 72h | 24h | Wiki |
| 4 Non-essential | Over a week | Weekly | Sandbox |
