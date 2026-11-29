# Active Context

## System

GALASH-UPTC web system for academic management, research, and communication.

## Implemented state

- Public `/nosotros` uses eight standalone OnPush components: page, viewport-fitted constellation hero with compact acrostic and contained transparent original emblem, progressive grey-to-white mission/vision carousel, separate objectives, continuous right-to-left gallery of staggered portrait cards with rounded corners, overlaid captions and pause control, transparent original logo with four non-overlapping disciplines, campus location with embedded map and Instagram/Facebook/CvLAC/GrupLAC icons below the official location link, and visual collaboration form. Distinct animated SVG icons accompany mission/vision, objectives and knowledge areas (static under reduced motion). Campus address comes from typed mock location data verified against official UPTC directory. A separate values section awaits user clarification. Numbered subtitles, hero CTA/description/footer, sticky index and reading bar are removed. Constellation draws above the background, with 100 desktop/45 mobile points and continuous movement; fades into the following section. Mission/vision changes after word highlighting finishes, pauses offscreen/hidden and holds selection on keyboard focus. Institutional content remains a delayed typed mock with loading/error/empty states. Backend content, valid official destinations and real collaboration delivery remain pending; no API contract changed.

- Shared KnowledgeGraphComponent now advances satellite force targets around the central node on a 36-second orbital cycle. Labels remain upright and choose their side from current node positions. Reading/focusing or dragging a node stops orbital advancement. Offscreen/hidden graph simulation stops as before. Per the latest user instruction, orbital motion starts automatically without activation controls, independently of OS reduced-motion preference; existing drag, tooltips and semillero transitions are preserved.

- HU-SEM-08 reviews use the API: the seedbed page posts to POST /seedbeds/{id}/reviews and Admin moderates with GET/PATCH /admin/seedbed-reviews (hidden in the leader panel, Admin only). The public review wall was removed: the contract has no endpoint for published reviews.

- “Iniciar sesión” uses the reusable native-button SpecularButtonDirective with configurable light/material inputs, pointer-following highlight and 250px proximity. Shared CSS draws the illuminated border and reflection; the directive itself needs no React/shadcn. The previous periodic sweep is removed. Pointer updates are frame-batched outside Angular, keyboard focus lights the button, and listeners are removed on destroy. Authenticated account controls retain their original style and auth actions are unchanged.

- Home is trying an alternate full-width centered welcome with a reusable standalone GlitchBackgroundComponent. It dynamically loads Three.js to render a shader with perspective grid, abstract waves colored from CSS tokens (Glaucous/link blue via cssColor), RGB separation, subtle grain and occasional horizontal distortions. Text and CTA stay stable above it. Rendering targets 30 fps with accumulated frame timing, an internal buffer capped at 1280×720 pixels (ratio at most 1), cached resizes and asynchronous shader warm-up before the loop, pauses offscreen/when the tab is hidden, starts moving automatically without an activation/pause button even with reduced motion at the user’s explicit request, and releases observers/listeners/GPU resources on destruction. WebGL failure retains a solid blue fallback. The centered group introduction and real seedbed/member/project counts remain below; indicator labels use 16px desktop / 14px mobile. The former static group counter is now Proyectos, counting the visible projects returned by GET /projects (— on loading/error, 00 when empty). The preceding photo-overlay design (90% of available height) is backed up locally for restoration if requested.

- Public `/eventos` is lazy-loaded and linked as “Eventos” from the desktop/mobile header and footer, replacing Noticias. Standalone EventsComponent and reusable EventCardComponent consume the existing published-events service, with Próximos/Anteriores/Todos filters, next-event spotlight, responsive cards, optional images and detail dialog. The agenda remains general; no seedbed association or public cancelled-event visibility is invented. Date counts refresh every minute and the timer is cleared on destruction.

- Admin menu “Eventos” embeds a standalone events editor and API service (M6). It loads real events and detail, filters the four publication states, creates drafts, updates content, and connects publish/hide/cancel actions. Dates are converted between local inputs and RFC3339. The editor uses image URLs; file upload, seedbed assignment and news management remain pending because these services/fields are not registered for M6. Read-only browser verification covered list/detail and filters; write operations remain unverified against the live service.

- The home join-section mosaic displays the supplied `assets/img1.jpeg` group photograph in its large tile and `assets/img2.jpeg` exhibition photograph in the small tile, with responsive cropping and alternative text.

