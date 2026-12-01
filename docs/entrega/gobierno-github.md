# Gobierno del repositorio en GitHub

Configuración aplicada el 30 de noviembre de 2026 con `gh` y la API de GitHub sobre `marcosrzzm/escuela-judicial-sistema`. Cada punto dice si se verificó y cómo.

## Aplicado y verificado

| Control | Configuración | Verificación |
|---|---|---|
| Ruleset `ramas-protegidas` (id 28406571), activo | Aplica a la rama por defecto (`main`) y a `release/**`. Reglas: no borrar, no force push, cambios solo por pull request con 1 aprobación, revisión obligatoria de CODEOWNERS, se descartan aprobaciones viejas al subir cambios, la última subida necesita aprobación de otra persona y los comentarios deben resolverse. | Pruebas reales el 30 nov 2026 sobre una rama `release/` de prueba y sobre `main`: el push directo, el force push y el borrado fueron rechazados con `GH013: Repository rule violations`. La rama de prueba se borró al terminar. |
| Excepción (bypass) | Solo el rol Administrador del repositorio, y solo integrando por pull request (`bypass_mode: pull_request`). Nadie más tiene excepción. | `gh api repos/.../rulesets/28406571` muestra un único actor de excepción: rol 5 (admin), modo `pull_request`. Con esa configuración el propio administrador recibió el rechazo al hacer push directo a `main`. |
| Ruleset `etiquetas-de-version` (id 28406572), activo | Las etiquetas `v*` no se borran, no se mueven y no aceptan force push. | Visible en la API; no se probó con una etiqueta real. |
| CODEOWNERS | `.github/CODEOWNERS`: todo el repositorio y las rutas sensibles a `@marcosrzzm` (Elevalia). | El ruleset exige su aprobación. |
| Colaboradores | Solo `marcosrzzm`, con rol admin. Sin invitaciones pendientes, sin llaves de despliegue y sin webhooks. | `gh api repos/.../collaborators`, `/invitations`, `/keys`, `/hooks`. |
| Escaneo de secretos y bloqueo al subir | Activos. Un push que traiga una credencial reconocible se rechaza. | `security_and_analysis` en la API: `secret_scanning` y `secret_scanning_push_protection` en `enabled`. |
| Alertas y arreglos de dependencias | Alertas de vulnerabilidades y actualizaciones de seguridad automáticas activas. | La API responde `dependabot_security_updates: enabled`. Al subir, GitHub reportó 11 vulnerabilidades en dependencias del frontend, que quedan como trabajo de mantenimiento. |
| Token de los flujos automáticos | Solo lectura por defecto, sin poder aprobar pull requests. | `actions/permissions/workflow`: `read`, `can_approve_pull_request_reviews: false`. |
| Entorno `produccion` | Revisor obligatorio `marcosrzzm`; solo se despliega desde ramas protegidas. | `gh api repos/.../environments/produccion`. |
| Ramas integradas | Se borran solas al integrar el pull request. | `delete_branch_on_merge: true`. |

## Permisos efectivos

- Elevalia (`marcosrzzm`, admin): escribe solo por pull request, administra la configuración y aprueba despliegues.
- Cualquier otra cuenta de GitHub: solo lectura, porque el repositorio es público. No puede subir, borrar ni modificar ramas, y su fork es independiente: no cambia el repositorio original.
- Usuarios de la aplicación (Coordinación, Dirección, Docente, Carga externa, Auxiliar, Alumno): ningún permiso sobre GitHub ni sobre el hosting. Sus permisos están en `api/permisos.php` y la matriz de `docs/entrega/matriz-roles-permisos.md`.

## No aplicado o no verificable

| Pedido | Estado | Motivo |
|---|---|---|
| Repositorio privado | No aplicado | Depende de que la organización acepte esa modalidad de entrega. Además, en una cuenta personal con plan gratuito, un repositorio privado pierde los rulesets. |
| Solo lectura para la organización | Pendiente | Falta la cuenta de GitHub que designe la Escuela. Mientras el repositorio sea público, ya tiene lectura. Si pasa a privado, se agrega como colaboradora con rol `read`. |
| Deshabilitar forks privados | No disponible | GitHub solo permite esa opción en repositorios de una organización. En una cuenta personal no existe. |
| Verificación automática obligatoria (`verificar`) | Pendiente | El archivo `.github/workflows/verificar.yml` está listo, pero la sesión de `gh` de este equipo no tiene el permiso `workflow` y GitHub rechazó subirlo. Cuando se suba, se agrega como verificación obligatoria al ruleset. |
| Restringir despliegues en el hosting | Parcial | Hoy los despliegues no pasan por GitHub: se suben a Hostinger con accesos que solo tiene Elevalia (`seguridad/`, fuera de git). El entorno `produccion` protege los despliegues que se hagan desde GitHub. |
| Prueba con una cuenta sin permisos | No hecha | No hay una segunda cuenta de GitHub. Las reglas se probaron quitando temporalmente la excepción del administrador. |

## Qué queda tras una transferencia

Si el repositorio se transfiere a la cuenta de la Escuela, los rulesets, CODEOWNERS y el entorno viajan con él, pero la Escuela pasa a ser la administradora y puede cambiarlos. Las protecciones que dependen de que Elevalia conserve la titularidad son: la aprobación obligatoria de Elevalia, la reserva de escritura y la restricción de despliegues en el hosting de Elevalia. Detalle en `transferencia-repositorio.md`.
