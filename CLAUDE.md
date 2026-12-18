# invoice-api

Node.js HTTP API (no framework, no dependencies, ES modules). Node 18 or later.

## Commands
- `npm test`: runs `node --test` (all `test/*.test.js`). Run after every change to `src/`.
- `npm run lint`: `node --check` on each source file. Add new files in `src/` to this script.
- `npm start`: serves on port 3000 (`PORT` overrides). Check with `GET /health`.
- There is no build step.

## Layout
- `src/due.js`: date logic, pure functions only. Dates are `YYYY-MM-DD` strings, computed in UTC.
- `src/server.js`: routing and JSON responses. Errors from `src/` become HTTP 400 with `{ "error": message }`.
- `test/`: `node:test` with `node:assert/strict`, one file per module in `src/`.

## Rules
- Do not add dependencies without asking.
- Never read or print `.env` files; the database URL comes from the `DATABASE_URL` variable.
- Do not push; a person pushes after review. The `reviewer` subagent reviews staged changes.
