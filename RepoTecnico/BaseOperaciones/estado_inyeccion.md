# Estado de inyección — `rocket`

> Estado vigente del despliegue y de la inyección de datos operativos.

## 1. Estado del despliegue

| Campo | Valor |
|---|---|
| Proyecto | rocket |
| Versión | 0.1.0 |
| Commit | af4619c |
| Rama | rocket-dsh-es-v1 |
| Fecha de despliegue | 2026-12-23 |
| Estado | Desplegado (pendiente de anlu-deploy up) |

## 2. Datos semilla (backend)

La tabla `customers` se inicializa con 5 registros de ejemplo al arrancar el backend si la base de datos está vacía:

| id | company_name | contact_name | email | ciudad | país |
|---|---|---|---|---|---|
| 1 | Acme Corp | John Doe | john@acme.com | New York | USA |
| 2 | Globex | Jane Smith | jane@globex.com | London | UK |
| 3 | Soylent | Bob Wilson | bob@soylent.com | Tokyo | Japan |
| 4 | Umbrella | Alice Reyes | alice@umbrella.com | Madrid | Spain |
| 5 | Stark | Tony Stark | tony@stark.com | New York | USA |

## 3. Base de datos

- Motor: SQLite (archivo `northwind.db`, embebido en el contenedor backend)
- Ubicación: `/app/northwind.db` dentro del contenedor
- Montado como volumen desde `./back/northwind.db`
