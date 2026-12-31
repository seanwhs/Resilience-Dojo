import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge, Button, Card, SectionTitle } from '../components/ui';

/**
 * Embedded DFIR Lab — the static bundle from the tutorial series lives under
 * /app and runs in a sandboxed iframe. All state is in-memory in the frame;
 * nothing is uploaded anywhere.
 */
export default function Lab() {
  const [session, setSession] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const labUrl = `${import.meta.env.BASE_URL}app/index.html`;
  const resetSandbox = () => setSession((s) => s + 1);
  const toggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void el.requestFullscreen();
  };

  return (
    <div className="space-y-5">
      <SectionTitle sub="Hash, carve, parse, correlate and scan evidence entirely in your browser. The build-along tutorials under the DFIR school construct exactly this app.">
        DFIR Lab — embedded live application
      </SectionTitle>

      <Card className="!p-4">
        <div className="flex flex-wrap items-center gap-2 no-print">
          <Button onClick={resetSandbox}>Reset / sandbox state</Button>
          <Button onClick={toggleFullscreen}>Full-screen toggle</Button>
          <Link to="/learn/dfir/tutorials/part-07-ui-assembly"><Button>Open tutorial step</Button></Link>
          <a href={labUrl} target="_blank" rel="noreferrer"><Button>Open standalone ↗</Button></a>
          <Badge tone="dfir">Client-side sandbox mode</Badge>
        </div>

        <div ref={containerRef} className="mt-4 overflow-hidden rounded-xl border border-[color:var(--rd-line)]">
          <div className="flex items-center gap-2 border-b border-[color:var(--rd-line)] bg-[color:var(--rd-panel-2)] px-3 py-2 text-xs rd-muted">
            <span className="rounded bg-[color:var(--rd-panel)] px-2 py-0.5">Running in client-side sandbox mode</span>
            <span>Evidence files stay in your browser. Session #{session + 1}.</span>
          </div>
          <iframe
            key={session}
            src={labUrl}
            title="DFIR Lab embedded application"
            className="h-[720px] w-full bg-white dark:bg-[#0b1220]"
            sandbox="allow-scripts allow-same-origin allow-downloads allow-modals allow-pointer-lock"
            allow="fullscreen"
          />
        </div>

        <p className="rd-muted mt-3 text-xs">
          The iframe sandbox keeps the lab from navigating the portal or opening popups; the app keeps all state in memory, so its
          sandbox state resets with the Reset button. Lab 1 in the workbook walks through every control you see here.
        </p>
      </Card>
    </div>
  );
}
