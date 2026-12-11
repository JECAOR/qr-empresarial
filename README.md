# QR Empresarial

Aplicación web responsive que permite a pymes y emprendedores crear un **perfil empresarial digital** y compartirlo mediante un **código QR dinámico**. El QR apunta siempre a la misma URL, así que la información se puede actualizar sin volver a imprimir el código.

> Proyecto formativo — Tecnología en Análisis y Desarrollo de Software (SENA, ficha 3336250).
> El análisis y la planeación están en `Documento_Proyecto_ADSO`; las decisiones técnicas, en `Plan_de_desarrollo_QR_Empresarial.docx`.

## Estado del proyecto

| Parte | Estado |
|---|---|
| Análisis y diseño (requisitos, casos de uso, modelo relacional, prototipos) | Terminado |
| Base de datos MySQL `qr_empresarial` (11 tablas, 14 migraciones) | Implementada |
| Frontend HTML/CSS/JS (12 pantallas, PWA, 396 pruebas Playwright) | Implementado y conectado a la API. Sigue en el repositorio; se publica con `FRONTEND=clasico` |
| Frontend React (16 pantallas, PWA, 573 pruebas Vitest y 335 de extremo a extremo) | Terminado. **Es el que publica el servidor** desde `v3.3.0` |
| Backend — entorno y servidor Express | Terminado (`v0.2.0`) |
| Backend — módulo Usuarios (CRUD completo) | Terminado (`v0.4.0`) |
| Backend — autenticación con JWT, roles y registro público | Terminado (`v0.5.0`) |
| Backend — recuperación de contraseña y límite de intentos | Terminado (`v0.6.0`) |
| Backend — cierre de sesión y envío del enlace por correo | Terminado (`v0.7.0`) |
| Frontend conectado a la API (registro, inicio y cierre de sesión, recuperación) | Terminado (`v0.8.0`) |
| Cambio de contraseña y cierre de todas las sesiones | Terminado (`v0.9.0`) |
| Eliminación de la cuenta propia | Terminado (`v1.0.0`) |
| M2. Perfil empresarial (RF-04 y RF-10) | Terminado (`v1.1.0`) |
| M3. Gestión de contenido (RF-05 y RF-06) | Terminado (`v1.3.0`) |
| M4. Código QR (RF-07 y RF-08) | Terminado (`v1.4.0`) |
| M5. Vista pública (RF-09) | Terminado (`v2.0.2`) |
| M6. Estadísticas (RF-11) | Terminado (`v1.6.1`) |
| M7. Configuración (RF-12) | Terminado (`v1.7.2`) |
| M8. Administración (RF-13 a RF-15) | Terminado (`v2.0.1`) |
| **Los 15 requisitos funcionales** | **Implementados** |

### El aviso por correo, y los dos que se fueron

Configuración ofrecía tres avisos y ninguno se enviaba. Hoy ofrece uno y ese sí sale.

**Se fueron dos, los dos por lo mismo:** prometían avisar de algo que el sistema no tiene,
así que el correo no habría salido nunca. «Nuevas reseñas» se quitó en `v1.7.2` —ninguna de
las once tablas guarda calificaciones de clientes— y «Novedades del sistema» en `v3.15.0`,
porque nada guarda ni redacta anuncios: enviarlo habría pedido un redactor en la
administración y un registro de lo enviado, una funcionalidad entera que nadie pidió.
Ofrecer avisar de lo que el sistema no puede detectar es peor que no ofrecerlo, porque
quien lo deja encendido se queda esperando.

**Queda el resumen de actividad, y se envía de verdad** desde `v3.15.0`. Lo manda la tarea
`npm run avisos:semanal` del backend, con los escaneos, las visitas, las pulsaciones y los
enlaces más pulsados de los últimos siete días. Si durante la semana no hubo ni un escaneo,
no se escribe: un correo que dice «cero» es la razón más común por la que alguien apaga los
avisos.

Para que salga en producción hacen falta dos cosas, y si falta alguna se nota:

- **Una entrada en el Programador de tareas de Windows**, los lunes, que ejecute
  `node src/tareas/resumen-semanal.js` con «Iniciar en» apuntando a `backend`. Relanzarla no
  manda nada dos veces: la tabla `aviso_enviado` lo impide, y cualquier ejecución de la
  misma semana cae en el mismo periodo.
- **`SMTP_HOST`, `SMTP_USER` y `SMTP_PASS` en el `.env`.** Sin ellos la tarea falla con un
  mensaje que lo dice, en lugar de callarse. En desarrollo no hacen falta: el mensaje va a
  Ethereal, que no lo entrega a nadie y lo publica en una URL que la tarea imprime.

### Versiones publicadas

