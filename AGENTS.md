# AI Agent Instructions — ROCKEY CHESS

Read README.md, this file, package scripts, chess rules/tests, and relevant workflows before changing code. Follow the shared DORI Professional Development System proposed in https://github.com/Rockey-Jason/doldol-site/pull/75; stricter chess-specific rules take precedence.

## Product invariants
- Preserve legal chess rules, move validation/execution boundaries, save formats, user identities, Supabase contracts, and existing routes.
- Keep AI engine integration and chess rules deterministic and testable; do not weaken legality checks to make UI interactions appear to work.
- Do not expose secrets or perform production data/schema changes without explicit approval.
- Preserve accessibility and responsive board interaction for mouse, touch, and keyboard where supported.

## Workflow and checks
- Inspect the affected rules, components, hooks, tests, package scripts, and CI before editing.
- Work on a feature branch and make focused, reversible changes.
- Run `npm ci`, `npm run lint`, `npm run test -- --run`, and `npm run build` as applicable.
- Add regression tests for move rules, state transitions, and user-visible interactions.
- Report checks not run and distinguish automated mocks from real online/account/device validation.

## Quality bar
Review board geometry, piece rendering, drag/tap feedback, move hints, animation timing, responsive sizing, focus, contrast, and error states. No dead controls, fabricated online status, or unsupported completion claims.
