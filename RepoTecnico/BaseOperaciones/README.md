# BaseOperaciones — plantilla de documentación operativa por proyecto

Plantilla derivada de `hotel-room-mcp-trazable/RepoTecnico/BaseOperaciones/`.
Se copia a `<proyecto>/RepoTecnico/BaseOperaciones/` en el **primer despliegue**
(`anlu-deploy up`) y se **actualiza en cada redespliegue**. Reglas completas en
`Procedimiento_Despliegue_Preferido_v1.0.md` §9.

## Archivos de la plantilla

| Archivo | Contenido |
|---|---|
| `inventario_sistema.md` | Inventario de suites, servicios, puertos y versiones |
| `estructura_datos.md` | Estructura de los datos operativos del proyecto |
| `estructura_datos_personal.md` | Estructura de los datos del personal que opera el sistema |
| `casos_uso_inyeccion.md` | Casos de uso de inyección/operación de datos |
| `estado_inyeccion.md` | Estado vigente del despliegue y de la inyección de datos |
| `verificacion_datos.md` | Registro de verificación con evidencia (comando + resultado) |
| `cuentas_anvil.md` | Cuentas, contratos y wallets del proyecto (si usa cadena) |
| `bitacora_despliegue.md` | Bitácora de despliegue/redespliegue con **versión del proyecto** |

## Uso

```bash
cp -R /srv/dev/anlu/templates/BaseOperaciones <proyecto>/RepoTecnico/BaseOperaciones
```

Rellenar cada documento con los datos reales del proyecto. No dejar
`<proyecto>` ni los marcadores sin sustituir.

## Reglas

1. **Primer despliegue** → crear la carpeta y sus documentos desde esta
   plantilla.
2. **Redespliegue** → actualizar los documentos existentes del proyecto; no
   crear una carpeta nueva ni duplicar archivos.
3. **Bitácora** → toda operación se registra en `bitacora_despliegue.md`, con
   una fila por despliegue/redespliegue y la **versión del proyecto**
   obligatoria.

No guardar secretos en `BaseOperaciones`; solo referencias a Secret Manager.

## Contraseñas de usuario

Las contraseñas de usuario no se escriben aquí: viven en el **registro
confidencial de operador**
`/home/anlucorporationses/.config/anlu/credenciales/<proyecto>.md`
(directorio `700`, archivo `600`, no versionado), que se actualiza **antes** de
guardar el secreto en GCP Secret Manager. `BaseOperaciones` solo referencia ese
registro (ver `Procedimiento_Despliegue_Preferido_v1.0.md` §7.1).
