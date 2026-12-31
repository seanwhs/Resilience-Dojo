/**
 * Pure logic for the Dependency & concentration mapper (/tools/dependencies).
 * Map services -> dependencies -> suppliers, then find the failure surfaces:
 * single points of failure, supplier concentration, unknown references,
 * dependency cycles and chain depth.
 */

export interface Service {
  id: string;
  name: string;
  /** Business tier: 1 = critical (impact tolerance applies), 2 = important, 3 = ordinary. */
  tier: 1 | 2 | 3;
  /** ids of services this one depends on */
  dependencies: string[];
  supplier?: string;
  /** Deployment footprint — same string means same failure domain. */
  region?: string;
}

export interface DepAnalysis {
  /** Dependencies that only one Tier-1 service stands on but are themselves critical. */
  spofs: { id: string; name: string; dependedOnBy: string[] }[];
  /** Suppliers/platforms shared by 2+ Tier-1 services, with the count. */
  concentration: { supplier: string; services: string[] }[];
  /** Dependency chains that loop — these never recover in dependency order. */
  cycles: string[][];
  /** Referenced ids that do not exist in the map. */
  missing: string[];
  /** Longest transitive dependency chain (count of edges). */
  maxDepth: number;
  /** Tier-1 services standing on a single dependency with no alternate. */
  fragileTier1: string[];
}

/** Kahn-style cycle detection over the full graph. */
function findCycles(services: Service[]): string[][] {
  const byId = new Map(services.map((s) => [s.id, s]));
  const state = new Map<string, 0 | 1 | 2>(); // unvisited | in-stack | done
  const stack: string[] = [];
  const cycles: string[][] = [];
  const visit = (id: string): void => {
    state.set(id, 1);
    stack.push(id);
    for (const dep of byId.get(id)?.dependencies ?? []) {
      if (!byId.has(dep)) continue;
      const st = state.get(dep) ?? 0;
      if (st === 1) {
        const at = stack.indexOf(dep);
        cycles.push([...stack.slice(at), dep]);
      } else if (st === 0) {
        visit(dep);
      }
    }
    stack.pop();
    state.set(id, 2);
  };
  for (const s of services) if ((state.get(s.id) ?? 0) === 0) visit(s.id);
  return cycles;
}

/** Transitive chain depth from a node (0 if it stands on nothing). */
export function depthOf(id: string, services: Service[], seen: Set<string> = new Set()): number {
  if (seen.has(id)) return 0; // cycle guard
  seen.add(id);
  const svc = services.find((s) => s.id === id);
  if (!svc || svc.dependencies.length === 0) return 0;
  return 1 + Math.max(...svc.dependencies.map((d) => depthOf(d, services, new Set(seen))));
}

export function depAnalysis(services: Service[]): DepAnalysis {
  const byId = new Map(services.map((s) => [s.id, s]));
  const dependedOnBy = new Map<string, string[]>();
  for (const s of services) {
    for (const d of s.dependencies) {
      dependedOnBy.set(d, [...(dependedOnBy.get(d) ?? []), s.id]);
    }
  }

  const missing = [...dependedOnBy.keys()].filter((d) => !byId.has(d));

  const spofs = [...dependedOnBy.entries()]
    .filter(([id, by]) => byId.has(id) && by.length >= 2)
    .map(([id, by]) => ({ id, name: byId.get(id)!.name, dependedOnBy: [...by] }))
    .sort((a, b) => b.dependedOnBy.length - a.dependedOnBy.length);

  const supplierMap = new Map<string, string[]>();
  const regionMap = new Map<string, string[]>();
  for (const s of services) {
    if (s.tier === 1 && s.supplier) supplierMap.set(s.supplier, [...(supplierMap.get(s.supplier) ?? []), s.name]);
    if (s.tier === 1 && s.region) regionMap.set(s.region, [...(regionMap.get(s.region) ?? []), s.name]);
  }
  const concentration = [...supplierMap, ...regionMap]
    .filter(([, list]) => list.length >= 2)
    .map(([supplier, services2]) => ({ supplier, services: [...new Set(services2)] }));

  // Tier-1 services with exactly one dependency on a shared critical node.
  const fragileTier1 = services
    .filter((s) => s.tier === 1 && s.dependencies.length === 1 && (dependedOnBy.get(s.dependencies[0])?.length ?? 0) >= 2)
    .map((s) => s.name);

  const maxDepth = Math.max(0, ...services.map((s) => depthOf(s.id, services)));

  return { spofs, concentration, cycles: findCycles(services), missing, maxDepth, fragileTier1 };
}

/** Demo estate used to seed the tool. */
export const DEP_SEED: Service[] = [
  { id: 'shop', name: 'Customer checkout', tier: 1, dependencies: ['identity', 'payments', 'catalogue'], supplier: 'in-house', region: 'eu-west' },
  { id: 'payments', name: 'Payment gateway', tier: 1, dependencies: ['identity'], supplier: 'PayCo', region: 'eu-west' },
  { id: 'identity', name: 'Identity & SSO', tier: 1, dependencies: ['iam-cloud'], supplier: 'AuthWorks', region: 'global' },
  { id: 'catalogue', name: 'Product catalogue', tier: 2, dependencies: ['stock'], supplier: 'in-house', region: 'eu-west' },
  { id: 'stock', name: 'Inventory system', tier: 2, dependencies: [], supplier: 'StockSoft', region: 'eu-west' },
  { id: 'crm', name: 'CRM', tier: 1, dependencies: ['iam-cloud', 'mail'], supplier: 'CloudSuite', region: 'global' },
  { id: 'mail', name: 'Email gateway', tier: 2, dependencies: [], supplier: 'MailRelay', region: 'global' },
  { id: 'iam-cloud', name: 'Managed IAM platform', tier: 1, dependencies: [], supplier: 'AuthWorks', region: 'global' },
];
