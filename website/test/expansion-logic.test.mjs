import test from 'node:test';
import assert from 'node:assert';
import { ale, residualAle, controlCase, quantifyRisks, matrixCell } from '../src/lib/risk.ts';
import { depAnalysis, depthOf, DEP_SEED } from '../src/lib/deps.ts';
import { recommend } from '../src/lib/strategy.ts';
import { classify, iocSummary, watchlistCsv } from '../src/lib/ioc.ts';
import { custodyAudit, validateHash, nextId, custodyCsv, CUSTODY_SEED } from '../src/lib/custody.ts';

/* ---- Risk & ALE ---- */
test('ALE arithmetic and residual risk', () => {
  assert.equal(ale(1_000_000, 0.25), 250_000);
  assert.equal(residualAle(1_000_000, 0.25, 0.6), 100_000);
  const capped = residualAle(1_000_000, 0.25, 0.99);
  assert.ok(Math.abs(capped - 12_500) < 0.01, `effectiveness caps at 95%: got ${capped}`); // float-safe
});

test('control verdict: invest when saving beats cost, reject when not', () => {
  const invest = controlCase({ aleBefore: 600_000, aleAfter: 200_000, controlCost: 220_000 });
  assert.equal(invest.verdict, 'invest');
  assert.equal(invest.paybackYears, 220_000 / 400_000);
  const marginal = controlCase({ aleBefore: 500_000, aleAfter: 260_000, controlCost: 220_000 });
  assert.equal(marginal.verdict, 'marginal');
  const reject = controlCase({ aleBefore: 100_000, aleAfter: 90_000, controlCost: 200_000 });
  assert.equal(reject.verdict, 'reject');
  assert.equal(reject.paybackYears, 20, 'pays back only in 20 years — that is why it is rejected');
});

test('quantifyRisks sorts by ALE descending', () => {
  const rows = quantifyRisks([
    { id: 'a', name: 'small', sle: 10_000, aro: 0.1, controlCost: 100, effectiveness: 0.5 },
    { id: 'b', name: 'big', sle: 1_000_000, aro: 0.5, controlCost: 1000, effectiveness: 0.5 },
  ]);
  assert.equal(rows[0].name, 'big');
});

test('matrixCell bands 1-25 scores', () => {
  assert.equal(matrixCell(1, 1).band, 'low');
  assert.equal(matrixCell(2, 3).band, 'moderate');
  assert.equal(matrixCell(3, 4).band, 'high');
  assert.equal(matrixCell(5, 4).band, 'critical');
});

/* ---- Dependency mapper ---- */
test('seed estate: concentration and spofs are found', () => {
  const a = depAnalysis(DEP_SEED);
  assert.ok(a.concentration.some((c) => c.supplier === 'AuthWorks'), 'AuthWorks shared by 2 tier-1s');
  assert.ok(a.spofs.some((s) => s.id === 'iam-cloud'), 'iam-cloud underpins several tier-1 services');
  assert.ok(a.maxDepth >= 2, 'checkout → payments → identity → iam-cloud is 3 hops');
});

test('cycles are detected', () => {
  const a = depAnalysis([
    { id: 'a', name: 'A', tier: 1, dependencies: ['b'] },
    { id: 'b', name: 'B', tier: 2, dependencies: ['a'] },
  ]);
  assert.equal(a.cycles.length, 1);
});

test('missing references surface', () => {
  const a = depAnalysis([{ id: 'x', name: 'X', tier: 1, dependencies: ['ghost'] }]);
  assert.deepEqual(a.missing, ['ghost']);
});

test('depthOf guards against cycles', () => {
  const svcs = [
    { id: 'a', name: 'A', tier: 1, dependencies: ['b'] },
    { id: 'b', name: 'B', tier: 2, dependencies: ['a'] },
  ];
  assert.equal(depthOf('a', svcs), 2); // a→b→a, cycle-guarded
});

/* ---- Strategy selector ---- */
test('tight budget keeps backup-restore feasible and cheapest', () => {
  const v = recommend({ hourlyLoss: 5000, outagesPerYear: 0.5, rtoTarget: 24, rpoTarget: 24, budget: 25_000, capability: 0 });
  assert.equal(v.best.name, 'Backup and restore');
  assert.ok(v.best.feasible);
  assert.ok(v.rows.filter((r) => r.feasible).length === 1, 'higher postures exceed the ceiling');
});

test('impossible constraints still return the closest economic fit', () => {
  const v = recommend({ hourlyLoss: 1_000_000, outagesPerYear: 3, rtoTarget: 0.01, rpoTarget: 0, budget: 10_000, capability: 0 });
  assert.ok(v.rows.every((r) => !r.feasible));
  assert.ok(v.best, 'a best is still returned');
  assert.match(v.headline, /No posture fits/);
});