| Etiqueta | Contenido |
|---|---|
| `v0.1.0` | Repositorio, estructura del proyecto y esquema de base de datos |
| `v0.2.0` | Proyecto Node, estructura del backend y servidor Express con `/api/health` |
| `v0.3.0` | `POST /api/usuarios` con arquitectura por capas |
| `v0.4.0` | CRUD completo del módulo Usuarios y colección de Postman |
| `v0.5.0` | Autenticación con JWT, autorización por roles y registro público |
| `v0.6.0` | Recuperación de contraseña (RF-03) y límite de intentos de inicio de sesión (RN-03) |
| `v0.7.0` | Cierre de sesión (RF-02) y envío del enlace de recuperación por correo (RF-03) |
| `v0.8.0` | Frontend conectado a la API: los RF-01 a RF-03 funcionan desde las pantallas |
| `v0.9.0` | Cambio de contraseña propio y cierre de todas las sesiones al cambiarla |
| `v1.0.0` | Eliminación de la cuenta propia. Módulo 1 completo |
| `v1.1.0` | Módulo 2: perfil empresarial, con validación de campos y URL |
| `v1.2.0` | Módulo 3: enlaces, textos y botones del perfil, con secciones y orden |
| `v1.3.0` | Reordenar el contenido arrastrando o con el teclado |
| `v1.4.0` | Módulo 4: código QR por perfil y descarga en PNG, SVG y PDF |
| `v1.5.0` | Módulo 5: vista pública en `/p/{slug}`. Flujo principal completo |
| `v1.5.1` | La pantalla del menú también consume la API, en lugar de datos de ejemplo |
| `v1.5.2` | Se muestra el logo del negocio, y el service worker deja de guardar la API |
| `v1.6.0` | Módulo 6: escaneos, visitas y clics reales en el panel |
| `v1.6.1` | El panel muestra los enlaces más pulsados |
| `v1.7.0` | Módulo 7: datos personales, avisos de la cuenta y tema del negocio |
| `v1.7.1` | El selector de color ya no reemplaza el perfil: `PATCH /perfiles/me/tema` |
| `v1.7.2` | Fuera el aviso de reseñas, que prometía algo inexistente. Módulo 7 cerrado |
| `v1.8.0` | RN del último bloque activo: no se vacía un perfil que ya tiene código QR |
| `v1.9.0` | Pruebas automaticas del backend con Jest y Supertest, y los cuatro defectos que encontraron |
| `v1.9.1` | Se cierra la puerta trasera del código QR: no se enciende sobre un perfil vacío |
| `v2.0.0` | Módulo 8: administración de usuarios, su actividad y el reporte en CSV. Los 15 RF |
| `v2.0.1` | Dos endpoints que no tenían pantalla: retirar la página y el detalle de una cuenta |
| `v2.0.2` | La vista previa de `/p/{slug}` la arma el servidor con los datos de cada negocio |
| `v2.0.3` | Fuera las cifras y el testimonio inventados de la pantalla de inicio de sesión |
| `v2.0.4` | La atribución del proyecto va con las iniciales del autor |

## API disponible

Base: `http://localhost:3000/api`

| Método | Endpoint | Acceso | Operación |
|---|---|---|---|
| GET | `/health` | Público | Comprobación del servidor |
| GET | `/publico/:slug` | Público | Perfil y contenido visible (lo que ve quien escanea) |
| POST | `/publico/:slug/eventos` | Público | Registra un escaneo, una visita o un clic |
| POST | `/auth/registro` | Público | Registro de una empresa (rol forzado a `empresa`) |
| POST | `/auth/login` | Público | Iniciar sesión y obtener el JWT |
| POST | `/auth/logout` | Autenticado | Cerrar la sesión actual |
| POST | `/auth/recuperar-contrasena` | Público | Solicitar el enlace de recuperación |
| GET | `/auth/restablecer/:token` | Público | Comprobar que el enlace siga siendo válido |
| POST | `/auth/restablecer-contrasena` | Público | Definir la nueva contraseña |
| GET | `/usuarios/me` | Autenticado | Consultar el perfil propio |
| PUT | `/usuarios/me` | Autenticado | Actualizar los datos personales |
| GET | `/usuarios/me/preferencias` | Autenticado | Consultar el aviso de la cuenta |
| PUT | `/usuarios/me/preferencias` | Autenticado | Guardar el aviso de la cuenta |
| PUT | `/usuarios/me/contrasena` | Autenticado | Cambiar la contraseña propia |
| DELETE | `/usuarios/me` | Autenticado | Eliminar la cuenta propia |
| GET | `/perfiles/me` | Autenticado | Consultar el perfil empresarial |
| PUT | `/perfiles/me` | Autenticado | Crear o actualizar el perfil empresarial |
| PATCH | `/perfiles/me/tema` | Autenticado | Cambiar solo el color de marca |
| GET | `/contenido` | Autenticado | Listar el contenido del perfil |
| GET | `/contenido/categorias` | Autenticado | Categorías disponibles (las 8 del RF-05) |
| POST | `/contenido` | Autenticado | Agregar un enlace, texto o botón |
| PUT | `/contenido/orden` | Autenticado | Reordenar una sección |
| PUT | `/contenido/:id` | Autenticado | Editar un bloque |
| PATCH | `/contenido/:id/estado` | Autenticado | Activar o desactivar un bloque |
| DELETE | `/contenido/:id` | Autenticado | Eliminar un bloque |
| GET | `/qr` | Autenticado | Consultar el código QR del perfil |
| POST | `/qr` | Autenticado | Generar el código QR |
| GET | `/qr/imagen` | Autenticado | Descargar el código en PNG, SVG o PDF |
| PATCH | `/qr/estado` | Autenticado | Activar o desactivar el código |
| GET | `/estadisticas` | Autenticado | Escaneos, visitas, clics y serie diaria |
| GET | `/admin/resumen` | Administrador | Cuántas cuentas hay y en qué estado |
| GET | `/admin/usuarios` | Administrador | Lista de cuentas con su actividad |
| GET | `/admin/usuarios/{id}` | Administrador | Detalle de una cuenta |
| GET | `/admin/reportes/usuarios` | Administrador | Reporte de actividad en CSV |
| POST | `/usuarios` | Administrador | Crear usuario con cualquier rol |
| GET | `/usuarios` | Administrador | Listar usuarios activos |
| GET | `/usuarios/:idUsuario` | Administrador | Consultar un usuario |
| PUT | `/usuarios/:idUsuario` | Administrador | Actualizar nombre, correo y rol |
| PATCH | `/usuarios/:idUsuario/estado` | Administrador | Activar o restringir la cuenta |
| DELETE | `/usuarios/:idUsuario` | Administrador | Eliminación lógica |

El detalle de cada endpoint, con sus cuerpos y códigos de respuesta, está en [`docs/api.md`](docs/api.md).

Las pruebas están en `docs/postman/QR-Empresarial-Usuarios.postman_collection.json`: 232 peticiones organizadas por guía, con verificación automática del código de respuesta. Se importan en Postman y se ejecutan con **Run collection**; los dos inicios de sesión de la primera carpeta guardan los tokens que usan las demás.

### Cómo consume la API el frontend

Las pantallas no llaman a `fetch` por su cuenta. Todo pasa por
[`frontend/js/api.js`](frontend/js/api.js), que concentra cuatro cosas:

