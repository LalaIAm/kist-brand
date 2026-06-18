# AGENTS.md

## Scope

This project lives in `kist-brand-book/` and uses `npm` (`package-lock.json` is checked in).

## Working Notes

- Main app: React 19 + Vite.
- Component work is also wired into Storybook via `.storybook/`.
- ESLint is configured for app code and Storybook; `dist/` is ignored.

## Commands

- Install dependencies: `npm install`
- Start the Vite dev server: `npm run dev`
- Build the app: `npm run build`
- Preview the production build: `npm run preview`
- Run lint checks: `npm run lint`
- Start Storybook on port 6006: `npm run storybook`
- Build the static Storybook site: `npm run build-storybook`
- Run the Storybook browser tests in headless Chromium: `npx vitest run --project storybook`

## TODO

- Add a dedicated `npm test` script if the repo wants a shorter wrapper for the current Storybook Vitest command.
