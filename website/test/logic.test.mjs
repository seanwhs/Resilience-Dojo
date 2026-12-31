import test from 'node:test';
import assert from 'node:assert';
import { tier, TARGETS, bufferCheck, costRows, readinessScore, readinessVerdict, READINESS_ITEMS, severity, BACKUP_CHECKS, backupAudit } from '../src/tools/logic.ts';
import { scoreDrill, drillRating } from '../src/data/tabletop.ts';

/* ---- Mini BIA tiers ---- */
test('tiers follow impact', () => {
  assert.equal(tier(200000, 0, 1, 1), 0);
  assert.equal(tier(0, 0, 1, 1), 4);
  assert.equal(tier(5000, 0, 1, 3), 1);
  assert.equal(tier(0, 3, 1, 1), 0); // severe fine risk forces tier 0
});

test('tier targets descend with tier', () => {
  for (let t = 0; t < 4; t++) assert.ok(TARGETS[t][0] !== TARGETS[t + 1][0]);
});

/* ---- Timeline buffer ---- */
test('bufferCheck enforces RTO+WRT <= MTPD', () => {
  const okCase = bufferCheck({ rpo: 4, rto: 12, wrt: 6, mtpd: 24 });
  assert.equal(okCase.ok, true);
  assert.equal(okCase.buffer, 6);
  const badCase = bufferCheck({ rpo: 4, rto: 20, wrt: 10, mtpd: 24 });
  assert.equal(badCase.ok, false);
  assert.equal(badCase.buffer, -6);
});

/* ---- Cost ladder ---- */
test('costRows: running cost rises, expected loss falls', () => {
  const rows = costRows(10000, 2);
  assert.equal(rows.length, 4);
  for (let i = 1; i < rows.length; i++) {
    assert.ok(rows[i].run > rows[i - 1].run);
    assert.ok(rows[i].loss < rows[i - 1].loss);
  }
  const total = rows.reduce((a, r) => a + r.total, 0);
  assert.ok(total > 0);
});

/* ---- Readiness ---- */
test('readiness scoring is bounded and monotonic', () => {
  assert.equal(READINESS_ITEMS.length, 12);
  assert.equal(readinessScore(Array(12).fill(0)), 0);
  assert.equal(readinessScore(Array(12).fill(2)), 100);
  const mid = Array(12).fill(1);
  assert.equal(readinessScore(mid), 50);
  assert.equal(readinessVerdict(85).label, 'Practised');
  assert.equal(readinessVerdict(50).label, 'Developing');
  assert.equal(readinessVerdict(10).label, 'Exposed');
});

/* ---- Severity triage ---- */
test('severity: catastrophic inputs give SEV1 with first-hour actions', () => {
  const v = severity({ data: 2, systems: 2, spread: 2, ransom: 2, persistence: 1, regulated: 1 });
  assert.equal(v.sev, 1);
  assert.ok(v.actions.length >= 4);
  assert.ok(v.actions.some((a) => /isolate/i.test(a)));
});

test('severity: contained dev issue stays SEV4', () => {
  const v = severity({ data: 0, systems: 0, spread: 0, ransom: 0, persistence: 0, regulated: 0 });
  assert.equal(v.sev, 4);
});

test('severity: regulated-data breach without ransomware lands SEV2', () => {
  const v = severity({ data: 2, systems: 2, spread: 1, ransom: 0, persistence: 0, regulated: 0 });
  assert.equal(v.sev, 2);
});

/* ---- 3-2-1-1-0 backup audit ---- */
test('backupAudit: full yes = 100% with no gaps', () => {
  const answers = Object.fromEntries(BACKUP_CHECKS.map((c) => [c.id, 2]));
  const v = backupAudit(answers);
  assert.equal(v.percent, 100);
  assert.equal(v.gaps.length, 0);
});

test('backupAudit: all no flags immutability and credential isolation', () => {
  const answers = Object.fromEntries(BACKUP_CHECKS.map((c) => [c.id, 0]));
  const v = backupAudit(answers);
  assert.equal(v.percent, 0);
  const joined = v.gaps.join(' ');
  assert.ok(/immutability/i.test(joined));
  assert.ok(/credential/i.test(joined));
});

/* ---- Tabletop scoring ---- */
test('drill scoring: flawless run keeps everything at 100', () => {
  const s = scoreDrill([true, true, true]);
  assert.equal(s.poor, 0);
  assert.equal(s.trust, 100);
  assert.equal(s.hours, 3);
});

test('drill scoring: poor calls cost more than they add', () => {
  const s = scoreDrill([false, false, false, false]);
  assert.equal(s.poor, 4);
  assert.equal(s.trust, 0);
  assert.equal(s.hours, 16);
  assert.ok(/rehearse/i.test(drillRating(s)));
});
