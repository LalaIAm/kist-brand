# AGENTS

## Workspace layout

- The active app lives in `kist-brand-book/`.
- Run Node and frontend commands from `kist-brand-book/`, not the workspace root.
- Use `npm` in `kist-brand-book/`; `package-lock.json` is checked in.

## Common commands

- `cd kist-brand-book`
- `npm install` installs dependencies.
- `npm run dev` starts the Vite dev server.
- `npm run build` builds the production bundle with Vite.
- `npm run preview` serves the built app locally.
- `npm run storybook` starts Storybook on port `6006`.
- `npm run build-storybook` builds the static Storybook site into `storybook-static/`.
- `npm run lint` runs ESLint across the project.
- `npx vitest run --project storybook` runs the Storybook browser tests in headless Chromium.

## Repo workflows

- Stories are discovered from `src/**/*.stories.@(js|jsx|mjs|ts|tsx)` and `src/**/*.mdx` via `.storybook/main.js`.
- Storybook loads `@chromatic-com/storybook`, `@storybook/addon-vitest`, `@storybook/addon-a11y`, `@storybook/addon-docs`, and `@storybook/addon-mcp` from `.storybook/main.js`.
- Storybook currently imports `../src/assets/style.css` from both `.storybook/main.js` and `.storybook/preview.jsx`; the `main.js` import breaks Node-side Storybook config evaluation.
- Storybook a11y checks are configured in `.storybook/preview.jsx` with `test: "todo"`, so they are visible in test UI but not enforced as CI failures.
- `.storybook/preview-head.html` preloads `fonts/Quentin.otf` and pulls Google Fonts for Storybook previews.
- `vite.config.js` includes Vitest + Storybook addon wiring for browser tests with Playwright; use `npx vitest run --project storybook` until a dedicated `npm` test script is added.
- `eslint.config.js` uses flat config, applies `eslint-plugin-storybook` rules, and ignores `dist/`.

## Current notes

- `npm run build` passes.
- `npm run build-storybook` currently fails because Storybook cannot evaluate `.storybook/main.js` after the CSS import there (`ERR_UNKNOWN_FILE_EXTENSION` for `src/assets/style.css`).
- `npx vitest run --project storybook` currently fails for the same Storybook config evaluation error.
- `npm run lint` currently fails on unused `React` imports in `src/stories/Button.jsx` and `src/stories/Header.jsx`, and if `storybook-static/` exists it also lints generated Storybook assets because only `dist/` is ignored.
- TODO: add a dedicated test command once the preferred Vitest invocation is settled for this repo.