- **La dirección de la API.** Si la página se sirve desde el puerto 3000 usa una
  ruta relativa; si se sirve desde otro puerto (`http-server` en el 4173, Live
  Server en el 5500) apunta al backend. Se puede fijar a mano con
  `window.QR_API_URL`.
- **La sesión.** El token y los datos de la cuenta van a `localStorage` si se
  marcó «Mantenerme conectado», y a `sessionStorage` si no, que se borra al
  cerrar la pestaña.
- **El token.** Se adjunta como `Authorization: Bearer` en las peticiones que lo
  necesitan.
- **Los errores.** Llegan como un `ErrorApi` con el código HTTP, de modo que la
  pantalla distingue un 401 de un 409 sin leer el texto del mensaje. Cuando no
  hay respuesta —servidor apagado— el código es 0 y se avisa en pantalla en
  lugar de quedarse callado.

Las pantallas privadas cargan además
[`frontend/js/guardia.js`](frontend/js/guardia.js), que hace dos comprobaciones
distintas: sin token guardado sale de inmediato, y con token pregunta al
servidor, porque el navegador no se entera si la cuenta fue restringida, si el
token venció o si se cerró la sesión desde otro dispositivo. Un 401 en cualquier
petición borra la sesión y devuelve al login con el aviso correspondiente.

| Pantalla | Qué consume |
|---|---|
| `login.html` | `POST /auth/login` |
| `register.html` | `POST /auth/registro` y después `POST /auth/login` |
| `forgot-password.html` | `POST /auth/recuperar-contrasena` |
| `restablecer.html` | `GET /auth/restablecer/:token` y `POST /auth/restablecer-contrasena` |
| `dashboard`, `contenido`, `qr`, `configuracion` | `GET /usuarios/me` y `POST /auth/logout` |
| `dashboard.html` | además `GET /estadisticas` |
| `configuracion.html` | además `PUT /usuarios/me`, `GET/PUT /usuarios/me/preferencias`, `PUT /usuarios/me/contrasena`, `DELETE /usuarios/me` y `PUT /perfiles/me` |
| Selector de color (barra lateral) | `PATCH /perfiles/me/tema` |
| `admin.html` | `GET /admin/resumen`, `GET /admin/usuarios`, `GET /admin/usuarios/{id}`, `GET /admin/reportes/usuarios`, y `PATCH /usuarios/{id}/estado` y `DELETE /usuarios/{id}` para el RF-14 |
| Toda pantalla privada | `GET /perfiles/me` al cargar, para traer los datos del negocio |
| `contenido.html` | `GET/POST/PUT/PATCH/DELETE /contenido`, `GET /contenido/categorias` y `PUT /contenido/orden` |
| `qr.html` | `GET/POST /qr`, `GET /qr/imagen` y `PATCH /qr/estado` para publicar o retirar la página |
| `public.html` | `GET /publico/:slug` y `POST /publico/:slug/eventos`, sin token |
| `menu.html` | `GET /publico/:slug`, sin token (la sección «menu» del perfil) |

Los datos del negocio ya vienen del servidor: `js/guardia.js` consulta
`GET /perfiles/me` al abrir cualquier pantalla privada y los deja en el almacén
local, que pasó de ser la fuente de verdad a ser una caché. Así el dashboard, el
código QR y la barra lateral siguieron funcionando sin cambios.

La vista pública se sirve en `/p/{slug}`, que es la dirección que llevan
codificada los códigos QR, y pide los datos a `GET /api/publico/:slug` sin token.
El color, el tamaño y el formato elegidos en la pantalla del código QR sí siguen
en `localStorage`, y ahí se quedan: son preferencias de quien mira esa pantalla,
no datos del negocio. Y
los seis endpoints de administración de usuarios no tienen pantalla: son el
módulo 8 (RF-13 a RF-15).

### Seguridad

- Las contraseñas se guardan cifradas con bcrypt (10 rondas) y nunca viajan en las respuestas.
- El token JWT contiene el `id` y el `rol`, se firma con `JWT_SECRET` y vence a las 2 horas.
- En cada petición protegida se consulta el estado de la cuenta: si fue restringida o eliminada, el token deja de servir de inmediato.
- El registro público siempre asigna el rol `empresa`; crear administradores es exclusivo de `POST /api/usuarios`.

## Stack tecnológico

| Capa | Tecnología | Estado |
|---|---|---|
| Backend | Node.js 22 LTS + Express 5 | En uso |
| Base de datos | MySQL 8.0 con `mysql2` y consultas parametrizadas | En uso |
| Frontend | HTML5, CSS3 y JavaScript ES2022, sin framework (PWA) | En uso |
| Frontend (segundo cliente) | React 19 + Vite 8 + React Router 7, en `frontend-react/` | En construcción |
| Seguridad | `bcrypt` (contraseñas) | En uso |
| Seguridad | `jsonwebtoken` (JWT y middlewares de rol) | En uso |
| Seguridad | `express-rate-limit` (límite de intentos, RN-03) | En uso |
| Seguridad | `cors` (origen de las peticiones del frontend) | En uso |
| Seguridad | `helmet` y `zod` | Previsto |
| Correo | `nodemailer`; cuenta de prueba de Ethereal en desarrollo | En uso |
| QR | `qrcode` (servidor, descargas) y `qrcode.min.js` (navegador, vista previa) | En uso |
| PDF | `pdfkit`, para la descarga del código en PDF (RF-08) | En uso |
| Gráficos | `chart.js` | En uso |
| Pruebas | Postman (250 peticiones), Jest + Supertest (428), Vitest (573) y Playwright + axe-core (396 del frontend original y 335 del de React) | En uso |
| Calidad | ESLint, Prettier, EditorConfig, Lighthouse | Previsto |
| Versionamiento | Git + GitHub | En uso |
| Despliegue | Ubuntu Server 24.04, Nginx, PM2, Let's Encrypt (SSL) | Previsto |