- `/unete` requires a verified backend session before displaying or submitting the form. Its access screen reuses the header Google login and preserves the selected seedbed. Step 1 shows name, document, phone and birth date read-only from `GET /users/me`; only the student code (prefilled, optional), birth place and address are editable. An account missing document, phone or birth date cannot continue until it completes them in the registration drawer (repeats `POST /auth/register`). Changing or closing the session clears the previous account's form data. The admin request detail still shows the personal data returned by M3.

- Data integration with the backend (services listed in `servicios.md`, `Uso` column): `/` loads seedbeds and the member count (`GET /seedbeds`, `GET /members?limit=100`, `100+` when it reaches the limit) plus the project count (`GET /projects`, existing M4 endpoint) only when the dashboard is not `headerOnly`. `/semilleros` uses `GET /seedbeds` (`?id=` is the real id), `/seedbeds/{id}/space`, `/members` and `GET /projects?seedbedId=`. Its public events section now consumes `GET /events`, keeps only `publicado` even for an authenticated Admin, and identifies the list as the group agenda because M6 has no seedbed association. It supports date ordering, scrolling and details including dates, venue, organizer and valid meeting/registration links; loading/error states are independent of seedbed loading. M4 activities are no longer displayed as events. The knowledge graph and the home topics come from `seedbed.topics`. `/unete` sends only `cod` plus the academic fields to `POST /registration-requests` (personal data comes from the account) and shows the id and the `trackingToken` only once, without storing it.

- `/administracion` (Admin only; the backend validates every call) manages registration requests and accounts. Requests: list, detail with history, and only the contract M3 transitions, with a required observation. Accounts: debounced search from the directory box against `GET /admin/members` (minimum 2 characters, includes inactive accounts), role by Firebase UID (`PUT /users/{uid}/roles`) and status (`PATCH /members/{id}/status`). `parseUserRole` reads `profesor` as `docente`. The admin demo was removed.

- `/mi-solicitud` provides request lookup through `GET /registration-requests/{id}/status` with the current applicant session. A standalone component contains the lookup and result views, uses the five M3 states, and displays available update date and authorized observation. Links are enabled from `/unete` and its receipt. Anonymous token lookup is pending because token transport is not documented; a successful lookup with an applicant-owned request remains to be verified. No fabricated history or leader phase is shown.
- Not connected yet (no UI): editing seedbeds, topics, activities, projects, proposals, news, and profile editing (M5).

- Versioned OpenCode configuration in `opencode.json`.
- Shared agent rules in `AGENTS.md`.
- Selected skills managed by the repository in `.opencode/skills/`.
- Append-only technical log in `docs/bitacora.ndjson`.
- Append-only testing ledger in `docs/testing/events.ndjson`.
- Vanilla JavaScript testing dashboard in `docs/testing/dashboard/`.
- Angular application scaffold in `src/` with a public dashboard, Google-only access from the header dropdown, Firebase ID-token authentication with the Go Auth API, HttpOnly backend-cookie session restoration and logout, a left-slide registration drawer shown when the API requires registration, API base URL configuration with the local `/api` proxy, Firebase SDK configuration loaded from the ignored local `src/environments/environment.ts`, and Tailwind-ready PostCSS configuration.
- OpenCode project configuration selects Bash as its shell, allowing the npm CLI to be used from Git Bash on Windows.
- Local Angular development proxies `/api` requests to `http://localhost:8080`, avoiding browser CORS restrictions while the backend runs locally.
- Public home now uses the GALASH full-screen responsive composition with a replaceable background-image token, diagonal panel navigation, access actions, and decorative vertical brand treatment.
- Google access is initiated from the header dropdown; an API `403` opens the registration drawer, and new users receive a backend session only after `/auth/register` succeeds. The drawer asks for birth date and phone (required) and student code (optional); `409` means the document or code belongs to another account. With a session open, the same drawer updates the basic data and closing it keeps the session.
- Public home composition now separates the dark full-bleed background layer from a replaceable tilted photo inset, uses the inverted left triangle, the upper-right translucent band, and an SVG outline G; it remains image-ready when the supplied asset is added.
- Public navigation header is fixed flush to the top, expands to 64px while scrolling upward and compacts to 44px while scrolling downward with a smooth 650ms resize; header actions are borderless and unfilled.
- The public home now loads the supplied group photograph from `src/assets/fondo.png` through the shared `--galash-home-image` token.
- Public home now contains three responsive screens: hero carousel, join CTA with mosaic and member counter, and seedbed tabs loaded from the backend with footer.
- Hero now uses a reusable accessible three-slide carousel with synchronized 6-second progress, pause-on-hover/focus/visibility/intersection controls, keyboard and touch navigation; the join and seedbed screens contain no robot assets.
- Test tooling: Vitest unit tests (`npm test`), Playwright e2e with axe accessibility scans (`npm run test:e2e`), Lighthouse CI performance budgets (`npm run test:perf`), and GitHub Actions workflow `.github/workflows/tests.yml` running build and all suites on pull requests and pushes to `main`.
- Private requirements excluded from version control.

