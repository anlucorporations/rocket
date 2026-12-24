# Inventario del sistema — `rocket`

> Documento sin secretos. Las credenciales viven en Secret Manager.

## 1. Entorno

| Elemento | Valor |
|---|---|
| Proyecto GCP | `plataforma-anlu-es` |
| Despliegue | `anlu-deploy up` (Docker Compose en `vm-dev-es`; estado en `vm-stateful-es`) |
| Fecha de verificación | 2026-12-23 |
| Versión del proyecto | 0.1.0 |

## 2. Servicios y puertos

| Servicio | Puerto local | Ruta pública | Health |
|---|---|---|---|
| backend | `127.0.0.1:4100` | `https://rocket.tail528be9.ts.net/api/` | `http://127.0.0.1:4100/customers` |
| frontend | `127.0.0.1:4101` | `https://rocket.tail528be9.ts.net/` | `http://127.0.0.1:4101/` |

## 3. Bases y dependencias

| Dependencia | Endpoint | Observaciones |
|---|---|---|
| SQLite (northwind.db) | Archivo local | Base embebida en el contenedor backend |
| Anvil | No aplica | No usa cadena |
| Solana | No aplica | No usa cadena |

## 4. Suites y pruebas

| Suite | Comando | Resultado |
|---|---|---|
| Backend build | `cargo build --release` | OK |
| Frontend build | `npm run build` | OK |

## 5. Evidencia

Ver [`verificacion_datos.md`](verificacion_datos.md) y [`bitacora_despliegue.md`](bitacora_despliegue.md).