**¿Por qué este stack?** Un solo lenguaje (JavaScript) en frontend, backend y pruebas. Además, reutiliza el esquema MySQL que ya existe y el frontend que ya está construido, y encaja con el diagrama de despliegue en VPS.

## Módulos y orden de desarrollo

| Sprint | Fechas (2026) | Módulo | Requisitos | Estado |
|---|---|---|---|---|
| 0 | 22/09 – 28/09 | Configuración: repositorio, Express base, conexión MySQL, migraciones | — | Terminado |
| 1 | 29/09 – 05/10 | M1. Usuarios y cuentas (CRUD que usará el módulo 8) | RF-01 | Terminado |
| 1 | 06/10 – 13/10 | M1. Autenticación, registro público, cierre de sesión, recuperación y cambio de contraseña | RF-01, RF-02, RF-03 | Terminado |
| 2 | 14/10 – 20/10 | M2. Perfil empresarial | RF-04, RF-10 | Terminado |
| 3 | 20/10 – 26/10 | M3. Gestión de contenido (enlaces, textos, botones) | RF-05, RF-06 | Terminado |
| 4 | 27/10 – 02/11 | M4. Código QR dinámico + M5. Vista pública | RF-07, RF-08, RF-09 | Terminado |
| 5 | 03/11 – 09/11 | M6. Estadísticas + M7. Configuración | RF-11, RF-12 | Terminado |
| 6 | 10/11 – 16/11 | M8. Administración | RF-13 a RF-15 | Terminado |
| 7 | 17/11 – 23/11 | Pruebas de integración, aceptación y seguridad | Todos | Adelantado: 130 pruebas de API con Jest + Supertest desde `v1.9.0` |
| 8 | 24/11 – 18/12 | Despliegue, manuales y cierre | — | Pendiente |

El orden sigue las dependencias entre módulos (usuario → perfil → contenido → QR). Así, el flujo principal queda completo al final del sprint 4.

El CRUD de usuarios del sprint 1 resultó ser la mitad del módulo 8: el RF-14 —restringir y eliminar— ya estaba resuelto por `PATCH /api/usuarios/:id/estado` y `DELETE /api/usuarios/:id`, con sus reglas y sus pruebas. El módulo 8 agregó lo que faltaba: la actividad de cada cuenta (RF-13), la pantalla que lo muestra y el reporte descargable (RF-15).

### Reglas de negocio aplicadas

