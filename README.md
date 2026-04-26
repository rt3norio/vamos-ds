# vamos-ds

A small, accessible React design system. Built with Vite, TypeScript, CSS Modules, and Storybook.

## Components

- **Pill** — variants (`neutral` / `primary` / `success` / `warning` / `danger` / `outline`), sizes (`sm` / `md` / `lg`), optional dismiss button.
- **Input** — label, helper text, error state, sizes, leading/trailing adornments, full forwarded ref.

## Getting started

```bash
npm install
npm run dev          # local showcase page at http://localhost:5173
npm run storybook    # interactive component catalog at http://localhost:6006
npm run build        # build the library / showcase
```

## Project layout

```
src/
  components/
    Pill/    Pill.tsx + Pill.module.css + Pill.stories.tsx
    Input/   Input.tsx + Input.module.css + Input.stories.tsx
  styles/
    tokens.css       design tokens (colors, spacing, radii, typography)
  Showcase.tsx       static gallery rendered by `npm run dev`
  index.ts           public package exports
```

## Design tokens

All visual decisions are exposed as CSS variables in `src/styles/tokens.css` and prefixed with `--vds-`. Override them at any scope to theme the system; the file already ships with a `prefers-color-scheme: dark` block.

## Accessibility

- Inputs wire `label`, `aria-invalid`, and `aria-describedby` automatically.
- Dismiss buttons on Pills expose an `aria-label` and visible focus ring.
- Focus styles use a 3px ring tied to the `--vds-shadow-focus` token.
