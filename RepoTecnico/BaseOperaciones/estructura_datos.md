# Estructura de datos — `rocket`

> Documento sin secretos. Las credenciales viven en Secret Manager.

## 1. Tabla: `customers`

| Campo | Tipo | Nulo | Descripción |
|---|---|---|---|
| id | INTEGER PRIMARY KEY AUTOINCREMENT | NO | Identificador único |
| company_name | TEXT NOT NULL | NO | Nombre de la empresa |
| contact_name | TEXT | SÍ | Nombre del contacto |
| email | TEXT | SÍ | Correo electrónico |
| phone | TEXT | SÍ | Teléfono |
| address | TEXT | SÍ | Dirección |
| city | TEXT | SÍ | Ciudad |
| country | TEXT | SÍ | País |
| created_at | TEXT DEFAULT CURRENT_TIMESTAMP | SÍ | Fecha de creación |

## 2. Endpoints API

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/customers` | Listar con paginación, búsqueda y ordenamiento |
| GET | `/customers/<id>` | Obtener cliente por ID |
| POST | `/customers` | Crear cliente |
| PUT | `/customers/<id>` | Actualizar cliente |
| DELETE | `/customers/<id>` | Eliminar cliente |

## 3. Parámetros de consulta (GET /customers)

| Parámetro | Tipo | Por defecto | Descripción |
|---|---|---|---|
| page | integer | 1 | Página actual |
| limit | integer | 10 | Elementos por página (máx. 100) |
| search | string | "" | Filtrar por nombre de empresa |
| sort | string | "id" | Campo de ordenamiento |
| order | string | "ASC" | Dirección (ASC/DESC) |
