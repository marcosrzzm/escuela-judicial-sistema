# Manual de operación

Para el personal de la Escuela que usa el sistema todos los días. Sin términos técnicos. Hoy todos los datos son ficticios; este manual describe cómo se usa cuando la Escuela decida operar con datos reales (antes de eso, ver `riesgos-conocidos.md`).

Regla general: el sistema guarda la decisión de una persona, nunca decide por ella. Nada se borra: una baja, devolución o reapertura es un cambio de estado con motivo.

## Coordinación (administradora del sistema)

Coordinación es el rol que administra todo dentro del sistema. Ninguna otra cuenta puede crear usuarios ni roles.

### Personas y accesos (menú Usuarios y roles)

1. Dar de alta una cuenta: nombre, correo y rol. Se elige "Enviar invitación por correo" (opción por omisión). La persona recibe un enlace de un solo uso, vigente 72 horas, y crea su propia contraseña (mínimo 10 caracteres, distinta del correo).
2. Si el correo no llega, el sistema muestra una contraseña temporal una sola vez; se la entregas a la persona y el sistema le pide cambiarla al entrar.
3. Reenviar una invitación: la anterior deja de servir.
4. Restablecer contraseña: la persona pide el restablecimiento desde la pantalla de entrada; la solicitud aparece en Usuarios y roles y en el Tablero. Coordinación la autoriza (enlace de un solo uso, vigente 24 horas) o la rechaza con motivo. También puedes mandar el enlace por iniciativa propia desde la ficha de la cuenta.
5. Cambiar rol, inactivar una cuenta o restablecer contraseña cierra todas las sesiones de esa cuenta. Nada se borra: dar de baja es inactivar.
6. El sistema no deja inactivar ni quitar el rol a la última cuenta activa de Coordinación.
7. Cuenta de alumno: "Invitar al alumno" desde Personas o Historial; la cuenta solo ve los datos de esa persona.
8. Roles personalizados (pestaña Roles): se crean a partir de un rol base y solo pueden tener una parte de sus permisos. Ninguno puede administrar usuarios o roles. No se puede inactivar un rol con cuentas activas.
9. "Ver como": desde Usuarios, ves el sistema exactamente como lo ve otra cuenta, solo lectura, con una franja que lo avisa. Sirve para resolver dudas de una persona.

### Dar de alta una cuenta y asignarle un rol

1. Entra como Coordinación y abre Usuarios y roles.
2. Si necesitas un rol personalizado, abre la pestaña Roles, pulsa "Rol nuevo", elige el rol base y marca solo los permisos necesarios. Pulsa "Guardar rol".
3. Regresa a Usuarios, pulsa "Cuenta nueva", completa el nombre y el correo, selecciona el rol y pulsa "Crear e invitar" o "Crear cuenta", según corresponda.
4. Si la cuenta es de un auxiliar, asígnale sus grupos desde Usuarios. Si es de un docente, revisa sus asignaciones en Catálogos.
5. Busca la cuenta activa y pulsa "Ver como" para comprobar que solo tenga acceso a las pantallas y grupos que le corresponden.
6. Pulsa "Salir de la vista" antes de realizar cambios. En esa vista no se puede guardar información.
7. Para desactivar una cuenta, pulsa "Editar", selecciona el estado "Inactivo" y guarda los cambios. La cuenta pierde el acceso sin borrar su historial.

### Catálogos y listas

1. Catálogos: periodos (abrir y cerrar), materias, grupos, asignaciones (grupo, materia y docente) y alumnos. Cambiar el docente de una asignación pide motivo.
2. Grupos y listas: cada grupo tiene una sola lista vigente; todos los demás roles reciben esa misma lista. Importar lista: archivo CSV de dos columnas (matrícula y nombre), máximo 500 filas; el sistema resume cuántas filas creó, inscribió y rechazó, con su razón.

### El flujo de cada periodo

1. Derecho a evaluación: por cada alumno y materia registras con derecho, sin derecho, pendiente de revisión o requiere autorización, con motivo. La decisión es tuya; el sistema la guarda con quién, cuándo y por qué.
2. Revisión de calificaciones: aceptas la entrega del docente o la devuelves con motivo obligatorio. Una entrega aceptada solo se corrige reabriéndola con motivo, lo que crea una versión nueva.
3. Historial y pendientes: la versión aceptada alimenta el historial del alumno y sus materias pendientes.
4. Cierre: preparas el cierre del grupo; si hace falta, Dirección lo autoriza. Un cierre aprobado no se sobrescribe: si cambia, hay versión nueva.
5. Documentos y lote: del cierre aprobado salen las boletas (siempre "pendientes de firma institucional"; el sistema no firma) y el lote de entrega para Carga externa.
6. Descargas en CSV que existen: calificaciones de un grupo (en la página del grupo) y el lote de entrega (en Cierre y en Lotes).
7. Métricas: campos recapturados y minutos activos contra la línea base del proyecto.
8. Bitácora: quién hizo qué, cuándo, con valores antes y después. No se edita.
9. Respaldo: en Catálogos ves la fecha y el tamaño del último respaldo diario. No se descarga desde la pantalla (ver `manual-recuperacion.md`).

## Dirección

Ve todo lo que ve Coordinación, en modo consulta. Solo escribe para autorizar las decisiones y los cierres que se le envían (menú Autorizaciones) y para mandar mensajes uno a uno. Consulta la bitácora.

## Docente

1. Entras a Mis asignaciones: solo ves tus grupos y materias.
2. Capturas calificaciones en borrador y las envías. Si Coordinación te las devuelve, ves el motivo, corriges y envías de nuevo.
3. Ves el resultado del derecho a evaluación de tus alumnos (para saber a quién no calificar), nunca el motivo.
4. Aula de tu curso: módulos, archivos, tareas con rúbrica, exámenes, foros y mensajes uno a uno.

## Carga externa

1. Entras a Lotes: solo ves los lotes de cierres aprobados.
2. Registras recepción y carga. Si hay una discrepancia, el texto que la explica es obligatorio.
3. No puedes editar nada académico. La plataforma oficial se opera fuera del sistema.

## Auxiliar

Consultas e imprimes la lista de los grupos que Coordinación te asignó (nombre y matrícula). Nada más.

## Alumno

1. Entras con la invitación que mandó Coordinación.
2. Ves solo lo tuyo: calificaciones de entregas aceptadas, el resultado de tu derecho a evaluación, tu boleta y tus pendientes, calendario y avisos.
3. En el aula entregas tareas, respondes exámenes, escribes en los foros de tus cursos y mandas mensajes.

## Todos

- Mi contraseña y Mi cuenta están en el menú de la cuenta. Con contraseña temporal solo puedes cambiarla.
- La sesión se cierra sola a las 8 horas.
- Si olvidaste tu contraseña: en la pantalla de entrada, "¿Olvidaste tu contraseña?". Coordinación debe autorizarlo.
- Una página fuera de tu rol muestra "Sin permiso"; no es una falla.