## Conventions

- User defines scope and requirements for each task.
- Keep changes small and limited to requested scope.
- Backend validates authorization.
- Critical actions produce audit records.
- Personal data follows least privilege.
- Completed work records files and tests in the log.

## Record

- Detailed history: `docs/bitacora.ndjson`.
- This file describes current state, not history.
- Contains no private requirements, credentials, or personal data.

- Las tarjetas públicas de eventos y su diálogo de detalle muestran la imagen opcional imageUrl con proporción 16:9 y sin recortar su contenido; solo se aceptan enlaces HTTP/HTTPS mediante safeEventLink.

- The home introduction is centered above a React Bits ScrollStack with 21:9 GALASH photos, page scrolling, natural container height and zero hold distance. React/ReactDOM are loaded dynamically only when the image stack comes within 200px of the viewport, through an Angular bridge that recovers an empty mount after template updates and unmounts on destruction. Three statistic cards and seedbed-specific SVG emblems have continuous animations. Build passes with initial-bundle budget and React CommonJS warnings.

- Shared public navigation now shows the transparent GALASH emblem next to the brand text. Gallery CSS movement runs continuously, including reduced-motion preference at the user’s explicit request; only its pause button stops it. Cards retain alternating heights in every mode and never expose a horizontal scrollbar. Duplicate groups provide a seamless loop and are hidden from assistive technology.

- Nosotros hero now fits below the 64px header within one viewport, with contained emblem and responsive type. Shared navigation uses a cropped named SVG view plus alpha contrast filter to make the small logo crisp. Gallery hides horizontal scrollbars in all modes.

- The four knowledge-area icons explicitly keep animating under reduced motion at the user’s request; other icon consumers keep their existing preference behavior.

- Nosotros hero now composes the unchanged constellation canvas with HeroAcronimoComponent: six buttons around the unchanged transparent emblem, typed letter data, Auditoría initially selected, 3-second rotation, manual reset, pause/play, hover/focus pauses, reduced-motion initial pause and live-region control. The former vertical list is replaced by a heading and selected-letter card; mobile puts the emblem above the text.
- Visual refresh (feat/refresh-visual): design-system/galash-is/MASTER.md is the visual contract. Mint #9BE8B8 removed; role tokens in src/styles.css (--galash-accent Jonquil #F7C500, --galash-accent-fg, --galash-link, --galash-focus, --galash-border(-strong), --galash-text-strong, --galash-secondary Glaucous). Global white focus ring + navy halo. Pending = dashed + clock, success = neutral + check. Typography Sora 600 / IBM Plex Sans 400-600 / IBM Plex Mono 500 loaded via <link> in index.html. Canvas/WebGL colors read tokens with src/app/shared/css-color.ts.
- Public `/integrantes` and `/integrantes/:id` now provide a lazy standalone OnPush mock directory and public profiles with 18 explicitly fictitious active members. Circular unnumbered portraits (including matching skeletons)/table, accent-insensitive search, keyboard-accessible type/seedbed filters (Docente, Estudiante, Egresado, Investigador exterior, Líder de semillero; initial/area filters removed), sorting and query-param pagination use current GALASH colors/fonts. Profile links preserve list filters/page/scroll, focus the title and support Escape, circular previous/next navigation, public mailto, optional safe HTTPS CvLAC for teachers and publications. Shared header/footer link to the directory. Desktop/tablet/mobile, reduced motion, empty/error/retry and invalid-id states are verified; axe reports no main-content violations in table/profile. Real public data, photographs, formation/presentation, CvLAC destinations, publications and HTTP integration remain pending; no API contract changed.

