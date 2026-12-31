# Third-Party Notices

DFIR Academy depends exclusively on Free and Open-Source Software. This file
catalogues every direct dependency of the two `npm` workspaces, plus notable
transitive dependencies, with version, license (SPDX), and upstream URL.
SPDX identifiers below were verified against the npm registry metadata.

Generate the authoritative list at any time with:

```bash
cd app      && npm ls --all
cd website  && npm ls --all
```

## app/ — DFIR Lab (devDependencies; the app ships zero runtime dependencies)

| Package | Role | Version spec | License (SPDX) | Upstream |
| --- | --- | --- | --- | --- |
| typescript | Type checker / compiler | ^5.9.3 | Apache-2.0 | https://github.com/microsoft/TypeScript |
| vite | Build tool | ^7.3.0 | MIT | https://github.com/vitejs/vite |
| vitest | Test runner | ^3.2.4 | MIT | https://github.com/vitest-dev/vitest |
| @types/node | Node type definitions | ^26.6.12 | MIT | https://github.com/DefinitelyTyped/DefinitelyTyped |

Notable transitive dependencies: `esbuild` (MIT), `rollup` (MIT), `postcss` (MIT),
`tinypool` (MIT), `vite-node` (MIT), `chai` (MIT), `@vitest/*` (MIT),
`picocolors` (MIT), `fdir`/`picomatch` (MIT).

## website/ — DFIR Academy portal (dependencies)

| Package | Role | Version spec | License (SPDX) | Upstream |
| --- | --- | --- | --- | --- |
| react | UI runtime | ^19.2.0 | MIT | https://github.com/facebook/react |
| react-dom | DOM renderer | ^19.2.0 | MIT | https://github.com/facebook/react |
| react-router-dom | Client routing (v7) | ^7.9.4 | MIT | https://github.com/remix-run/react-router |
| three | WebGL engine | ^0.180.0 | MIT | https://github.com/mrdoob/three.js |
| @react-three/fiber | React renderer for three.js | ^9.3.0 | MIT | https://github.com/pmndrs/react-three-fiber |
| @react-three/drei | three.js helpers (OrbitControls, Html, Stars, Float) | ^10.7.6 | MIT | https://github.com/pmndrs/drei |
| highlight.js | Syntax highlighting in the reader | ^11.11.1 | BSD-3-Clause | https://github.com/highlightjs/highlight.js |
| marked | Markdown rendering (GFM) | ^15.0.12 | MIT | https://github.com/markedjs/marked |

Notable transitive dependencies: `@remix-run/router` (MIT), `react-reconciler`,
`suspend-react`, `its-fine`, `zustand` (all MIT), `three-stdlib` (MIT),
`troika-three-text` (MIT), `webgl-screenshot-debugger`-free drei helpers (MIT),
`@types/three` (MIT, dev).

## website/ — devDependencies

| Package | Role | Version spec | License (SPDX) | Upstream |
| --- | --- | --- | --- | --- |
| @vitejs/plugin-react | Vite React plugin (HMR) | ^5.0.0 | MIT | https://github.com/vitejs/vite-plugin-react |
| @tailwindcss/vite | Tailwind v4 Vite plugin | ^4.1.13 | MIT | https://github.com/tailwindlabs/tailwindcss |
| tailwindcss | Utility CSS engine (v4) | ^4.1.13 | MIT | https://github.com/tailwindlabs/tailwindcss |
| typescript | Type checker | ^5.9.3 | Apache-2.0 | https://github.com/microsoft/TypeScript |
| vite | Build tool | ^7.3.0 | MIT | https://github.com/vitejs/vite |
| vitest | Test runner | ^3.2.4 | MIT | https://github.com/vitest-dev/vitest |
| jsdom | DOM test environment | ^26.1.0 | MIT | https://github.com/jsdom/jsdom |
| @testing-library/react | Component testing | ^16.3.0 | MIT | https://github.com/testing-library/react-testing-library |
| @testing-library/jest-dom | DOM matchers | ^6.9.0 | MIT | https://github.com/testing-library/jest-dom |
| @testing-library/user-event | Interaction simulation | ^14.6.1 | MIT | https://github.com/testing-library/user-event |
| fake-indexeddb | IndexedDB test double | ^6.2.2 | Apache-2.0 | https://github.com/dumbmatter/fakeIndexedDB |
| @playwright/test | E2E smoke tests | ^1.55.0 | Apache-2.0 | https://github.com/microsoft/playwright |
| @types/react | React types | ^19.2.2 | MIT | https://github.com/DefinitelyTyped/DefinitelyTyped |
| @types/react-dom | React DOM types | ^19.2.2 | MIT | https://github.com/DefinitelyTyped/DefinitelyTyped |
| @types/node | Node types | ^26.6.12 | MIT | https://github.com/DefinitelyTyped/DefinitelyTyped |

Notable transitive dependencies: `@babel/*` (MIT), `aria-query` (Apache-2.0),
`dom-accessibility-api` (MIT), `@tailwindcss/oxide` (MIT), `playwright-core`
(Apache-2.0).

## Documentation & build toolchain (outside npm)

| Tool | License | Source |
| --- | --- | --- |
| pandoc | GPL-2.0-or-later | https://github.com/jgm/pandoc |
| LibreOffice (docx/pdf conversion) | MPL-2.0 | https://www.libreoffice.org/ |
| python-docx | MIT | https://github.com/python-openxml/python-docx |
| python-pptx | MIT | https://github.com/scanny/python-pptx |
| Node.js 22 LTS | MIT | https://nodejs.org/ |

## Content attributions

Media, diagrams, cartoon figures, and sample datasets are catalogued in
[website/public/content/attributions.json](website/public/content/attributions.json).
No copyrighted commercial book content is included in this repository;
commercial DFIR titles were used as topical inspiration only.

## Licenses of this project

- **Code, tooling, workflows:** MIT — see [LICENSE](LICENSE).
- **Books, workbook, tutorials, training guides, slides, media:** CC BY-SA 4.0 —
  https://creativecommons.org/licenses/by-sa/4.0/
