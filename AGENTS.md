# Taskflow (backend)
Stack: Node 20, ESM, TypeScript strict, Express, better-sqlite3.
Carpetas: src/ (código), tests/ (vitest), migrations/.
Comandos:
- dev: npm run dev
- test: npm run test (vitest run)
- lint: npm run lint
- build: npm run build (tsc)
Convenciones:
- Commits convencionales (feat:, fix:, chore:).
- PRs pequeños, un ticket por PR.
- Validar input con zod en las rutas.
- No usar any; preferir tipos explícitos.
No hacer:
- No commitear .env ni la DB.
- No saltarse los tests al hacer PR.