- **RN-01** El correo es único entre las cuentas activas.
- **RN-02** La contraseña tiene mínimo 8 caracteres, con mayúscula, número y símbolo, y se guarda cifrada con bcrypt (10 rondas).
- **RN-03** El inicio de sesión se bloquea 15 minutos tras 5 intentos fallidos desde la misma IP; los inicios correctos no gastan cupo. La solicitud de recuperación lleva su propio contador (10 por 15 minutos, contando todas), para que agotar uno no inhabilite el otro.
- **El logo del negocio se muestra** en la vista pública y en la barra lateral del panel. Si no hay logo, o si la dirección deja de servir, se usa el dibujo genérico o las iniciales: la imagen la escribe una persona y puede caducar.
- **El service worker no guarda las respuestas de la API.** Solo las pantallas. Son datos de una cuenta concreta, y en un equipo compartido sin conexión la caché habría devuelto los de quien usó el navegador antes.
- **Ninguna pantalla afirma cifras que nadie calcula.** La de inicio de sesión traía «1,200+ empresas activas», «4.8M escaneos este mes» y «99.9% tiempo en línea» escritas a mano, y un testimonio firmado por una persona que no existe. En su lugar hay tres capacidades reales del sistema. Es la misma regla que quitó la calificación inventada de la vista pública: si no se mide, no se afirma.
- **Ninguna pantalla pública muestra datos de ejemplo.** La del menú mostraba los platos y precios de un negocio de muestra a cualquier visitante; ahora enseña los bloques que el negocio publicó en la sección «menu» de su panel, y su botón se oculta si esa sección está vacía.
- **El tema de color es del negocio, no de quien lo mira.** Vive en el perfil empresarial y la vista pública lo aplica, así que quien escanea el código ve los colores que eligió el negocio. Antes se guardaba solo en el navegador, de modo que ese color no llegaba nunca a un visitante. Esto fue cierto del frontend original desde `v1.7.0`, y **del de React solo desde `v3.5.0`**: hasta entonces su selector guardaba el color y ninguna pantalla lo pintaba, con el servidor publicando ya esa versión. Lo dice aquí porque estaba escrito como hecho cuando no lo era en lo que se servía.
- **Para cambiar el correo hay que confirmar la contraseña**, y para cambiar el nombre no. El correo es el identificador con el que se inicia sesión y al que llega el enlace de recuperación: quien se hiciera con una sesión abierta podría cambiarlo y después apropiarse de la cuenta.
- **Un escaneo se distingue de una visita directa.** La imagen del código lleva `?qr=1` y el enlace que se comparte no, así que la vista pública sabe por dónde llegó la persona. Son dos de las tres medidas del RF-11; la tercera son los clics en enlaces.
- **Las estadísticas no identifican a quien visita.** No se guarda ni la IP ni nada parecido, así que se cuentan visitas, no visitantes únicos. El RF-11 pide «visitas al perfil».
- **La vista previa del enlace la arma el servidor.** `<title>`, Open Graph, Twitter Card y Schema.org se generan en `/p/{slug}` con los datos de ese negocio. No sirve hacerlo con JavaScript: los robots que las leen —WhatsApp, Telegram, Google— no lo ejecutan. Mientras estuvieron escritas a mano, cualquier negocio que compartiera su enlace mostraba la vista previa del negocio de ejemplo, y el bloque de datos estructurados declaraba 4,6 estrellas con 215 reseñas que nadie había dejado. Ahora no se declara ninguna calificación: el sistema no tiene reseñas.
- **La vista pública se apaga, no se borra.** Deja de responder si el código QR fue desactivado o si la cuenta dueña está restringida, y en los tres casos —incluido el perfil inexistente— devuelve lo mismo: decir «existe pero está suspendido» no es asunto de quien escanea.
- **Un código QR por perfil, y no se regenera.** La base lo garantiza con un `UNIQUE` sobre `id_perfil` (RF-07). Pedirlo otra vez devuelve el mismo: cambiar su dirección invalidaría los códigos ya impresos.
- **No se genera un código para un perfil vacío.** Hace falta al menos un bloque de contenido activo. Un código que lleva a una página en blanco es peor que no tener código: quien lo escanea se queda sin saber si el negocio existe.
- **El dueño puede retirar su página.** La tarjeta «Visibilidad» de la pantalla del código apaga y enciende la vista pública. El código no se borra: al volver a publicarlo sigue siendo el mismo, así que los que ya se repartieron funcionan otra vez. Hasta `v2.0.1` el endpoint existía sin pantalla y no había forma de hacerlo.
- **Y tampoco se enciende un código sobre un perfil vacío.** Son tres puertas al mismo sitio —generar el código, quitar el contenido y encenderlo— y las tres están vigiladas. Vigilar solo las dos primeras dejaba una puerta trasera: apagar el código sí se permite, así que apagar → vaciar → encender dejaba el perfil en blanco con el código funcionando. Se comprobó contra el servidor que ocurría (`v1.9.1`).
- **Y tampoco se deja vacío un perfil que ya tiene código.** No se puede quitar el último bloque activo —ni borrándolo ni desactivándolo, que dejan el perfil igual de vacío— mientras el código esté encendido. Sin esto, la regla anterior duraba lo que tardara el dueño en borrar su último enlace: se vigilaba la puerta de entrada y no la de salida, y el código ya impreso seguía llevando a una página en blanco. Para vaciar el perfil a propósito hay que apagar el código primero.
- **El contenido se reordena arrastrando o con el teclado.** El asa de cada bloque es un botón enfocable: con las flechas arriba y abajo también se mueve. Arrastrar es cómodo con el ratón e imposible sin él, así que ofrecer solo esa vía dejaría fuera a quien no pueda usarlo.
- **Desactivar no es borrar.** Un bloque de contenido inactivo sigue en el panel y deja de aparecer en la vista pública (RF-06). Sirve para una promoción que vuelve cada temporada, sin volver a escribirla.
- **Los enlaces solo admiten `http` y `https`.** Un `javascript:` guardado como enlace acabaría ejecutándose en la vista pública. El WhatsApp es la excepción: acepta un teléfono y se guarda convertido en `https://wa.me/<dígitos>`.
- **RN-04** El enlace de recuperación sirve una sola vez y expira en 30 minutos. En la base solo se guarda su hash SHA-256: aunque alguien leyera la tabla, no podría reconstruir el enlace.
- **Cambio de contraseña:** al restablecerla o cambiarla se cierran todas las sesiones de la cuenta. Quien recupera su cuenta suele hacerlo porque perdió el control de ella, así que las sesiones abiertas antes del cambio dejan de servir. Al cambiarla desde Configuración se devuelve un token nuevo, para no echar de la pantalla a quien la cambió.
- **RN-22** El módulo de administración es exclusivo del rol `administrador`; los demás reciben 403. El guardia se monta sobre el router entero y no ruta por ruta, para que una ruta nueva nazca protegida en lugar de quedar abierta si alguien olvida añadirle el middleware. La pantalla comprueba el rol por su cuenta y el enlace del menú solo aparece para quien puede usarlo: esconderlo no protege nada, pero enseñarle a una empresa un enlace que le va a responder 403 no tiene sentido.
- **El último acceso se anota al iniciar sesión**, no al intentarlo. Contar un intento fallido haría parecer activa una cuenta que alguien está intentando forzar. Es `NULL` mientras la cuenta no haya entrado nunca, y eso ya es información: una cuenta registrada que jamás volvió.
- **RN-23** Una cuenta puede quedar `activo` o `restringido`; una restringida no puede iniciar sesión ni seguir usando tokens emitidos antes.
- **Eliminación lógica:** al borrar un usuario se marca `deleted_at` y su correo se prefija con `eliminado_<id>_`, para liberar la dirección sin perder el historial ni romper las claves foráneas. La puede pedir el administrador o el propio dueño de la cuenta, confirmando su contraseña. Un administrador no puede eliminarse a sí mismo **ni restringirse**: si fuera el único, nadie podría volver a administrar el sistema. Tiene que pedírselo a otro administrador. Esta regla figuraba aquí y **no estaba en el código**; la encontraron las pruebas automáticas del backend en `v1.9.0`.

- **Un perfil por cuenta.** La columna `id_usuario` de `perfil_empresarial` es única, y de eso depende el RF-07: un código QR por perfil.
- **La dirección pública no cambia.** El `slug` se fija al crear el perfil y no sigue al nombre del negocio. Si cambiara, los códigos QR ya impresos dejarían de funcionar, que es justo lo que el RF-09 debe evitar.
- **RF-10** Antes de guardar se exige el nombre del negocio y se valida el formato del correo de contacto, del usuario de Instagram y de la URL de la imagen. De las URL solo se aceptan `http` y `https`: un enlace `javascript:` en la vista pública sería un agujero de seguridad.

### Reglas previstas

Ninguna pendiente de las que tenía este apartado. Las cuatro que figuraban aquí —un QR por
perfil, URL fija `/p/{slug}`, generarlo solo con contenido activo y no poder quitar el último
bloque— están arriba, en las aplicadas. Las tres primeras ya lo estaban y este apartado se
había quedado sin actualizar; la cuarta se implementó en `v1.8.0`.

## Base de datos

Esquema `qr_empresarial` con 11 tablas: `usuario`, `perfil_empresarial`, `codigo_qr`, `enlace`, `elemento`, `categoria_enlace`, `categoria_elemento`, `evento`, `token_recuperacion`, `sesion_revocada` y `preferencia_usuario`.