- Semillero team carousel arrows now rotate from two members onward (previous threshold incorrectly disabled up to four); zero/one-member movement is guarded. The upper Conocer integrantes CTA and unused scroll helper are removed. Coordination shows an underlined “Ver CvLAC” external link to the general official CvLAC portal, explicitly selected by the user; it does not claim to be an individual curriculum. “Ver todos” still opens the seedbed-filtered mock directory.

- Accented synthetic names and seedbed/public text now render correctly from the local backend after an authorized source-data repair in Galash-IS-Backend. Fonts remain unchanged; no frontend name substitution is used. Backend UTF-8 loaders and guarded repair are documented there. Existing M2 contract-copy drift for delegates remains recorded pending synchronization; no API changed in this fix.

- The home seedbed selector now uses a continuous track with three clickable nodes: yellow fill follows selection, reached nodes stay yellow and the active node grows. Labels align left/center/right and wrap on mobile. Existing real seedbed content remains connected. Tabs and panel have explicit ARIA links, roving tabindex and ArrowLeft/Right, Home/End navigation; CSS transitions respect reduced motion. No API changes.

- Public /semilleros now places its seedbed selector in a full-width row above both the overview copy and animated knowledge graph. It shares continuous-track/node styling with the home selector, with left/center/right labels, yellow progress and enlarged active stop. Selection still navigates by query id, including keyboard arrows/Home/End. The graph implementation is unchanged; mobile labels wrap without breaking the track.

- Restored original Projects module from feature/HU-SEM-03-panel-lider-delegados: public /proyectos and header/footer links, active Projects section in administration, catalog/status/seedbed filters, details and editor. This original version explicitly uses demo data and session-memory changes; no new API integration or contract change. Integrantes remains available.

- Public Integrantes now consumes GET /members?limit=100 and GET /seedbeds, replacing fictitious data. Profiles load GET /members/{id}/publications. Only active publicly visible profiles render; private email/documents are never mapped to public UI, including admin sessions. Semillero Ver todos uses the actual name filter. Existing API limits:100 profiles without offset, only teacher/student registration, no portrait field. No backend or contract changes.

- Project demo editor now removes research-line/responsibles input fields and selects directors (teachers only) and participants (other directory members) with multiword accent-insensitive search, checkboxes and removable selections. Options reuse the real public directory (active/visible, maximum100). Project saving remains in memory; API integration still pending and must reconcile required research line in current contract. Existing research line preserved on edit; directors map to responsible IDs/names internally.

- Administration Comunicados y cronograma uses the API: M8 announcements (list, create draft with URL attachment, publish, confirm read, read status) and M9 internal calendar (month range, create with seedbed and participants, 409 on overlap). The leader panel reuses it showing only its seedbed schedule. No edit/cancel UI yet.

- Registration requests: tituloMaximoNivelEstudio is optional in frontend and backend validation; omitted/empty values accepted. M3 contract clause and servicios.md updated on both repos. Other required fields unchanged. Existing unrelated contract-copy drift remains pending.

- Admin navigation is now a fixed left sidebar, always visible while scrolling. Active section and review badge retained; mobile uses a compact sidebar, content/footer reserve its width. Dropdown handlers removed. Verified at1440/390/320px without horizontal overflow.

- Projects integration completed: real GET list/detail, POST create, PATCH edit/progress, GET progress summary/history. No demo project data or local persistence remains. Form maps selected IDs/seedbed and UTC dates, derives research line from seedbed on creation and preserves it on edit; removed proposal-only fields and unsupported file attachments. Sidebar administration and public catalog share backend data; history/summary requests require academic roles, write authorization enforced by backend. All7Uso rows marked. UI states/errors/role gating/mobile verified with reproducible fixtures; live read-only list12projects and backend research tests pass. No backend/contract change. Existing public directory API limit100/visible profiles still applies to picker; unavailable selected profiles can be removed.

- Projects editor now groups information/team/tracking; + and pencil controls have accessible labels. End date is automatic after confirmation when changing to Finalizado, and remains empty in ongoing projects. Admin menu can be hidden/shown, highlights current section in yellow, uses sticky positioning within content, and ends before the full-width footer. Build and stateful API fixture browser regression pass; real backend writes were not executed in this task. No API/contract changes.

- Admin sidebar now slides off the left edge using left/right arrow controls; collapsed navigation is inert. Current section is marked with a yellow dot underneath, matching primary navigation instead of a yellow filled item. Desktop content expands when collapsed; mobile and reduced motion supported. No API changes.

