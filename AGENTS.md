<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project standards

This project follows the `my-project-standards` skill (frontend profile, adapted to Next.js App Router + TypeScript).
Load that skill before adding or changing code. `npm run lint` and `npx prettier --check .` enforce most of it.

## Where things go

| Need | Location | Name |
|---|---|---|
| Route, layout, metadata file | `src/app/<segment>/` | Next reserved names; kebab-case segments |
| UI for one page / domain | `src/components/<Domain>/<Name>.tsx` | PascalCase folder and file; file name = default export |
| Section with private children | `src/components/<Domain>/<Section>/<Section>.tsx` | entry named after its folder, never `index.tsx` |
| Shared primitive | `src/components/Common/<Name>.tsx` | PascalCase |
| Hook | `src/hooks/use<Name>.ts` | one hook per file, default export |
| Pure helper / service wrapper | `src/utils/<topic>.ts` | camelCase file, named exports |
| Constants | `src/constants/<topic>.ts` | `UPPER_SNAKE_CASE` |
| Static content | `src/data/<name>.ts` | camelCase |

Modules private to a single section (`Design/Sword/choreography.ts`, `Design/GsapAnimation/snippets.ts`) stay beside it.

## Code style

- Components and functions are arrow functions assigned to a `const`; props destructured in the signature;
  `export default Name;` after the body. No `export default function`, no `import React`.
- One import block, no blank lines: packages, then `@/` aliases, then relative paths; alphabetical in each group;
  named specifiers sorted. Use `@/` across folders and relative paths inside one component domain.
  Stylesheet imports in `src/app` stay first — cascade order depends on it.
- Prettier: 120 columns, 2 spaces, double quotes, semicolons, `trailingComma: "es5"`, `bracketSameLine`,
  Tailwind class sorting. Never hand-format; run Prettier on the files you touch.
- A one-line JSDoc description above every component, hook and exported function. TypeScript carries the types,
  so no `@param`/`@returns` tags.
- Keep files within 120 effective lines; extract a child component or a hook before going over.
- `handle<Action>` for handlers, `on<Event>` for callback props, `is/has/show/should` for booleans, `<thing>Ref` for refs.
- React Compiler-safe hooks: derive during render instead of `setState` in effects, no ref reads in render,
  no `Math.random()`/`Date.now()` in render.
- Conditional classes through `cn()` from `@/utils/cn`. No `console.*` without a disable comment that says why.
- Never hardcode secrets; new env names go in `.env.example`.

## Before finishing

`npm run lint` (0 errors), `npx prettier --check <changed files>`, `npx tsc --noEmit`, and `npm run build` for route changes.
