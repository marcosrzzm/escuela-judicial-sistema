# Sistema de continuidad académica · Escuela Judicial

Sistema desarrollado por [Elevalia](https://elevalia.com.mx), con el equipo escolar del ITESO (Equipo 4, materia Ecosistemas de negocios, innovación abierta y plataformas, otoño 2026) como contexto y apoyo técnico, para la Coordinación de Posgrados de la Escuela Judicial del Supremo Tribunal de Justicia del Estado de Jalisco. Todos los datos son ficticios.

## Propósito

Resuelve un solo problema: que un dato académico ya validado se reutilice en los pasos siguientes sin volver a escribirlo. Flujo: lista vigente del grupo, derecho a evaluación, calificaciones del docente, revisión de Coordinación, historial y pendientes, cierre, documentos y lote para carga externa. Además tiene un aula (módulos, archivos, tareas con rúbrica, exámenes, foros y mensajes uno a uno). No firma documentos ni escribe en la plataforma oficial. Alcance y lo que no se construye: `AGENTS.md` y `docs/especificacion.md`.

## Actores y roles

Coordinación de Posgrados (administradora del sistema), Docente, Dirección, Carga externa, Auxiliar y Alumno, más roles personalizados que Coordinación crea con una parte de los permisos de un rol base. La matriz completa está en `api/permisos.php` (única fuente, validada en el servidor) y `docs/especificacion.md`, sección 4. Resumen y separación entre permisos de la aplicación y de desarrollo: `docs/entrega/matriz-roles-permisos.md`.

## Accesos

- No hay registro libre: cada cuenta la crea Coordinación y la persona recibe una invitación por correo con un enlace de un solo uso (72 horas) para crear su contraseña.
- Si el correo no sale, Coordinación entrega una contraseña temporal mostrada una sola vez.
- "¿Olvidaste tu contraseña?" crea una solicitud que Coordinación autoriza.
- Este repositorio no contiene contraseñas ni llaves. Los accesos reales viven fuera de git (`seguridad/`) y se entregan por canal seguro.
- Mientras el sitio sea de demostración, la pantalla de entrada ofrece cuentas ficticias de prueba (se quitan antes de datos reales).

## Administración

Coordinación administra usuarios, roles, invitaciones, restablecimientos, catálogos (periodos, materias, grupos, asignaciones, alumnos), listas por CSV, derecho a evaluación, revisión, cierre, lotes, métricas y bitácora, y ve el último respaldo. Guía de uso por rol: `docs/entrega/manual-operacion.md`.

## Alojamiento

- Hoy: demostración de Elevalia en https://judicial.elevalia.com.mx, con datos ficticios y sin indexar. El temporal de Hostinger se retiró el 10 dic 2026; respaldo final de base y archivos en seguridad/respaldos (2026-12-10-1424.sql y 2026-12-09-breezy-archivos).
- Interfaz: React 19, Vite, TypeScript y Tailwind 4 en `web/`. API: PHP 8 sin framework, con PDO, en `api/`. `scripts/publicar.sh` arma lo que se sube.
- Estructura, variables y cabeceras: `docs/entrega/infraestructura.md`. Servicios y titulares: `docs/entrega/inventario-servicios.md`.

## Base de datos

MySQL 8 o superior. Migraciones en `sql/` (01 a 06, en orden; `90_semilla.sql` solo para demostración). Respaldo diario por cron con `scripts/respaldo-diario.php` (14 días, fuera de la carpeta pública). Recuperación: `docs/entrega/manual-recuperacion.md`; respaldo completo y entrega: `docs/entrega/respaldo.md`.

## Autenticación y seguridad

Contraseñas con hash, cookie de sesión `httponly` con `SameSite=Strict` y duración de 8 horas, permisos por rol validados en el servidor en cada petición, bitácora inmutable de cambios sensibles y archivos del aula fuera de la carpeta pública. Reporte de vulnerabilidades: `SECURITY.md`.

## Cómo correrlo en local

`scripts/dev.sh` (requiere `PHP_BIN` y `MYSQL_DIR` en `.env`, copiado de `.env.example`). Verificación: `cd web && npm run lint && npx tsc -b && npm test && npm run build`; `php -l` sobre `api/` y `scripts/`; `node pruebas/aceptacion.mjs` con la API en marcha. Direcciones sin extension (.php, .html): `node pruebas/direcciones-limpias.mjs` tras el build (prueba las reglas reales de `scripts/publicar.sh` con Apache local). Detalle en `AGENTS.md`, sección 7. El flujo de CI está en `.github/workflows/verificar.yml`.

## Riesgos conocidos

Hay pendientes antes de usar datos reales: función de bloqueo y supresión de datos, quitar cuentas de prueba y entrada de demostración, aviso de privacidad en borrador y correo real sin configurar. Lista completa: `docs/entrega/riesgos-conocidos.md`.

## Licencia

`LICENSE` es una PROPUESTA pendiente de aceptación de la organización y sujeta a derechos existentes (incluida la participación del equipo escolar del ITESO) y a los reglamentos aplicables; debe revisarla un abogado. La autoría de Elevalia y las dependencias de terceros están en `NOTICE`. La entrega del repositorio no implica cesión automática de derechos, y los datos capturados son de la organización.

## Documentación de entrega (`docs/entrega/`)

- `manual-operacion.md`, `manual-recuperacion.md`, `respaldo.md`
- `matriz-roles-permisos.md`, `inventario-servicios.md`, `infraestructura.md`
- `mantenimiento-soporte.md`, `transferencia-repositorio.md`, `acta-entrega.md`, `riesgos-conocidos.md`

Otros documentos: `docs/especificacion.md`, `docs/correspondencia-g2.md`, `docs/guia-validacion.md`, `docs/verificacion-lectura.md`.
