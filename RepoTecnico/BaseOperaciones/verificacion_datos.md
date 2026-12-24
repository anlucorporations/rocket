# Registro de verificación — Base de Operaciones — `<proyecto>`

> Cada dato se da por bueno solo con evidencia: comando + resultado.
> Fecha de verificación: YYYY-MM-DD. Versión verificada: `<versión>`.

## A. Entorno

| Componente | Valor verificado | Evidencia |
|---|---|---|
| Proyecto GCP | `plataforma-anlu-es` | `gcloud projects list` |
| Servicios | `<estado>` | `anlu-deploy status` |
| Health público | `<resultado>` | `curl` |
| Base de datos | `<resultado>` | `psql` / `mysql` / `mongosh` |
| RPC / cadena | `<resultado>` | `cast` / `curl` |

## B. Datos

| Comprobación | Resultado | Evidencia |
|---|---|---|
| `<comprobación>` | `<resultado>` | `<comando>` |

## C. Despliegue

| Comprobación | Resultado |
|---|---|
| Estado `anlu-deploy` | `<ok>` |
| Versión desplegada | `<versión>` |
| Bitácora actualizada | `<sí/no>` |