- Admin navigation shows every option at natural height without an internal scrollbar. Labels are centered above the active dot; review count sits separately at the right edge.

- Admin menu arrow control now uses a tab shape (flat left, rounded right) in both states. Active section has a centered yellow underline in place of the dot.

- All administration sections now center page headings/descriptions and presentation controls; reviews center incomplete card rows. Changes are scoped to admin and embedded project controls; API behavior unchanged.

- Admin users frontend now requests the M11 account list without q on entry, auto-selects the first alphabetic profile, reloads all on cleared search and discards stale requests/cache. HTTP400 on initial load reports missing backend support. Build and fixtures pass; real integration remains PENDING because servicios.md still registers mandatory q. Backend must implement optional q and synchronize the exact M11 contract row before live listing can work.

- Admin initial account loading is now unblocked: backend optional-q implementation is active in the rebuilt local auth container and verified by live HTTP200/all stored users. servicios.md updated from backend handoff; search retains limit50 while initial list has no cap. Earlier pending-backend notes are superseded. Pre-existing unrelated shared-contract drift remains pending.

- HU-SEM-05 public `/proyectos` is reachable from the shared menu via a lazy-loaded ProjectsPageComponent. ProjectListComponent and ProjectDetailComponent show typed mock data from ProjectsService (nine examples), combined status/seedbed filters, counts, coherent selection, progress, metadata, loading/error/retry/empty states and the existing shared sign-in flow. Uses current design tokens and responsive layout. No API calls added; backend JSON adapter, private documents and project mutation forms remain pending outside this public reference screen. Branch: feature/HU-SEM-05-gestionar-proyectos-investigacion, created from main.



- Current project workflow: proposal section, public proposal button, proposal store/example and proposal-only tests were removed at user request. Administration → Proyectos retains the shared catalogue plus Añadir proyecto aceptado and Actualizar información. The project editor includes synopsis/introduction, director, problem, objectives, methodology, optional in-memory annexes and all prior project metadata, with author/date audit. Mi proyecto still filters member/responsible account IDs. Seedbed project cards include matching local catalogue records; Ver más detalles shows synopsis, named members, start date and director. Backend-only records without agreed detail fields display unavailable metadata. Persistence and uploads remain local-demo pending real API integration; no API contract or servicios.md changes.

- Gestión de usuarios incluye Función en un semillero para la cuenta seleccionada: selector de semillero, asignación de líder (docente activo, PATCH con responsibleTeacherId) y delegado (integrante estudiante/docente activo, PUT de userIds conservando el otro delegado, máximo dos). Se muestra la función actual y los delegados; consultas y errores tienen estados visibles. Los roles generales no se amplían; no hubo cambios de backend. Validación con API simulada en escritorio/móvil y pruebas unitarias.

- Mi perfil muestra insignias y el listado de funciones de líder/delegado por semillero, obtenidas de managed_seedbed_ids en GET /users/me y del responsable en GET /seedbeds/{id}. Se consultan al entrar y con Actualizar funciones. Se mantiene el rol general; los detalles no accesibles se indican sin inventar permisos. Sin cambios de backend o base.

- Panel de líder en /gestion-semillero accesible desde Mi perfil: selecciona solo semilleros cuyo responsibleTeacherId coincide con la cuenta autenticada. Reutiliza solicitudes con seedbedId y servicio de estado por componente. Gestiona datos/visibilidad, integrantes, delegados, actividades y eventos nuevos asociados al semillero; mantiene estos eventos durante los cambios de sección. No muestra gestión global de cuentas. Proyectos, lista completa de eventos, cronograma y moderación de reseñas tienen mensajes explícitos de soporte pendiente/restringido. Los servicios administrativos generales siguen disponibles solo en su flujo original. Validación con 10 unitarias y 4 e2e simuladas; backend y datos reales sin modificar.

- El menú desplegable de la cuenta muestra Administrar mi semillero a líderes verificados, junto a Mi perfil; Admin mantiene Administración. El panel del líder comparte estilos y menú desplegable de secciones con el panel administrativo y reutiliza sus componentes de solicitudes/eventos, con ámbito del semillero y avisos de funciones pendientes. El acceso anterior desde Mi perfil se conserva.

