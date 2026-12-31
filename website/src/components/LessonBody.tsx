import { useEffect, useRef, useState } from 'react';
import { marked } from 'marked';

/**
 * Markdown lesson body with mermaid diagram support and the rigour toggle.
 * `.deep` sections (write `<div class="deep">…</div>` in markdown) render
 * only when rigour is on — the applied/analytical vs deep-dive split.
 */
export function LessonBody({ html, rigour }: { html: string; rigour: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    let live = true;
    setRendered(false);
    const el = ref.current;
    if (!el) return;
    el.innerHTML = html;
    const blocks = el.querySelectorAll('code.language-mermaid');
    if (blocks.length > 0) {
      import('mermaid')
        .then(async ({ default: m }) => {
          if (!live) return;
          m.initialize({ startOnLoad: false, theme: 'neutral', securityLevel: 'strict' });
          blocks.forEach((c) => {
            c.parentElement!.className = 'mermaid';
            c.parentElement!.textContent = c.textContent;
          });
          await m.run({ nodes: el.querySelectorAll<HTMLElement>('.mermaid') });
          setRendered(true);
        })
        .catch(() => setRendered(true));
    } else {
      setRendered(true);
    }
    return () => {
      live = false;
    };
  }, [html]);

  return (
    <div className={`md ${rigour ? 'rigor' : ''} ${rendered ? '' : 'opacity-80'}`} ref={ref} />
  );
}

/** Fetch + parse a lesson markdown file to HTML (exported for tests/reuse). */
export async function renderLessonMarkdown(md: string): Promise<string> {
  return await marked.parse(md, { gfm: true, breaks: false });
}
