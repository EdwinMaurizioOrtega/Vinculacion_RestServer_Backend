# Contrato de registro administrativo de usuarios

## POST /api/usuarios

Requiere `token-vinculacion` de una cuenta activa con una asignación vigente a un rol activo cuyo `es_admin` sea verdadero. No es un registro público.

La petición JSON requiere `cuenta` (4–60 caracteres), `correo` (correo válido, hasta 120 caracteres), `contrasena` (mínimo 8 caracteres, con mayúscula, número y símbolo de `@$!%*?&`), `nombres` y `apellidos` (1–100 caracteres cada uno), `id_rol` (ID positivo de un rol activo en `cat_rol`) y `fecha_vigencia_desde` (`YYYY-MM-DD`).

Opcionalmente admite `fecha_vigencia_hasta` (`YYYY-MM-DD` o `null`, no anterior a la fecha inicial) y `activo` (booleano, por defecto `true`). El backend selecciona el estado `ACTIVO` o `INACTIVO` del catálogo según `activo`. Para compatibilidad se aceptan `id_estado` si coincide con ese estado, `requiere_cambio_pass` si es `true` e `intentos_fallidos` si es `0`. El servidor fija estos dos últimos valores; no acepta otros valores iniciales.

Ejemplo:

```json
{
  "cuenta": "jlopez",
  "correo": "jlopez@example.org",
  "contrasena": "ClaveSegura1!",
  "nombres": "Juan",
  "apellidos": "López",
  "id_rol": 2,
  "fecha_vigencia_desde": "2026-12-22",
  "fecha_vigencia_hasta": null
}
```

El `id_rol` del ejemplo es ilustrativo: Front debe obtenerlo de `GET /api/catrol`, nunca asumir un ID fijo. La respuesta `201` conserva `data` con el usuario sin `contrasena_hash` y añade `asignacion_rol`. Usuario y asignación se confirman en una sola transacción. El perfil institucional se mantiene en `POST /api/perfilusuario` y no determina el éxito del registro.

Errores: `400` para campos inválidos, estado o rol no disponible; `401` para token ausente o inválido; `403` para falta de permisos administrativos; `409` para cuenta o correo duplicados; `500` para error interno (sin alta parcial).

Las operaciones de administración de usuarios, perfiles y asignaciones de rol requieren el mismo permiso. `GET /api/usuariorol` sigue disponible para el login de cualquier usuario autenticado, pero solo devuelve sus propias asignaciones si no es administrador.

Front deberá dejar de llamar a `POST /api/usuariorol` después del registro, porque el rol ya se crea en `POST /api/usuarios`. Si ofrece crear cuentas inactivas, debe enviar `activo: false` y omitir `id_estado` o enviar el ID del estado `INACTIVO`. La bandera `requiere_cambio_pass` queda en `true`; el flujo que obligue a cambiar la contraseña en el primer acceso todavía requiere una pantalla y un endpoint específicos.

## Cambio de rol Pasante → Técnico

El equipo confirmó que el rol `PASANTE` se renombrará como `TECNICO` (Técnico) y conservará `id=3`. Back no fija ese ID en la lógica de registro: valida el `id_rol` recibido contra `cat_rol`, así que acepta el rol actualizado desde el catálogo. BD debe aplicar el cambio de datos y revisar las rutas asociadas en `rol_ruta_acceso`.