test('capability gap produces the honest read', () => {
  const v = recommend({ hourlyLoss: 20_000, outagesPerYear: 1, rtoTarget: 1, rpoTarget: 0.01, budget: 500_000, capability: 0 });
  assert.ok(v.reasons.some((r) => /tighter than the team can currently run/.test(r)));
});

/* ---- IOC validator ---- */
test('classify: formats and validation', () => {
  assert.equal(classify('185.220.101.42').type, 'ipv4');
  assert.equal(classify('999.1.1.1').type, 'ipv4');
  assert.equal(classify('999.1.1.1').valid, false, 'octets over 255 are invalid');
  assert.equal(classify('10.0.0.0/8').type, 'cidr');
  assert.equal(classify('example.com').type, 'domain');
  assert.equal(classify('https://example.com/x').type, 'url');
  assert.equal(classify('a@b.co').type, 'email');
  assert.equal(classify('CVE-2025-21298').type, 'cve');
  assert.equal(classify('T1486').type, 'mitre');
  assert.equal(classify('C:\\Windows\\Temp\\x.exe').type, 'filepath');
  assert.equal(classify('HKLM\\SOFTWARE\\Run').type, 'registry');
  assert.equal(classify('a'.repeat(64)).type, 'sha256');
  assert.equal(classify('6a3d2f8b1c9e4d70f2a5b8c1d3e6f9a0').type, 'md5');
  assert.equal(classify('not an ioc!!').valid, false);
});

test('iocSummary counts, dedupes and flags invalid lines', () => {
  const s = iocSummary('1.2.3.4\n1.2.3.4\n1.2.3.999\n# comment\n');
  assert.equal(s.total, 3);
  assert.equal(s.valid, 2);
  assert.equal(s.unique, 2);
  assert.deepEqual(s.invalid, ['1.2.3.999']);
  assert.equal(s.counts.ipv4, 2);
});

test('watchlistCsv emits a header and one row per indicator', () => {
  const csv = watchlistCsv('1.2.3.4\nbad line!!');
  const lines = csv.split('\n');
  assert.equal(lines[0], 'type,status,value');
  assert.equal(lines.length, 3);
  assert.match(lines[1], /^ipv4,valid,/);
  assert.match(lines[2], /INVALID/);
});

/* ---- Chain of custody ---- */
test('validateHash recognises digest formats', () => {
  assert.deepEqual(validateHash('a'.repeat(64)), { valid: true, algo: 'SHA-256' });
  assert.deepEqual(validateHash('a'.repeat(40)), { valid: true, algo: 'SHA-1' });
  assert.deepEqual(validateHash('a'.repeat(32)), { valid: true, algo: 'MD5' });
  assert.equal(validateHash('zz').valid, false);
  assert.equal(validateHash(undefined).valid, false);
});

test('clean seed log passes the audit', () => {
  const a = custodyAudit(CUSTODY_SEED);
  assert.equal(a.ok, true, `seed should be clean: ${a.gaps.join('; ')}`);
  assert.ok(Object.keys(a.anchors).length >= 1);
});

test('audit flags: missing hash on transfer, backwards time, missing receiver', () => {
  const a = custodyAudit([
    { id: 'E-001', ts: '2026-01-14T09:12:00Z', item: 'SSD', action: 'transferred', from: 'A', to: '' },
    { id: 'E-002', ts: '2026-01-13T09:12:00Z', item: 'SSD', action: 'transferred', from: 'B', to: 'C', hash: 'a'.repeat(64) },
    { id: 'E-003', ts: '2026-01-15T09:12:00Z', item: 'SSD', action: 'stored', from: 'C', to: 'vault', hash: 'a'.repeat(64) },
  ]);
  const joined = a.gaps.join(' ');
  assert.match(joined, /no hash recorded/);
  assert.match(joined, /goes backwards/);
  assert.match(joined, /receiving party not recorded/);
  assert.match(joined, /sealed container/);
  assert.equal(a.ok, false);
});

test('nextId increments with zero padding', () => {
  assert.equal(nextId([{ id: 'E-004', ts: '', item: '', action: 'stored', from: '', to: '' }]), 'E-005');
  assert.equal(nextId([]), 'E-001');
  assert.equal(nextId([{ id: 'junk', ts: '', item: '', action: 'stored', from: '', to: '' }]), 'E-001');
});

test('custodyCsv escapes quotes and includes headers', () => {
  const csv = custodyCsv(CUSTODY_SEED);
  assert.match(csv, /^id,timestamp,item,action,from,to,hash,container,notes/);
  assert.match(csv, /E-001/);
});