- Corrección de reutilización: /administracion y /gestion-semillero cargan el mismo AdminComponent con admin.component.html y admin.component.css. El modo líder fija el ámbito a sus semilleros y oculta funciones globales; no existe ya un componente/pantalla paralelo del líder ni su CSS. Solicitudes y eventos siguen compartidos; las herramientas específicas usan los estilos administrativos existentes. Mi perfil conserva la información de funciones pero elimina enlace de gestión y botón de actualización; Administrar mi semillero permanece en el menú de cuenta.

- Menú de secciones compartido: en títulos cortos se centra bajo la flecha y corrige su desplazamiento lateral al abrir para evitar salir del viewport.

- PR branch now incorporates origin/main through bc11d63, retaining scoped leader functions alongside the refreshed administration and real project API. Both complete shared-contract copies are synchronized. Build,48unit tests on Node24 and75distinct E2E cases across responsive runs/retries pass. Prior contract-drift pending notes are superseded.

- Registro: consulta perfiles importados con Firebase y confirma explícitamente claim_id o descarta coincidencias antes del primer registro.

- Autogestión: Mi perfil edita área, formación, ORCID, CvLAC y visibilidad; guarda URL de foto. Backend autoriza solo perfil propio, sin identidad, roles ni semilleros; Admin conserva administración. Requiere desplegar ambos cambios juntos.

- Comunicados: el detalle consulta al servidor y permite editar borradores al autor o Admin, conservando todos sus adjuntos y validando el estado.

- Cronograma interno: detalle desde servidor, edición autorizada de actividad/participantes y cancelación lógica confirmada; conserva semillero y fechas de varios días. Autorización de dirección/delegación obtenida de managed_seedbed_ids de sesión y validada por backend.

- Corrección por solicitud del usuario: se retiró la autogestión del perfil investigador; POST/PATCH /members regresan a permisos Admin. Mi perfil conserva información de solo lectura y edición de URL de foto únicamente. Sustituye el estado de autogestión descrito anteriormente.

- Solicitud de ingreso: dos pasos. Primero formulario completo con datos personales, formación e investigación; segundo revisión y envío. Los botones de edición del resumen regresan al campo correspondiente del formulario completo. Reemplaza la navegación anterior de cuatro pasos; conserva el mismo payload y campos obligatorios.

- Datos locales: retirados los 4 semilleros y 12 proyectos sintéticos; permanecen 5 semilleros reales y 22 proyectos reales. Solicitud y evento manuales conservados y reasignados a Complejidad Algorítmica y Programación Competitiva. Cuentas sin eliminar.

- Proyectos: solo Activo y Finalizado en interfaz, backend y CHECK de PostgreSQL. Proyectos nuevos y conversiones desde propuestas se crean Activo; migración 017 conserva datos e historial. Base local mantiene 22 proyectos reales finalizados. Se entregó servicios.md actualizado al frontend.

- Comunicados: subida real de adjuntos PDF/Word/Excel desde el equipo (10 MiB por archivo, 10 adjuntos); guarda borrador antes de POST /files y persiste cada referencia con PATCH. Descarga desde detalle por GET /files/{id} mediante Blob y sesión, con estado/error. Enlaces externos previos conservados. Sin cambios de backend operativo; contrato y servicios.md sincronizados con el frontend.

- Admin → Contenido: gestión de secciones institucionales y enlaces con lista/editor/vista previa. Crea/edita borradores y publica; una sección publicada se actualiza al guardar. Enlaces con nombre, descripción, URL, categoría, orden, visibilidad y activación/ocultación. Nosotros lee contenido publicado y enlaces visibles del backend, incluidos filtros al visitar como Admin; conserva hero, galería y ubicación. Sin endpoint de despublicación ni editor de ubicación/galería. Contratos M7/M10 y servicios.md sincronizados, catálogo de consumo frontend actualizado. Compilación de producción completada; sin pruebas por instrucción del usuario.

- Portada (2026-11-10): fondo WebGL con partículas en dos planos, cuadrícula en perspectiva y luz suave continua, sin cortes glitch ni ruido temporal; mantiene colores GALASH y pausa fuera de vista.

- Cabecera (2026-11-10): toda la barra reduce su altura de 64 a 56px al bajar y recupera su altura al subir, reutilizando el estado de scroll existente.

- Redes sociales (2026-11-10): portada, pie de página y sección Dónde nos encontramos de Nosotros comparten iconos y enlaces oficiales suministrados de Instagram, Facebook y LinkedIn mediante SocialLinksComponent.

