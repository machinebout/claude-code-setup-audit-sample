# invoice-api (sample)

A small made up Node.js API, used to show what the
[Claude Code Setup Audit](https://machinebout.gumroad.com/l/claude-code-setup-audit) delivers.

The `main` branch has the kind of Claude Code setup many repositories have: it looks fine, and several parts of it
fail quietly. The open pull request **"Claude Code setup audit"** is the audit: the corrected files and `AUDIT.md`
with every finding. Nothing in this repository is real: no server, database or company.

```
npm test        # node --test
npm run lint    # node --check on every source file
npm start       # http://localhost:3000/health
```
