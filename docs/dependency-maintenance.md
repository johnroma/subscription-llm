# Maintenance verification

Run dependency work in a sibling worktree without live env files or provider
credentials. `bun install --ignore-scripts` and a fresh frozen install use private
caches. Run `bun run typecheck`, `bun test`, and `bun run build`; build output
stays under the candidate's `dist/`. Never start the live server or execute a
real Codex/provider command to validate dependency maintenance.

The December 16 TypeScript 7 migration explicitly selects the installed Bun and
Node ambient type packages. The original canonical typecheck demonstrated missing
ambient types; after that repair it isolated Zod 4's two-argument record API.
`z.record(z.string(), z.any())` preserves the JSON Schema string-keyed record
contract. The schema regression is characterization coverage (it already passed
before this type/API-only repair), not an invented behavioral RED. The canonical
typecheck supplies the real RED/GREEN evidence. App tests use in-process Hono
requests and an intentionally nonexistent provider path.

GitHub-native Dependabot's npm version-PR limit is zero because daily ncu owns
version updates. Security-update settings require separate remote verification;
a committed config is not proof that an administrator enabled those settings.