| Migración | Cambio |
|---|---|
| `001-agregar-rol-slug-evento.sql` | Campos `rol` y `estado` en `usuario`, `slug` en `perfil_empresarial` y tabla `evento` |
| `002-renombrar-columna-contrasena.sql` | `contraseña` → `contrasena`, para evitar caracteres no ASCII en el código |
| `003-agregar-deleted-at-usuario.sql` | Columna `deleted_at` y valor por defecto para `fecha_registro` |
| `004-crear-token-recuperacion.sql` | Tabla `token_recuperacion` para el enlace de recuperación (RF-03) |
| `005-crear-sesion-revocada.sql` | Tabla `sesion_revocada`, que permite cerrar sesión en el servidor (RF-02) |
| `006-agregar-sesiones-validas-desde.sql` | Columna `sesiones_validas_desde` en `usuario`, para cerrar todas las sesiones de una cuenta de una vez |
| `007-ampliar-perfil-empresarial.sql` | Seis campos más en `perfil_empresarial`, fechas automáticas y un perfil único por cuenta |
| `008-ampliar-contenido.sql` | Secciones y título en el contenido, y las tres categorías de enlace que faltaban del RF-05 |
| `009-corregir-fechas-codigo-qr.sql` | Fechas automáticas y estado por defecto en `codigo_qr` |
| `010-preparar-eventos.sql` | Fecha automática e índices en `evento`, para las estadísticas |
| `011-tema-y-preferencias.sql` | Columna `tema` en `perfil_empresarial` y tabla `preferencia_usuario` |
| `012-quitar-aviso-resenas.sql` | Se quita `aviso_resenas`: el sistema no tiene reseñas |
| `013-sembrar-categorias.sql` | Las ocho categorías de enlace y las cinco de elemento, que no estaban versionadas |
| `014-ultimo-acceso.sql` | Columna `ultimo_acceso` en `usuario`, para la actividad del RF-13 |

## El segundo frontend, en React

[`frontend-react/`](frontend-react) es un **segundo cliente de la misma API**,
construido con React 19 y Vite 8 para las Guías Frontend N.º 1 y N.º 2 del
programa. Cubre los ocho módulos en dieciséis pantallas y consume 39 de los 40
endpoints, con pruebas propias en dos niveles: **573 en jsdom** (Vitest y
Testing Library) y **335 en un navegador de verdad** (Playwright), estas
ultimas solo para lo que jsdom no puede contestar.

**Es el que publica el servidor desde `v3.3.0.`** Los dos siguen en el
repositorio y ninguno modifica al otro; cuál se sirve lo decide la variable
`FRONTEND` del backend:

| `FRONTEND` | Qué se publica en `http://localhost:3000` |
|---|---|
| `react` (por defecto) | `frontend-react/dist` — hay que compilarlo antes |
| `clasico` | `frontend/` — el original, **congelado**; ver abajo |

> **El original está congelado desde `v3.17.1`, y los dos ya no son equivalentes.**
> Se conserva porque es la implementación de referencia de los módulos 1 a 8 y porque
> sus 396 pruebas de Playwright siguen pasando, no porque siga al día. Las mejoras que
> entraron después solo están en React, y una de ellas importa si alguien lo pusiera a
> servir: **cuando la sesión se termina sola, el original se queda en pie.** No lleva el
> manejo del 401 marcado con `codigo: "sesion"` que se añadió en `v3.16.0`, así que
> quien lleve dos horas con una pestaña abierta se queda en una pantalla muerta en lugar
> de volver al inicio de sesión. Se decidió no arreglarlo: arreglar dos veces cada cosa
> en el cliente que no se usa es tiempo que no mejora el producto. Se deja dicho para que
> nadie lo descubra sirviéndolo.

Publicar React obliga a tres cosas que no hacían falta con el original, y que
son las que de verdad distinguen servir una aplicación de una sola página:

- **El reenvío de rutas.** `/perfil` o `/contenido` no son archivos: los
  resuelve el enrutador en el navegador. Sin reenviarlas al `index.html`,
  funcionan al navegar y dan 404 al recargar, que es el fallo más fácil de
  dejar pasar. Solo se reenvían las peticiones `GET` sin extensión: a un POST
  a una ruta que no existe hay que decirle que no existe, y a un `.js` que
  falta, también.
- **Las etiquetas de vista previa.** `/p/:slug` sigue armándolas en el
  servidor, porque los robots que las leen —WhatsApp, Telegram, Google— no
  ejecutan JavaScript. Con React importa más que antes: la pantalla se dibuja
  entera en el navegador, así que sin esto no habría nada que leer. El
  `index.html` de React lleva las mismas marcas `METADATOS` que `public.html`.
- **El enlace del correo de recuperación.** React no sirve archivos `.html`,
  así que apunta a `/restablecer` y no a `/restablecer.html`. Esa dirección
  sale de [`src/config/frontend.js`](backend/src/config/frontend.js) para que
  no se quede desfasada al cambiar la variable.

Las 396 pruebas de Playwright del frontend original **siguen pasando igual**:
levantan su propio servidor en el puerto 4173 y no dependen de esto.

Su propio [README](frontend-react/README.md) explica cómo levantarlo, sus
pruebas y qué hubo que adaptar del ejemplo de la guía.

## Prueba de concepto: previsión de actividad

En `poc-prevision/` hay un **componente independiente** que no forma parte de la
aplicación y no la modifica. Explora si con los datos que el sistema ya registra
—cada escaneo, visita y clic, en la tabla `evento`— se puede estimar la
actividad de la próxima semana de un negocio.

| | |
|---|---|
| Línea base (repetir la semana anterior) | MAE 1,68 |
| Modelo (día de la semana + tendencia) | MAE **1,40** |
| Mejora | **16,6 %**, sobre un criterio del 15 % fijado de antemano |

**Y hoy no se puede aplicar**, lo que también es un resultado. El modelo necesita
ocho semanas de historia por perfil y ninguno llega: el que más tiene acumula
dos. Además esos eventos vienen del desarrollo y de ensayos, no de gente
escaneando un código real, así que el reloj no ha empezado a correr. Por eso el
modelo se valida sobre una serie simulada, declarada como tal.

Se ejecuta en Google Colab, sin instalar nada:

