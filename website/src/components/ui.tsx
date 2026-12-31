import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { BELTS, type Belt } from '../data/belts';

type Variant = 'solid' | 'ghost' | 'danger';

const VARIANTS: Record<Variant, string> = {
  solid: 'bg-indigo-600 text-white border-indigo-600 hover:bg-indigo-500',
  ghost: 'bg-transparent border-[color:var(--rd-line)] hover:border-indigo-400 hover:text-indigo-300',
  danger: 'bg-rose-700 text-white border-rose-700 hover:bg-rose-600',
};

export function Button({ className = '', variant = 'ghost', ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      {...p}
      className={`inline-block cursor-pointer rounded-lg border px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${className}`}
    />
  );
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rd-panel p-6 shadow-sm ${className}`}>{children}</div>;
}

export function Badge({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'accent' | 'warn' | 'ok' | 'bad' | 'resilience' | 'dfir' }) {
  const tones: Record<string, string> = {
    default: 'border-slate-400/60 text-slate-300 dark:text-slate-300',
    accent: 'border-indigo-400 text-indigo-300',
    warn: 'border-amber-400 text-amber-300',
    ok: 'border-emerald-400 text-emerald-300',
    bad: 'border-rose-400 text-rose-300',
    resilience: 'border-indigo-400 text-indigo-300',
    dfir: 'border-sky-400 text-sky-300',
  };
  return <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${tones[tone]}`}>{children}</span>;
}

export function SectionTitle({ children, sub }: { children: ReactNode; sub?: string }) {
  return (
    <div className="mb-6">
      <h1 className="text-3xl font-extrabold tracking-tight">{children}</h1>
      {sub && <p className="rd-muted mt-2 max-w-3xl">{sub}</p>}
    </div>
  );
}

export function Logo({ size = 'h-10 w-10' }: { size?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={size} role="img" aria-label="Resilience Dojo logo">
      <rect width="40" height="40" rx="10" fill="#4f46e5" />
      <path d="M7 14h26M10 10h20M13 14v18M27 14v18M13 21h14" stroke="#fff" strokeWidth="3" fill="none" />
    </svg>
  );
}

/** The torii-gate logo, coloured per school for track headers. */
export function SchoolMark({ track, className = 'h-8 w-8' }: { track: 'resilience' | 'dfir'; className?: string }) {
  const fill = track === 'resilience' ? '#4f46e5' : '#0284c7';
  return (
    <svg viewBox="0 0 40 40" className={className} role="img" aria-label={`${track} school mark`}>
      <rect width="40" height="40" rx="10" fill={fill} />
      <path d="M7 14h26M10 10h20M13 14v18M27 14v18M13 21h14" stroke="#fff" strokeWidth="3" fill="none" />
    </svg>
  );
}

export function BeltBadge({ xp, showName = true, size = 'text-sm' }: { xp: number; showName?: boolean; size?: string }) {
  const { belt } = beltForLocal(xp);
  return (
    <span className={`inline-flex items-center gap-2 ${size}`}>
      <span className="inline-block h-4 w-8 rounded-full border border-black/30 shadow-inner" style={{ background: belt.name === 'White' ? 'linear-gradient(90deg,#fff,#d4d4d8)' : belt.name === 'Black' ? 'linear-gradient(90deg,#1c1917,#44403c)' : belt.color }} aria-hidden="true" />
      {showName && <span className="font-semibold">{belt.name} belt</span>}
    </span>
  );
}

// Local import shim so this file works without circular imports.
function beltForLocal(xp: number): { belt: Belt } {
  let belt = BELTS[0];
  for (const b of BELTS) if (xp >= b.min) belt = b;
  return { belt };
}

export function Progress({ value, tone = 'indigo', label }: { value: number; tone?: 'indigo' | 'emerald' | 'amber' | 'sky'; label?: string }) {
  const tones: Record<string, string> = { indigo: 'bg-indigo-500', emerald: 'bg-emerald-500', amber: 'bg-amber-500', sky: 'bg-sky-500' };
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="h-3 w-full rounded-full bg-[color:var(--rd-panel-2)] border border-[color:var(--rd-line)]" role="progressbar" aria-valuenow={Math.round(clamped)} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <div className={`h-full rounded-full ${tones[tone]}`} style={{ width: `${clamped}%` }} />
    </div>
  );
}

export function Stat({ value, label }: { value: ReactNode; label: string }) {
  return (
    <div className="rd-panel p-4 text-center">
      <div className="text-2xl font-extrabold">{value}</div>
      <div className="rd-muted text-xs mt-1">{label}</div>
    </div>
  );
}
