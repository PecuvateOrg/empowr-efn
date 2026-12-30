# empowr-efn — Non-Negotiables

Read before any work in this repo. Also follow `../../NON-NEGOTIABLES.md`.

## Rules

- **This repository is public** (`PecuvateOrg/empowr-efn`). Never create `DEVLOG.md` or `memory.md` here: both are gitignored, so a copy is silently never committed. Write session entries to `../../workspace-docs/empowr-efn/` in the private Empowr CIC hub.
- Never put live identifiers, unremediated security findings or commercial state in a tracked file. Before adding anything sensitive, read `../../CONTEXT.md` and `~/projects/_config/guides/public-repo-collaboration.md`.
- Brand must match `~/projects/Empowr CIC/company/identity/brand-guide.md` exactly — no new colours or fonts
- Use Tailwind CSS v4 + shadcn/ui, with brand tokens registered via `@theme` in `globals.css`. Before styling, read `~/projects/_config/guides/styling.md`.
- Primary CTA "Join the Network" links to `https://efn-dashboard.empowrcic.org/onboard`
- Never add back-end logic here; this is a UI-only hub. Put API routes in the dashboard.
- Do not add features beyond what is specced in `planning/specs/` before build review
- No form handling — all forms live in the dashboard

## Proposing changes (all contributors, including partner agents)

- Before changing anything, get the latest `main` and work on a new branch. Open a PR into `main`; never push straight to `main`.
- When a PR changes only code, its checks have passed and Jasmine has agreed the change, the partner agent merges it without waiting for the owner. Merging puts it live. Never merge drafts or unfinished work.
- Never ask for credentials.
- This repository has no database route. When a change needs the database, do not add SQL; tell Jasmine it needs the owner.

## Naming Conventions

| Thing | Convention |
|---|---|
| Page files | kebab-case, `.tsx` |
| Component files | PascalCase, `.tsx` |
| CSS files | kebab-case, `.css` |
| Script files | kebab-case, `.mjs` |
| Spec files | `{feature-name}_spec.md` |