```bash
# opcional, para la parte con datos reales
node poc-prevision/exportar-eventos.mjs
```

El detalle —cómo ejecutarlo, qué demuestra, qué no, las limitaciones y cómo se
integraría si se adoptara— está en [`poc-prevision/README.md`](poc-prevision/README.md).

## Estructura de carpetas

```text
qr-empresarial/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.js          # pool de conexiones a MySQL
│   │   │   └── frontend.js          # cual de los dos clientes se publica
│   │   ├── middlewares/
│   │   │   ├── error.middleware.js  # manejo centralizado de errores
│   │   │   ├── auth.middleware.js   # verifica el token JWT; marca sus 401 con codigo
│   │   │   ├── rol.middleware.js    # autorizacion por rol
│   │   │   └── limite.middleware.js # limite de intentos (RN-03)
│   │   ├── modules/                 # cada uno: route, validator, controller, service, repository
│   │   │   ├── usuarios/            # M1  RF-01, y las preferencias del RF-12
│   │   │   ├── auth/                # M1  RF-02, RF-03, y el cambio de contraseña del RF-12
│   │   │   ├── perfiles/            # M2  RF-04, RF-10, y el color de marca del RF-12
│   │   │   ├── contenido/           # M3  RF-05, RF-06
│   │   │   ├── qr/                  # M4  RF-07, RF-08
│   │   │   ├── publico/             # M5  RF-09 (sin validator: no recibe cuerpo)
│   │   │   ├── estadisticas/        # M6  RF-11
│   │   │   ├── admin/               # M8  RF-13 a RF-15
│   │   │   └── avisos/              # el resumen semanal (solo service y repository:
│   │   │                           #   no tiene rutas, lo llama una tarea)
│   │   ├── tareas/
│   │   │   └── resumen-semanal.js   # lo lanza el Programador de tareas, no Express
│   │   ├── utils/
│   │   │   └── correo.js            # envio de correo con nodemailer
│   │   ├── app.js                   # configuración de Express
│   │   └── server.js                # arranque del servidor
│   ├── tests/                       # Jest + Supertest, con su propio README
│   ├── jest.config.js
│   ├── .env                         # no se versiona
│   ├── .env.example
│   └── package.json
├── frontend/                        # HTML, css/, js/, js/vendor/, assets/, tests/ (Playwright)
│   ├── js/api.js                    # cliente de la API y manejo de la sesion
│   ├── js/guardia.js                # protege las pantallas privadas
│   └── restablecer.html             # pantalla del enlace de recuperacion
├── frontend-react/                  # EL QUE PUBLICA EL SERVIDOR desde v3.3.0
│   ├── src/                         # components/, pages/, services/, context/,
│   │                                #   hooks/, styles/, assets/, pruebas/
│   └── pruebas-e2e/                 # Playwright, con su propio README
├── poc-prevision/                   # prueba de concepto, componente aparte
│   ├── prevision-prueba-de-concepto.ipynb   # se ejecuta en Google Colab
│   ├── exportar-eventos.mjs        # vuelca la tabla evento a CSV
│   └── README.md
├── database/
│   ├── schema.sql
│   ├── seed.sql
│   └── migrations/
├── docs/
│   ├── api.md
│   ├── control-versiones.md
│   └── postman/                     # colección de pruebas
├── .editorconfig
├── .gitignore
└── README.md
```

Cada módulo agrupa sus cinco capas en una carpeta propia:

```text
Route → Validator → Controller → Service → Repository → MySQL
```

- **Route:** a qué endpoint llega la petición y en qué orden se ejecutan los validadores.
- **Validator:** formato de los datos; no consulta la base.
- **Controller:** recibe la petición y arma la respuesta; sin reglas ni SQL.
- **Service:** reglas de negocio; no conoce `req` ni `res`.
- **Repository:** única capa con consultas SQL.

### Por qué el módulo 7 no tiene carpeta

Son nueve carpetas para ocho módulos, y el que falta es el **M7, Configuración**. No
está sin hacer —está terminado desde `v1.7.2`—: está **repartido**, porque lo que el
RF-12 pide son tres cosas que pertenecen a tres sitios distintos.

| Lo que pide el RF-12 | Dónde vive | Por qué ahí |
|---|---|---|
| Datos de la cuenta y el aviso por correo | `usuarios/` | son de la cuenta, en `usuario` y `preferencia_usuario` |
| Cambiar la contraseña | `auth/` | es autenticación: cierra las demás sesiones |
| El color de marca | `perfiles/` | es del **negocio**, no de la cuenta, y la vista pública lo aplica |

Había una carpeta `configuracion/` vacía, con un `.gitkeep` que decía «se elimina al
agregar sus archivos». Nunca se agregaron, y este mismo árbol la etiquetaba como
**`# pendiente`** —igual que a `admin/`, que llevaba terminado desde `v2.0.1` con sus
cinco archivos—. Quien leyera el árbol en lugar de la tabla de módulos concluía que
faltaban dos módulos de ocho.

Es el mismo defecto que el proyecto lleva corrigiendo en las pantallas, solo que en la
documentación: algo que parece existir y no existe, o que parece faltar y no falta. La
carpeta se borró y las etiquetas se corrigieron.

## Estándares de codificación

| Elemento | Convención | Ejemplo |
|---|---|---|
| Variables | camelCase | `nombreNegocio` |
| Booleanos | prefijo `es` / `tiene` / `puede` | `esActivo`, `tieneQr` |
| Constantes | UPPER_SNAKE_CASE | `ROLES_VALIDOS` |
| Clases | PascalCase + sufijo de capa | `PerfilService` |
| Métodos y funciones | camelCase con verbo | `crearUsuario()`, `buscarPorId()` |
| Archivos JS | kebab-case + sufijo de capa | `usuario.service.js` |
| Tablas y columnas SQL | snake_case singular | `perfil_empresarial.id_perfil` |
| Rutas API | kebab-case, plural | `/api/usuarios/:idUsuario/estado` |
| CSS / HTML | kebab-case | `.qr-card`, `#qr-canvas`, `--color-primary` |

