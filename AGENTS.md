# empowr-efn — Claude Code Rules

Routing only. Find the task, then read its "Read first" files in order.

| Task | Workspace | Read first |
|---|---|---|
| **Before any work here** | `.` | `NON-NEGOTIABLES.md` |
| Before changing anything or opening a PR (any contributor, including partner agents) | `.` | `NON-NEGOTIABLES.md` § Proposing changes |
| Write a DEVLOG or memory entry (this repo is public) | `../../workspace-docs/empowr-efn/` | its `DEVLOG.md` / `memory.md` |
| **Design: look, colours, components** | `design-system/` | `design-system/MASTER.md` (then the Empowr brand kit it names) |
| Landing page or any page build | `planning/specs/` | relevant spec in `planning/specs/` |
| Deployment or DNS | `ops/` | `ops/CONTEXT.md` |
| Architectural decisions | `planning/decisions/` | relevant decision record |
| Deploy, domain, cross-repo flows, file placement | `.` | `CONTEXT.md` |
| Review or record an architectural decision | `planning/decisions/` | the decision record |
| Integration documentation | `docs/` | — |
| Deploy or run a script | `ops/` | `ops/CONTEXT.md` |