- Noticias (2026-11-10): la sección antes presentada como Eventos se llama Noticias en toda la interfaz pública, semilleros y administración. Ruta /noticias con redirección desde /eventos. Conserva la integración de servicios events y datos existentes, sin cambios de contrato.

- Contacto (2026-11-10): redes compartidas incluyen X y YouTube además de Instagram, Facebook y LinkedIn. Pie y Nosotros muestran galash@uptc.edu.co y Calle 4 A Sur No. 15-134, Sogamoso, Boyacá, Colombia.

- Avance de proyectos (2026-11-10): visible solo para Estudiante, Docente y Admin; oculto a Visitante y sin sesión en lista y detalle. Backend omite progress para esos lectores. Contrato sincronizado con backend; permisos de edición conservados.

- Catálogo de proyectos (2026-11-10): lista de escritorio con scroll independiente limitado al viewport; detalle en flujo normal para poder leerlo completo sin recorrer el listado. Selección alinea inicio del detalle.

- Búsqueda de proyectos (2026-11-10): campo por título activa filtrado desde dos palabras, sin distinguir tildes o mayúsculas, combinado con estado y semillero sobre los proyectos ya cargados.

- Nosotros (2026-11-10): Historia, Objetivos, Misión, Visión y Áreas de conocimiento tienen texto provisional visible cuando no existe una versión publicada. El contenido publicado desde administración tiene prioridad por slug.

- Nosotros (2026-11-10): se restaura el diseño interactivo original con carrusel Misión/Visión, objetivos con iconos y logo grande entre las áreas de conocimiento. Los textos provisionales se integran en ese diseño y las versiones publicadas conservan prioridad.

- Nosotros (2026-11-10): Historia se retira de la vista pública. Misión, Visión, Objetivos y Áreas de conocimiento conservan su diseño.

- Cabecera compartida: actualiza la animación de compactación al desplazarse también en secciones con detección de cambios OnPush.

- Las noticias generales se consultan desde Noticias; la vista pública de Semilleros ya no duplica ese listado.

- Proyectos filtra por título desde una sola palabra; la portada distingue los cinco semilleros con iconos temáticos y el pie combina amarillo GALASH, carbón y tonos azul violáceo.

- Búsqueda de proyectos: filtra desde dos letras del título, sin exigir dos palabras.

- Pie de página: paleta de grafito y azul oscuro con amarillo limitado al botón y acentos.

