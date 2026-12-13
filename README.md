# ROCKEY CHESS

ROCKEY CHESS is a React and Vite chess application with a structured chess rules layer, move validation/execution modules, an AI engine integration, and study/game screens.

## Application structure

- `src/chess/`: chess-game state, move validation/execution, piece behavior, and rules tests.
- `src/ai/`: Stockfish integration and move-quality helpers.
- `src/components/board/`: board, square, drag interaction and drag-rule tests.
- `src/pages/`: chess play, PvP screen, statistics, customization, opening study, login and shop pages.
- `src/hooks/`: game hooks, engine controller, difficulty, and audio helpers.
- `src/supabase.js`: Supabase client integration.

The active feature set and actual production behavior should be verified from the page source and connected service configuration. Automated tests do not prove real two-account online games, production authentication, or device compatibility.

## Local development

Use Node.js 22 and the checked-in lockfile.

```bash
npm ci
npm run dev
```

## Quality checks

```bash
npm run lint
npm run test -- --run
npm run build
```

The `.github/workflows/chess-ci.yml` workflow runs on pull requests to `main` and pushes to `main`. It installs locked dependencies, runs the Vitest chess-rules/lesson suite, and builds the production bundle.

The GitHub Pages deployment workflow now repeats the test suite before uploading the `dist/` artifact. A production deployment is not attempted if the tests fail.

## Deployment and release limitations

- Production hosting is GitHub Pages.
- The deploy workflow publishes the built Vite `dist/` directory on pushes to `main`.
- A successful CI/build is not proof of a live two-person online PvP session. Verify that separately with two authorized accounts and real network/browser sessions.
- Physical desktop/mobile input, audio behavior, and performance require real-device checks.
