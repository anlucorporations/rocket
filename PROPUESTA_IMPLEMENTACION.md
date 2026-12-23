# Propuesta de Implementación — Customer Management Application

**Repositorio:** `/home/anlucorporationses/workspace/rocket`  
**Estado actual:** repositorio inicial (único archivo `README.md`, commit `b5ae498`). No existen aún los directorios `back/` ni `front/` ni el código fuente.

---

## Objetivo 1 — Análisis de la documentación

Se analizó el único documento disponible (`README.md`) con los siguientes hallazgos:

| Área | Detalle |
|------|---------|
| **Alcance del producto** | Aplicación full-stack de gestión de clientes (CRUD completo). |
| **Frontend** | Next.js + React, Material-UI, Axios, TypeScript, React hooks, diseño responsive. |
| **Backend** | Rust + Rocket, SQLite (base Northwind), rusqlite, serde, Mutex, CORS habilitado. |
| **Puertos previstos** | Backend: `http://localhost:8001`; Frontend: `http://localhost:3000`. |
| **Operaciones CRUD** | Listar (con paginación, filtro por empresa y ordenamiento), obtener por ID, crear, actualizar, eliminar. |
| **Estado del repositorio** | Solo README. Faltan código fuente, dependencias, base de datos y variables de entorno. |

**Conclusión del análisis:** el documento define claramente qué se debe construir, pero el repositorio está en etapa de concepto. No hay implementación válida para ejecutar ni probar.

---

## Objetivo 2 — Componentes, tecnologías y brechas identificadas

### Tecnologías a utilizar (según el documento)

- **Backend:** Rust, Cargo, Rocket web framework, rusqlite, serde / serde_json, SQLite (Northwind).
- **Frontend:** Node.js, npm, Next.js, React, TypeScript, Material-UI (MUI), Axios.

### Brechas (gap analysis)

| Componente | Estado | Acción requerida |
|------------|--------|------------------|
| Directorio `back/` | ❌ No existe | Crear e inicializar proyecto Rust (`cargo init`). |
| Directorio `front/` | ❌ No existe | Crear e inicializar proyecto Next.js (`create-next-app` con TS). |
| `Cargo.toml` | ❌ No existe | Definir dependencias: rocket, rusqlite, serde, serde_json. |
| `package.json` | ❌ No existe | Definir dependencias: next, react, @mui/material, axios, typescript. |
| Base de datos SQLite Northwind | ❌ No existe | Obtener/colocar archivo `.db` en raíz del backend. |
| `.env.example` / `.env` | ❌ No existe | Crear con URL de la API (`NEXT_PUBLIC_API_URL`). |
| Endpoints API | ❌ No implementados | Implementar 5 rutas: listar, obtener, crear, actualizar, eliminar. |
| Componentes React | ❌ No implementados | Listado con paginación, búsqueda, ordenamiento, formulario alta/edición, botón eliminar. |
| CORS | ❌ No configurado | Habilitar en Rocket para permitir peticiones desde `localhost:3000`. |

---

## Plan de acción (cumplimiento de ambos objetivos)

### Fase 1 — Análisis y validación (Objetivo 1)
1. Revisar y validar el `README.md` como fuente de requisitos.
2. Confirmar disponibilidad de Rust/Cargo y Node.js en el entorno.
3. Documentar el estado actual del repositorio (hecho: solo README).

### Fase 2 — Definición de componentes y brechas (Objetivo 2)
4. Catálogo de componentes técnicos (backend, frontend, base de datos, variables de entorno).
5. Matriz de brechas con acciones requeridas (tabla anterior).

### Fase 3 — Implementación del backend (Rust / Rocket)
6. Crear `back/Cargo.toml` con dependencias.
7. Implementar conexión a SQLite con `rusqlite` y acceso thread-safe (`Mutex`).
8. Crear modelos de datos y serialización JSON con `serde`.
9. Implementar endpoints:
   - `GET /customers` — paginación, filtro por empresa, ordenamiento.
   - `GET /customers/<id>` — cliente por ID.
   - `POST /customers` — crear cliente.
   - `PUT /customers/<id>` — actualizar cliente.
   - `DELETE /customers/<id>` — eliminar cliente.
10. Habilitar CORS para `http://localhost:3000`.
11. Probar endpoints en `http://localhost:8001`.

### Fase 4 — Implementación del frontend (Next.js)
12. Crear `front/` con Next.js, TypeScript y Material-UI.
13. Crear `.env.example` y `.env` con `NEXT_PUBLIC_API_URL=http://localhost:8001`.
14. Implementar capa de servicios con Axios.
15. Crear componentes:
    - Lista de clientes con paginación.
    - Barra de búsqueda por nombre de empresa.
    - Selector de ordenamiento por campo.
    - Formulario de alta y edición de clientes.
    - Botón de eliminación con confirmación.
16. Probar integración frontend ↔ backend en `http://localhost:3000`.

### Fase 5 — Validación y entrega
17. Ejecutar flujo completo end-to-end (alta → listado → edición → eliminación).
18. Verificar paginación, búsqueda y ordenamiento.
19. Entregar repositorio con código fuente funcional y documentación actualizada.

---

## Cronograma estimado

| Fase | Duración estimada |
|------|-------------------|
| Fase 1 y 2 (análisis y brechas) | 1 día |
| Fase 3 (backend Rust/Rocket) | 3–4 días |
| Fase 4 (frontend Next.js) | 3–4 días |
| Fase 5 (validación y entrega) | 1–2 días |
| **Total** | **8–11 días** |

---

## Riesgos y consideraciones

- **Base de datos Northwind:** el README indica que debe colocarse manualmente en la raíz del proyecto. Se debe conseguir el archivo `.db` y versionarlo o documentar su origen.
- **Versiones de Rust y Node.js:** se recomienda pinchar versiones en `rust-toolchain.toml` y `.nvmrc` / `package.json` para reproducibilidad.
- **CORS:** configurar correctamente en desarrollo para evitar bloqueos del navegador entre `localhost:3000` y `localhost:8001`.

---

## Siguiente paso inmediato

Validar con usted el alcance y las tecnologías propuestas antes de iniciar la Fase 3 (creación de directorios e implementación de código).