- **Formato:** 2 espacios, comillas dobles, punto y coma, líneas de máximo 100 caracteres, UTF-8 con saltos LF. `const` por defecto; `var` no se usa; `async/await` con manejo central de errores.
- **Idioma:** identificadores del dominio y comentarios en español; las librerías conservan sus nombres en inglés.
- **Comentarios:** bloque de encabezado por archivo, JSDoc en funciones públicas, comentarios que explican el *porqué*; pendientes como `// TODO(autor): ...`.
- **Git:** ramas `main` y `feature/<modulo>-<descripcion>`, [Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/), fusión con `--no-ff` y una etiqueta `v0.x.0` por etapa.

## Puesta en marcha

```bash
# 1. Base de datos
#
# La opcion --default-character-set=utf8mb4 no es opcional en Windows: sin
# ella el cliente envia los acentos en la pagina de codigos de la consola y
# las categorias quedan guardadas con basura ("Boton" con tilde se convierte
# en otra cosa). Los archivos ya lo declaran con SET NAMES, asi que esto es
# un segundo cinturon.
mysql -u root -p --default-character-set=utf8mb4 < database/schema.sql

# Las migraciones, en orden. Se listan solas para que este bloque no se
# quede atras cada vez que se agrega una.
for f in database/migrations/*.sql; do
  mysql -u root -p --default-character-set=utf8mb4 qr_empresarial < "$f"
done

# Datos de demostracion: dos cuentas, un perfil con contenido, su codigo QR
# y la actividad de los ultimos siete dias. Sin esto la aplicacion arranca
# vacia y la coleccion de Postman no tiene con que entrar.
mysql -u root -p --default-character-set=utf8mb4 qr_empresarial < database/seed.sql

# 2. Frontend en React, que es el que publica el servidor
cd frontend-react
npm install
cp .env.example .env      # VITE_API_URL ya trae el valor de desarrollo
npm run build             # deja frontend-react/dist, que es lo que se sirve

# 3. Backend
cd ../backend
npm install
cp .env.example .env      # completar DB_PASSWORD y generar JWT_SECRET
npm run dev               # servidor con nodemon en http://localhost:3000

# 4. Comprobación
# GET  http://localhost:3000/api/health  →  {"status":"ok"}
# Abra http://localhost:3000/          →  la aplicación completa
#
# Si el paso 2 se salta, el servidor arranca igual y avisa de que falta
# compilar. Para publicar el frontend original en su lugar: FRONTEND=clasico

# 5. El resumen semanal por correo (opcional; en produccion va los lunes
#    desde el Programador de tareas de Windows)
# (se sigue en backend/, desde el paso 3)
npm run avisos:semanal    # sin SMTP en el .env el mensaje va a Ethereal, que
                          # no lo entrega e imprime una URL para verlo.
                          # Relanzarlo no manda nada dos veces.

# 6. Pruebas automaticas del backend (428, Jest + Supertest)
npm test                  # crea su propia base qr_empresarial_test; no toca la suya

# 7. Pruebas del frontend original (396, Playwright)
cd ../frontend
npm install
npx playwright install chromium
npm test                  # no necesita el backend encendido: simula la API

# 8. Pruebas del frontend en React (573 en jsdom + 335 en Chromium y WebKit)
cd ../frontend-react
npm install
npx playwright install chromium webkit
npm test                  # Vitest
npm run test:e2e          # Playwright: compila y sirve la aplicacion el solo
```

Las pruebas del backend levantan la aplicación de verdad contra una base
`qr_empresarial_test` que recrean en cada ejecución desde `schema.sql` y todas
las migraciones. Eso comprueba de paso que la base se pueda reconstruir desde
el repositorio —que es como se encontró que no se podía—. El detalle está en
[`backend/tests/README.md`](backend/tests/README.md).

**Las cuentas de demostración.** `database/seed.sql` crea dos, las dos con la
contraseña `Clave123*`:

| Correo | Rol | Para qué |
|---|---|---|
| `admin@caferaices.co` | administrador | La pantalla de Administración (RF-13 a RF-15) |
| `contacto@laespiga.co` | empresa | El recorrido completo: perfil, contenido, QR y estadísticas |

La contraseña está en el repositorio a propósito: son cuentas de demostración de un
proyecto formativo, y el archivo lleva el hash que les corresponde. **Antes de desplegar,
cámbielas o elimínelas.** El archivo se puede ejecutar las veces que haga falta: devuelve la
demostración a su estado inicial en lugar de duplicarla.

Los identificadores no se fijan a mano, así que en una instalación nueva serán 1 y 2 y en
una que ya tenga cuentas serán otros. Nada depende de ellos, tampoco la colección de
Postman.

El backend publica también las pantallas, así que **toda la aplicación vive en
`http://localhost:3000`**: no hace falta un segundo servidor. Esto importa para
el RF-03, porque el enlace del correo de recuperación apunta a ese mismo origen.

Si prefiere servir el frontend aparte (Live Server, `http-server`), funciona
igual: `js/api.js` detecta que no está en el puerto 3000 y apunta al backend, y
el backend autoriza esas peticiones por CORS. Para fijar otra dirección de la
API, defina `window.QR_API_URL` antes de cargar `js/api.js`.

Variables de entorno (`backend/.env`): `PORT`, `DB_HOST`, `DB_USER`,
`DB_PASSWORD`, `DB_NAME`, `DB_PORT`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `APP_URL`,
`RECUPERACION_EXPIRA_MINUTOS`, `CORS_ORIGINS` y las `SMTP_*` del envío de
correo. El secreto se genera con el comando que aparece como comentario en
`.env.example`. Sin `SMTP_*`, y fuera de producción, el enlace de recuperación
se envía a una cuenta de prueba de Ethereal y su URL queda en la consola. El
archivo `.env` nunca se versiona; use `.env.example` como plantilla.

## Autor

Jean Carlos Orozco Hernández — SENA, CGMLTI, Bogotá D.C., 2026.
