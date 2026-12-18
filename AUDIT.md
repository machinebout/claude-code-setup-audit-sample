# Claude Code setup audit: invoice-api

Scope: every Claude Code file in the repository (`CLAUDE.md`, `.mcp.json`, `.claude/settings.json`,
`.claude/agents/`), checked against the Claude Code documentation and with
[claude-setup-lint](https://github.com/machinebout/claude-setup-lint) 0.4.1.

Result before: 2 errors, 2 checks from the linter, plus 4 findings it cannot see. Result after: 0 errors, 0 checks;
`npm test` 3 passed; guard hook tests 155 passed.

## Errors: things that did not work at all

| # | File | Finding | Why it matters | Change |
| - | - | - | - | - |
| 1 | `.mcp.json` | `docs` has a `url` but no `type` | Claude Code reads an entry with no type as a local (stdio) server, so the docs server never loaded | added `"type": "http"` |
| 2 | `.claude/agents/reviewer.md` | `name: team:reviewer` contains a colon | colons are reserved for plugin agents; Claude Code skipped the whole file, so the reviewer subagent never existed | `name: reviewer` |

## Risks: things that worked, but not safely

| # | File | Finding | Why it matters | Change |
| - | - | - | - | - |
| 3 | `.mcp.json` | database password typed into `env.DATABASE_URL` | the file is shared through git, so the password is in the history of everyone who cloned it | `"${DATABASE_URL}"`, read from the environment |
| 4 | `.claude/settings.json` | `allow: Bash(*)` | any command runs without a question, including `git push`, `npm publish` and deletes | allow only `npm test`, `npm run lint` and read-only git; ask before push, install and publish |
| 5 | `.claude/settings.json` | `deny: Bash(rm -rf *)` was the only guard | a Bash rule matches the command text as written: `/bin/rm -rf .`, `rm -fr .` and `bash -c "rm -rf ."` were not stopped | removed; a PreToolUse guard hook now reads the full command and denies all three (below). A delete of one subfolder such as `rm -rf src` is still allowed by the hook (git can restore committed files) |
| 6 | (none) | nothing stopped reading `.env` files | an agent that reads `.env` puts its secrets into the conversation | `deny: Read(./.env)`, `Read(./.env.*)` |

## Quiet mistakes: ignored without an error

| # | File | Finding | Change |
| - | - | - | - |
| 7 | `.claude/agents/reviewer.md` | `Tools:` written with a capital T | Claude Code ignores a field it does not recognise, so the reviewer would have had every tool | `tools: Read, Grep, Glob` |
| 8 | `.claude/agents/reviewer.md` | description does not say when to use it | Claude Code picks a subagent by its description | description now names when to use it |

## CLAUDE.md

| # | Finding | Change |
| - | - | - |
| 9 | "Always run `npm run build`": the project has no build script, so every session started with a failing command | rewritten from the repository: the three real commands, the layout, the date rules, and what not to do |
| 10 | "Write clean code and follow best practices" gives the agent nothing it can act on | replaced with concrete rules (no new dependencies, no `.env`, no push) |

## Added

- `.claude/hooks/guard-shell.mjs` (MIT, from
  [pretooluse-shell-guard](https://github.com/machinebout/pretooluse-shell-guard)), wired as a PreToolUse hook for
  Bash and PowerShell. It denies recursive deletes of the project, root or home folder, force pushes, skipped git
  hooks, a download piped into a shell and more, and asks first before `git reset --hard` and similar. It reads
  through `/bin/`, `sudo`, `env`, `bash -c`, `sh -c` and git's `-C`. Tests: `node .claude/hooks/test/run-tests.mjs`
  (155 passed).
- Rules can be tuned in `.claude/hooks/guardrails.config.json` (each rule `deny`, `ask` or `off`; protected
  branches are a list).

## Left for your decision

- The `db` server still starts with `npx -y` and no version: pin `@example/postgres-mcp@<version>` so a new release
  cannot change what runs.
- `npm run lint` lists the source files by hand; a new file in `src/` is not checked until it is added there.

## How this was checked

- claude-setup-lint 0.4.1 run on `main` (2 errors, 2 checks) and on this branch (0 errors, 0 checks).
- `npm test` and the hook tests run on this branch. Each command named in row 5 and in "Added" was fed to the
  hook as Claude Code sends it, and the decision checked.
- Not run here: a live Claude Code session in this repository (the MCP servers in this sample do not exist).