- Pie de página: recupera la paleta azul original y el botón con borde; se conservan los datos de contacto y los enlaces actuales.
- Administración → Auditoría (solo Admin, oculta en modo líder) consume GET /audit-logs solo tras doble confirmación, con periodo obligatorio (máx. 31 días) y actor; módulo, operación, resultado y texto se filtran localmente con paginación de 25.
- Administración → Semilleros (solo Admin) crea semilleros con POST /seedbeds en estado Borrador, eligiendo un docente activo como responsable y hasta 4 temas; el responsable lo publica desde Administrar mi semillero.
- /gestion-semillero admite director y delegados: el delegado gestiona solicitudes, actividades, noticias y cronograma; Integrantes y delegados, Mi semillero y Proyectos son solo del director. Semilleros delegados no publicados no aparecen (backend responde 404).
- Comunicados para docentes: Mi perfil muestra la sección Comunicados (rol docente) para leer, descargar adjuntos y confirmar lectura; Nueva reunión solo para Admin o docentes que gestionan semillero.
- Campana de notificaciones en el encabezado: Admin (postulaciones abiertas, reseñas pendientes), líder/delegado (postulaciones de sus semilleros) y docente (comunicados sin leer); sondeo de 60 s.
- Fotos de integrantes: el Admin las edita con un lápiz sobre el retrato en /integrantes/:id mediante PUT /users/{userId}/photo (solo se guarda el enlace; "" la quita).
- Autogestión de perfil (reactivada con otro contrato): Mi perfil → Datos personales tiene botón Editar con formulario reactivo (teléfono, fecha de nacimiento, área, formación, ORCID, CvLAC, Google Scholar y checkbox de visibilidad pública) que consume PATCH /users/me; el dl muestra los campos académicos leídos de GET /members/{id} y tras guardar se refresca GET /users/me. Sección Nosotros sin labels "Texto provisional".
- Noticias (2026-11-28): la página separa los eventos publicados sin `seedbedId` en la sección "Eventos de interés general" junto al bloque de noticias de semilleros (con `seedbedId`); el spotlight "Próxima noticia" y los filtros de fecha siguen aplicando a ambas listas. Sin cambios de contrato: `seedbedId` ya viajaba en GET /events.
- Home scroll-stack (2026-11-28): el import dinámico de react/react-dom resuelve `createElement`/`createRoot` desde el `default` del módulo cuando el bundle de producción no sintetiza named exports CJS (Vercel lanzaba TypeError y la galería quedaba vacía). Las imágenes y textos de las tarjetas siguen quemados en el componente; no hay edición por UI.
- Únete (2026-11-28): "Convocatoria MinCiencias" pasa de desplegable a input de texto libre obligatorio; se retira el catálogo temporal `calls`. El payload a `POST /registration-requests` no cambia (`convocatoriaMinCiencias` sigue siendo texto requerido).
- Noticias (2026-11-28): el filtro de fecha por defecto es "Todas" (antes "Próximas") para que la página no se vea vacía; con "Todas" se ordenan próximas primero (asc) y luego anteriores (desc). Próximas/Anteriores siguen filtrando ambas secciones.
- Footer (2026-11-28): enlace "Regálanos una estrellita ★" junto al botón de autores → https://github.com/JoseSLK/Galash-IS en pestaña nueva.
- Home (2026-11-28): las animaciones del home vuelven a correr también con `prefers-reduced-motion: reduce` (igual que emblemas, grafo y glitch, que ya eran excepciones a petición del usuario). Retirados del CSS del dashboard el kill-switch global que forzaba .01 ms en todas las animaciones/transiciones, los gates `no-preference` del hero/consola/cinta y las reglas `reduce` del raíl de semilleros, borde del login, emblema y menú móvil; `selectSeedbed` vuelve a `scrollIntoView` smooth. El resto del sitio conserva su gating de movimiento reducido.
- Footer (2026-11-28): el botón "Autores" pasa después del enlace "Regálanos una estrellita ★" en el panel de bienvenida.
- Home semilleros (2026-11-28): la frase con la línea de investigación solo se muestra cuando difiere del nombre normalizado del semillero (`seedbedHasDistinctLine`); Big Data y Cloud Computing y Ciberseguridad e IoT ya no la repiten bajo el título.
- Integrantes (2026-11-28): el directorio público excluye solo cuentas con rol `visitante` (`ROL_SIN_PERFIL` en IntegrantesService); `admin` se muestra como nuevo tipo "Admin" en TIPOS_INTEGRANTE porque un integrante promovido a admin conserva su perfil y membresías. Sin cambio de contrato: el backend sigue devolviendo todos los roles y el filtro es de UI.
- Carga (2026-11-29): componente compartido app-loading-spinner (aro amarillo girando, centrado, con texto oculto accesible) reemplaza los textos "Cargando…" de integrantes, perfil-integrante, proyectos, noticias, semilleros, nosotros, admin, perfil, join-request, request-status y register.
- Home acceso (2026-11-29): el bloque "O entra con tu correo institucional" del dropdown usa label amarillo galash-accent e input con pulso email-login-glow (2.4s, pausa al enfocar).
- Auth correo (2026-11-29): el 400 de sendOobCode es QUOTA_EXCEEDED del proyecto Firebase (cuota diaria de enlaces agotada, plan Spark); el dominio de producción sí está autorizado. El dropdown muestra mensaje específico de cuota agotada en vez del genérico.
- Auth solo Google + correo institucional asociado (2026-11-29): retirado el inicio de sesión por enlace de correo (sendSignInLinkToEmail/loginWithEmailLink) para evitar la cuota Spark de 5 correos/día. `AuthService` carga Firebase estrictamente bajo demanda y usa `GoogleAuthProvider` con `prompt: 'select_account'`. El desplegable de acceso y `/unete` muestran aviso proactivo indicando usar cuenta personal de Google (`@gmail.com`) porque `@uptc.edu.co` está restringido por Google Workspace, con mensajes de error orientativos. El registro (`RegisterComponent`) diferencia Correo de acceso (Google) y Correo institucional UPTC opcional (`@uptc.edu.co`, enviado en `correo_institucional`), solo consulta `/auth/register/matches` si el correo Google es `@uptc.edu.co`, y guía a integrantes previos del SGI. `Mi perfil` muestra y edita `institutional_email` vía `PATCH /users/me` y `Administración` muestra ambos correos. Contrato y `servicios.md` sincronizados con el backend.
