# Bitácora de despliegue / redespliegue — `rocket`

> **Registro obligatorio** de cada `anlu-deploy up` (despliegue inicial y redespliegues). Cada fila incluye la **versión del proyecto**.

## Formato de la bitácora

| # | Fecha (UTC) | Operación | Versión del proyecto | Commit / Tag | Resumen del cambio | Resultado / health | Evidencia |
|---|---|---|---|---|---|---|---|
| 1 | 2026-12-23 19:00 | Despliegue inicial | 0.1.0 | af4619c | Backend Rust/Rocket + Frontend Next.js con SQLite embebido. CRUD de clientes con paginación, búsqueda y ordenamiento. | Pending | /srv/dev/anlu/state/rocket.json, URL pública, health |

## Campos

- **Fecha (UTC)**: momento del `anlu-deploy up`.
- **Operación**: `Despliegue inicial` o `Redespliegue`.
- **Versión del proyecto**: obligatoria. Se toma, por orden:
  1. `metadata.version` del `anlu.yaml`;
  2. `git describe --tags --always --dirty` (o `git rev-parse --short HEAD`) del commit desplegado;
  3. la versión de la aplicación (`package.json` / `pyproject.toml`) si es la referencia del proyecto.
- **Commit / Tag**: commit desplegado y tag, si existe.
- **Resumen del cambio**: qué cambió respecto al despliegue anterior.
- **Resultado / health**: resultado del deployer y healthchecks.
- **Evidencia**: estado en `/srv/dev/anlu/state/<proyecto>.json`, URL pública, health verificado.

## Historial

<!-- Añadir una fila por operación; no borrar filas anteriores. -->
