# Backlog inicial — Taskflow

Tickets pequeños, ordenados. Cada lección puede usar uno como práctica. Marca los hechos.

- [x] T-01 · Scaffold del proyecto (package.json, tsconfig, eslint, vitest, git init, README).
- [x] T-02 · Servidor HTTP con endpoint de health (`GET /health`).
- [x] T-03 · Registro de usuario (`POST /auth/register`) con validación y hash de password.
- [ ] T-04 · Login + logout con JWT en cookie httpOnly (`POST /auth/login`, `POST /auth/logout`).
- [ ] T-05 · Middleware de auth que protege rutas.
- [ ] T-06 · CRUD de tareas (`POST/GET/PATCH/DELETE /tasks`) por usuario autenticado.
- [ ] T-07 · Persistencia SQLite + migraciones iniciales.
- [ ] T-08 · Frontend mínimo: lista de tareas + formulario de creación.
- [ ] T-09 · Tests de auth y tareas (Vitest + supertest).
- [ ] T-10 · CI con GitHub Actions (lint + tests).
- [ ] T-11 · Deploy a producción (Render/Fly) + variable de entorno.

## Notas
- Los tickets se irán refinando y añadiendo según progreso.
- Cada ticket debe llevarse a PR siguiendo el flujo de la lección 02.
