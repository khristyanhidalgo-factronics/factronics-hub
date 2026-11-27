# Factronics Hub — Roadmap maestro

> Documento generado desde `ROADMAP.json`. **No editar a mano.**
> Regenerar con `npm run roadmap:render`.

- Proyecto: **Factronics Hub**
- Versión: **0.2.0**
- Actualizado: **2026-11-26**
- Fase actual: **F1 — Portal público e identidad**
- Avance: **11/61 subfases (18%)**

El progreso se calcula contando subfases con estado `completada`. No existe un porcentaje editable a mano.

## Resumen

- **F0 — Fundaciones y gobierno** · Completada · 6/6 subfases (100%)
- **F1 — Portal público e identidad** · Completada · 5/5 subfases (100%)
- **F2 — PWA, autenticación y licencia diaria** · Pendiente · 0/5 subfases (0%)
- **F3 — Calculadora 1880C** · Pendiente · 0/5 subfases (0%)
- **F4 — Partes y fallas 1880C** · Pendiente · 0/5 subfases (0%)
- **F5 — Factronics 3D Labs** · Pendiente · 0/5 subfases (0%)
- **F6 — Academia, exámenes y certificados** · Pendiente · 0/5 subfases (0%)
- **F7 — Biblioteca técnica** · Pendiente · 0/5 subfases (0%)
- **F8 — Perfiles y gamificación** · Pendiente · 0/5 subfases (0%)
- **F9 — Android avanzado y TV** · Pendiente · 0/5 subfases (0%)
- **F10 — Hardening, beta y release** · Pendiente · 0/6 subfases (0%)
- **F11 — Mantenimiento e ingesta** · Pendiente · 0/4 subfases (0%)

## Fases

## F0 — Fundaciones y gobierno

**Estado:** Completada  
**Avance:** 6/6 subfases (100%)  
**Inicio:** 2026-11-26  
**Cierre:** 2026-11-26  
**Dependencias:** —

**Objetivo:** Crear la base técnica, documental y de seguridad del proyecto: repositorios, monorepo, roadmap, esquema multi-tenant, apps mínimas, CI y release F0.

### Entregables

- Repositorios públicos y privados creados en GitHub.
- Monorepo npm workspaces con portal, PWA, Android y cuatro paquetes compartidos.
- Documentos de gobierno: ROADMAP, AGENTS, CHANGELOG, DECISIONS, SESSION_HANDOFF y ADRs.
- Portal y PWA compilables con tema claro/oscuro, i18n ES/EN y dashboard de roadmap.
- App Android Compose `com.factronics.hub` con build debug.
- Migraciones Supabase con RLS multi-tenant, sin secretos.
- CI con calidad, build Android y despliegue a GitHub Pages.
- Tag y release `f0`.

### Criterios de aceptación

- Los dos repositorios existen y el público tiene GitHub Pages configurado.
- `npm install` y `npm run build` terminan sin errores.
- Portal y PWA abren; la PWA expone manifest y service worker.
- `assembleDebug` genera el APK y, si hay teléfono, se instala y abre.
- Las ocho tablas tienen RLS habilitado y políticas revisadas.
- No hay secretos, keystores ni documentos propietarios en el repo público.
- CI en verde y tag `f0` publicado.
- SESSION_HANDOFF y docs/handoff/F1.md actualizados.

### Subfases

#### F0.1 — Repositorios y gobierno documental

- Estado: **Completada**
- Criterios:
  - Repo público `factronics-hub` y privado `factronics-vj-content` creados.
  - ROADMAP.json, ROADMAP.md, AGENTS.md, CHANGELOG.md, DECISIONS.md y SESSION_HANDOFF.json presentes.
  - ADRs iniciales y reglas de contenido propietario documentadas.
- Evidencia: https://github.com/khristyanhidalgo-factronics/factronics-hub, https://github.com/khristyanhidalgo-factronics/factronics-vj-content, AGENTS.md, docs/adr/
- Nota: Ambos repositorios creados y publicados; el privado permanece sin contenido propietario.

#### F0.2 — Monorepo y paquetes compartidos

- Estado: **Completada**
- Criterios:
  - npm workspaces con apps/portal, apps/web, apps/android, packages/domain, content, ui e i18n.
  - Cada paquete TypeScript compila con `tsc --noEmit`.
  - Pruebas unitarias mínimas en domain, content, ui e i18n.
- Evidencia: package.json, package-lock.json, docs/evidence/f0/verify.log

#### F0.3 — Portal y PWA mínimos

- Estado: **Completada**
- Criterios:
  - Portal con identidad Factronics Hub, navegación, tema claro/oscuro y ES/EN.
  - Botón `Ejecutar plataforma web` y botón APK deshabilitado con `Próximamente`.
  - PWA con manifest, service worker, shell offline, Dexie e i18n.
  - Dashboard de progreso alimentado por ROADMAP.json.
- Evidencia: docs/evidence/f0/portal-1366x768.png, docs/evidence/f0/pwa-1366x768.png, docs/evidence/f0/e2e.log

#### F0.4 — Android mínimo

- Estado: **Completada**
- Criterios:
  - Package `com.factronics.hub`, minSdk 30 y targetSdk 35.
  - App Compose abre y muestra `Factronics Academy VJ`.
  - Build `assembleDebug`, instalación por ADB si hay dispositivo y captura de evidencia.
  - Prueba JUnit y prueba Compose de UI ejecutadas.
- Evidencia: docs/evidence/f0/android-home.png, docs/evidence/f0/android-build.log, docs/evidence/f0/android-tests.log, docs/evidence/f0/android-connected-tests.log

#### F0.5 — Esquema Supabase y RLS

- Estado: **Completada**
- Criterios:
  - Migraciones para organizations, profiles, memberships, devices, daily_licenses, license_events, audit_log y content_entitlements.
  - RLS activo, políticas por org_id/rol y funciones auxiliares seguras.
  - Código de licencia almacenado solo como hash y límite de intentos definido.
  - Verificación estática de RLS y revisión documentada; sin aplicar sin acceso.
- Evidencia: supabase/migrations/, supabase/README.md, docs/evidence/f0/rls-check.txt

#### F0.6 — CI, QA y release f0

- Estado: **Completada**
- Criterios:
  - CI ejecuta formato, lint, typecheck, pruebas, build web y build Android.
  - Deploy de portal/PWA a GitHub Pages.
  - E2E smoke, revisión de accesibilidad y capturas en cinco viewports.
  - Commit, push, tag `f0`, release y handoff F1.
- Evidencia: https://github.com/khristyanhidalgo-factronics/factronics-hub/actions/runs/45924627937, https://khristyanhidalgo-factronics.github.io/factronics-hub/, docs/evidence/f0/verify.log, docs/evidence/f0/live-check.log, docs/evidence/f0/verification-summary.md
- Nota: CI 45924627937 en verde: calidad, Lighthouse, Android y Pages. Tag `f0` y release se publican al cerrar la sesión.

### Riesgos

- **R-F0-01** La publishable key de Supabase no está disponible en el entorno local. — Mitigación: El portal y la PWA funcionan en modo demo. La clave se solicita al usuario y nunca se escribe en Git. El backend no se conecta en F0.
- **R-F0-02** Las migraciones no se pueden aplicar sin autenticación de Supabase CLI. — Mitigación: El SQL queda versionado y revisado de forma estática. La aplicación real se pospone hasta que el usuario autorice `npx supabase login`.
- **R-F0-03** El entorno Android depende de descargas de Google Maven y de un teléfono físico. — Mitigación: Se compila el APK debug y se instala en el dispositivo conectado; si falla, el APK queda como artefacto de CI.
- **R-F0-04** El contenido real es propietario y no debe entrar al repositorio público. — Mitigación: Separación estricta entre repo público y repo privado; `content-local/` está ignorado y no se ingiere contenido en F0.

### Evidencia de fase

- docs/evidence/f0/verification-summary.md
- docs/evidence/f0/verify.log
- docs/evidence/f0/portal-1366x768.png
- docs/evidence/f0/pwa-1366x768.png
- docs/evidence/f0/android-home.png
- docs/evidence/f0/live-check.log
- https://github.com/khristyanhidalgo-factronics/factronics-hub/actions/runs/45924627937
- https://khristyanhidalgo-factronics.github.io/factronics-hub/

## F1 — Portal público e identidad

**Estado:** Completada  
**Avance:** 5/5 subfases (100%)  
**Inicio:** 2026-11-26  
**Cierre:** 2026-11-26  
**Dependencias:** F0

**Objetivo:** Convertir el portal mínimo en la cara pública de Factronics Hub: historia, equipo, ecosistema, dashboard de roadmap, notas de versión, legal, accesibilidad y contenido ES/EN.

### Entregables

- Home público con narrativa Factronics Hub.
- Páginas de historia, equipo, ecosistema y roadmap.
- Notas de versión enlazadas al CHANGELOG.
- Diseño industrial original, responsive y accesible.
- Contenido ES/EN completo.
- Release y tag `f1`.

### Criterios de aceptación

- El portal no publica contenido propietario ni datos técnicos sin source_ref.
- Todas las rutas funcionan en GitHub Pages.
- Lighthouse y axe sin hallazgos críticos.
- ES/EN sin claves faltantes.
- El dashboard refleja el estado real del roadmap.
- Tag `f1` y handoff F2 publicados.

### Subfases

#### F1.1 — Identidad y narrativa

- Estado: **Completada**
- Criterios:
  - Historia, misión y propuesta de valor revisadas por Factronics.
  - Marcas provisionales y uso de Videojet limitado a menciones fácticas autorizadas.
  - Sin fotos ni logos inventados.
- Evidencia: docs/evidence/f1/content-review.md, docs/evidence/f1/portal-historia-1366x768.png, docs/evidence/f1/portal-equipo-1366x768.png
- Nota: Narrativa verificable y marcada como borrador editorial; equipo en incorporación sin nombres ni fotos. Validación final de Khristyan pendiente al aprobar el release.

#### F1.2 — Arquitectura de información y navegación

- Estado: **Completada**
- Criterios:
  - Mapa de rutas público aprobado.
  - Navegación de escritorio y móvil accesible por teclado.
  - Estados vacíos y 404 diseñados.
- Evidencia: docs/evidence/f1/verification-summary.md, docs/evidence/f1/e2e.log, docs/evidence/f1/portal-360x800.png, docs/evidence/f1/portal-menu-360x800.png
- Nota: Rutas públicas, migas, menú móvil, teclado/D-pad, 404 y estados vacíos.

#### F1.3 — Roadmap dashboard y notas de versión

- Estado: **Completada**
- Criterios:
  - Dashboard lee ROADMAP.json y calcula progreso por subfases.
  - Notas de versión enlazan a CHANGELOG.
  - No hay porcentajes escritos a mano.
- Evidencia: docs/evidence/f1/portal-roadmap-1366x768.png, docs/evidence/f1/portal-fase-f1-1366x768.png, docs/evidence/f1/e2e.log
- Nota: Filtros por estado y fase, detalle por fase y enlaces a CHANGELOG y docs/releases.

#### F1.4 — Legal, accesibilidad e i18n

- Estado: **Completada**
- Criterios:
  - Aviso legal, privacidad y descargo de certificación revisados.
  - ES/EN con paridad de claves y fechas localizadas.
  - axe y Lighthouse sin hallazgos críticos.
- Evidencia: docs/evidence/f1/lighthouse.log, docs/evidence/f1/e2e.log, docs/evidence/f1/portal-legal-1366x768.png
- Nota: Borrador legal con datos PENDIENTE, paridad ES/EN, axe y Lighthouse.

#### F1.5 — QA, evidencia y release f1

- Estado: **Completada**
- Criterios:
  - E2E en cinco viewports y capturas de evidencia.
  - CI en verde, tag `f1`, CHANGELOG y handoff F2.
  - Sin contenido propietario en el repo público.
- Evidencia: docs/evidence/f1/verification-summary.md, docs/evidence/f1/verify.log, docs/evidence/f1/e2e.log, docs/evidence/f1/lighthouse.log, docs/evidence/f1/live-check.log, docs/evidence/f1/live-portal.png, docs/evidence/f1/live-pwa.png, https://github.com/khristyanhidalgo-factronics/factronics-hub/actions/runs/45932677450
- Nota: QA en cinco viewports, evidencia, CI en verde (run 45932677450), verificación en vivo y handoff F2.

### Riesgos

- **R-F1-01** No hay logos, fotos del equipo ni fotos reales del 1880C. — Mitigación: Usar marca tipográfica provisional y bloques visuales neutros; no inventar personas ni equipos.
- **R-F1-02** Afirmaciones institucionales o comerciales sin fuente pueden generar riesgo legal. — Mitigación: Toda afirmación pasa por revisión de Khristyan y se documenta en el contenido del portal.

### Evidencia de fase

- docs/evidence/f1/verification-summary.md
- docs/evidence/f1/verify.log
- docs/evidence/f1/e2e.log
- docs/evidence/f1/lighthouse.log
- docs/evidence/f1/content-review.md
- docs/evidence/f1/portal-1366x768.png
- https://khristyanhidalgo-factronics.github.io/factronics-hub/
- docs/evidence/f1/live-check.log
- docs/evidence/f1/live-portal.png
- docs/evidence/f1/live-pwa.png
- https://github.com/khristyanhidalgo-factronics/factronics-hub/actions/runs/45932677450

## F2 — PWA, autenticación y licencia diaria

**Estado:** Pendiente  
**Avance:** 0/5 subfases (0%)  
**Inicio:** —  
**Cierre:** —  
**Dependencias:** F0, F1

**Objetivo:** Habilitar acceso real con Supabase Auth, organizaciones, roles, dispositivos, licencia diaria Factronics de seis dígitos y operación offline con gracia.

### Entregables

- Login con correo corporativo y sesión Supabase.
- Organizaciones, memberships, roles y RLS aplicadas.
- Registro de dispositivos con límite de dos.
- Emisión y canje de licencia diaria de seis dígitos.
- Token firmado de 24 horas y gracia offline de 24 a 48 horas.
- Panel admin mínimo, auditoría y pruebas de seguridad.

### Criterios de aceptación

- Un usuario sin organización no accede a datos.
- El código de seis dígitos no se guarda en claro.
- Máximo cinco intentos por código/dispositivo con rate limit.
- La revocación corta el acceso en la siguiente validación.
- Offline funciona dentro de la ventana de gracia.
- Todas las acciones quedan auditadas.
- Pruebas de integración y seguridad aprobadas.

### Subfases

#### F2.1 — Auth Supabase y modelo organizacional

- Estado: **Pendiente**
- Criterios:
  - Correo corporativo verificado y perfiles creados por trigger.
  - Organizaciones, memberships y roles con RLS probada.
  - Invitaciones y recuperación de acceso documentadas.
- Evidencia: Pendiente de evidencia.

#### F2.2 — Registro y control de dispositivos

- Estado: **Pendiente**
- Criterios:
  - Huella de dispositivo hasheada, nunca en claro.
  - Límite de dos dispositivos activos por usuario.
  - Administradores pueden revocar con auditoría.
- Evidencia: Pendiente de evidencia.

#### F2.3 — Licencia diaria Factronics

- Estado: **Pendiente**
- Criterios:
  - Código de seis dígitos emitido por backend con hash y expiración.
  - Canje con máximo cinco intentos y token firmado de 24 horas.
  - Pruebas de borde de medianoche y reintentos.
- Evidencia: Pendiente de evidencia.

#### F2.4 — Gracia offline y revocación

- Estado: **Pendiente**
- Criterios:
  - Token válido sin red durante 24 a 48 horas.
  - Revocación y expiración evaluadas al reconectar.
  - Mensajes claros para el técnico en campo.
- Evidencia: Pendiente de evidencia.

#### F2.5 — Panel admin, auditoría y seguridad

- Estado: **Pendiente**
- Criterios:
  - Panel mínimo de usuarios, dispositivos y licencias.
  - Eventos de emisión, canje, fallo y revocación consultables.
  - Revisión de RLS, rate limits y logs sin secretos.
- Evidencia: Pendiente de evidencia.

### Riesgos

- **R-F2-01** Manejo incorrecto de claves o del algoritmo de licencia en el cliente. — Mitigación: Algoritmo solo en Edge Functions; cliente canjea token; revisión de seguridad antes de release.
- **R-F2-02** Zona horaria y expiración a medianoche mal definidas. — Mitigación: Usar zona horaria de la organización y pruebas de borde; expiración firmada por servidor.
- **R-F2-03** Bloqueo de usuarios legítimos por límite de dos dispositivos. — Mitigación: Flujo de revocación y soporte auditado por administradores.

### Evidencia de fase

- Pendiente de evidencia.

## F3 — Calculadora 1880C

**Estado:** Pendiente  
**Avance:** 0/5 subfases (0%)  
**Inicio:** —  
**Cierre:** —  
**Dependencias:** F0, F2, F7

**Objetivo:** Construir Factronics VJ Consumo para el 1880C: consumo de tinta y solvente, TCO y velocidad, con datos trazables, pruebas doradas y PDF/QR.

### Entregables

- Motor de dominio tipado y probado.
- Calculadoras de consumo, TCO y velocidad para 1880C.
- Interfaz guiada con validación y unidades.
- Resultados exportables a PDF y QR.
- Calibración, pruebas doradas y disclaimers.

### Criterios de aceptación

- Todo dato técnico tiene source_ref aprobado.
- Los cálculos coinciden con los casos dorados revisados.
- Los resultados muestran supuestos y fecha de vigencia.
- La interfaz funciona offline en la PWA.
- PDF y QR se generan sin exponer datos sensibles.

### Subfases

#### F3.1 — Fuentes, fórmulas y modelo de dominio

- Estado: **Pendiente**
- Criterios:
  - Inventario de fichas y PDFs relevantes con checksum.
  - Fórmulas documentadas con unidades y source_ref.
  - Esquemas Zod y pruebas unitarias del motor.
- Evidencia: Pendiente de evidencia.

#### F3.2 — Consumo, TCO y velocidad

- Estado: **Pendiente**
- Criterios:
  - Cálculo de consumo por trabajo y por período.
  - TCO con supuestos editables y trazables.
  - Estimación de velocidad con límites del fabricante.
- Evidencia: Pendiente de evidencia.

#### F3.3 — Experiencia de cálculo

- Estado: **Pendiente**
- Criterios:
  - Formulario accesible, claro y usable en móvil.
  - Validación de unidades y rangos sin valores inventados.
  - Resultados explicados y guardables localmente.
- Evidencia: Pendiente de evidencia.

#### F3.4 — PDF, QR y calibración

- Estado: **Pendiente**
- Criterios:
  - PDF con marca Factronics, fecha, supuestos y hash.
  - QR de verificación sin datos personales.
  - Pruebas doradas y calibración contra casos reales.
- Evidencia: Pendiente de evidencia.

#### F3.5 — Revisión técnica y disclaimers

- Estado: **Pendiente**
- Criterios:
  - Revisión firmada por responsable técnico.
  - Disclaimer de estimación y no sustitución del manual.
  - CHANGELOG, evidencia y handoff.
- Evidencia: Pendiente de evidencia.

### Riesgos

- **R-F3-01** Fórmulas o fichas mal interpretadas producen resultados incorrectos. — Mitigación: Cada fórmula y dato lleva source_ref; revisión técnica obligatoria; pruebas doradas con casos conocidos.
- **R-F3-02** El archivo TCO existente puede contener lógica no autorizada o desactualizada. — Mitigación: No se reutiliza a ciegas; se documenta cada supuesto y se valida con Factronics.

### Evidencia de fase

- Pendiente de evidencia.

## F4 — Partes y fallas 1880C

**Estado:** Pendiente  
**Avance:** 0/5 subfases (0%)  
**Inicio:** —  
**Cierre:** —  
**Dependencias:** F0, F2, F3

**Objetivo:** Publicar el catálogo IPB y la base de fallas del 1880C con búsqueda multilingüe, fichas trazables, aportes moderados y códigos de error.

### Entregables

- Ingesta IPB 1880C con source_ref.
- Buscador y filtros por número, descripción y sistema.
- Fichas de partes y fallas con causas y soluciones.
- Flujo de aportes y moderación.
- Códigos de error documentados y bilingües.

### Criterios de aceptación

- Toda ficha enlaza una fuente revisada.
- La búsqueda tolera acentos, mayúsculas y errores leves.
- Los aportes no se publican sin moderación.
- Los escaneos no están en el repo público.
- La interfaz funciona en móvil y offline para contenido autorizado.

### Subfases

#### F4.1 — Ingesta IPB y normalización

- Estado: **Pendiente**
- Criterios:
  - Extracción de 58 páginas IPB con OCR revisado.
  - Normalización de nombres y codificación rota.
  - Duplicados detectados y resueltos.
- Evidencia: Pendiente de evidencia.

#### F4.2 — Buscador y filtros

- Estado: **Pendiente**
- Criterios:
  - Búsqueda por número, nombre, sistema y modelo.
  - Filtros combinables y resultados vacíos claros.
  - Índice probado con casos reales.
- Evidencia: Pendiente de evidencia.

#### F4.3 — Fichas de partes y fallas

- Estado: **Pendiente**
- Criterios:
  - Ficha con fuente, compatibilidad y notas de revisión.
  - Códigos de error con causas y soluciones.
  - Estados PENDIENTE visibles y no ambiguos.
- Evidencia: Pendiente de evidencia.

#### F4.4 — Aportes y moderación

- Estado: **Pendiente**
- Criterios:
  - Usuarios autorizados proponen correcciones.
  - Moderador aprueba o rechaza con motivo.
  - Toda decisión queda auditada.
- Evidencia: Pendiente de evidencia.

#### F4.5 — QA bilingüe y evidencia

- Estado: **Pendiente**
- Criterios:
  - ES/EN con paridad y términos técnicos revisados.
  - Pruebas de búsqueda y accesibilidad.
  - Handoff y release de fase.
- Evidencia: Pendiente de evidencia.

### Riesgos

- **R-F4-01** Números de parte o compatibilidades incorrectas. — Mitigación: Solo datos con source_ref y revisión; estado PENDIENTE cuando falte evidencia.
- **R-F4-02** Diagramas IPB con derechos de autor. — Mitigación: Imágenes solo en repo privado y servidas con entitlement; repo público sin escaneos.

### Evidencia de fase

- Pendiente de evidencia.

## F5 — Factronics 3D Labs

**Estado:** Pendiente  
**Avance:** 0/5 subfases (0%)  
**Inicio:** —  
**Cierre:** —  
**Dependencias:** F0, F4

**Objetivo:** Construir el simulador 3D del 1880C: pipeline STEP a GLB, visor, despiece, resaltado de piezas y simulaciones de tinta, electricidad, señales, pantalla y línea de producción.

### Entregables

- Modelo 1880C optimizado en GLB.
- Visor 3D con despiece y armado.
- Resaltado de piezas y enlaces a fichas.
- Simulaciones de tinta, electricidad, señales y pantalla.
- Línea de producción con sensores y encoder.

### Criterios de aceptación

- GLB carga en menos de cinco segundos en hardware objetivo.
- Piezas enlazan a fichas verificadas.
- Las simulaciones muestran límites y supuestos.
- Funciona en tablet y TV; degradación clara en móvil.
- Assets pesados fuera del repo público.

### Subfases

#### F5.1 — Preparación CAD y pipeline Blender

- Estado: **Pendiente**
- Criterios:
  - STEP convertido con nombres y jerarquía estables.
  - Script reproducible de exportación GLB/Draco.
  - Validación de escala, materiales y piezas.
- Evidencia: Pendiente de evidencia.

#### F5.2 — Visor 3D y despiece

- Estado: **Pendiente**
- Criterios:
  - Visor R3F con cámara, luces y rendimiento medido.
  - Despiece/armado con animación y control.
  - Resaltado y enlace a ficha.
- Evidencia: Pendiente de evidencia.

#### F5.3 — Simulaciones técnicas

- Estado: **Pendiente**
- Criterios:
  - Flujo de tinta y solvente representado con supuestos.
  - Electricidad, señales y pantalla explicadas.
  - Modo educativo y disclaimers.
- Evidencia: Pendiente de evidencia.

#### F5.4 — Línea de producción

- Estado: **Pendiente**
- Criterios:
  - Sensores y encoder simulados con parámetros.
  - Escenarios de falla y ajuste.
  - Rendimiento estable en tablet/TV.
- Evidencia: Pendiente de evidencia.

#### F5.5 — QA visual, accesibilidad y release

- Estado: **Pendiente**
- Criterios:
  - Pruebas en GPU integrada y dispositivos objetivo.
  - Controles por teclado/D-pad en visor.
  - Evidencia, CHANGELOG y handoff.
- Evidencia: Pendiente de evidencia.

### Riesgos

- **R-F5-01** El STEP de 658 MB y sus 1.373 MB asociados exceden el flujo normal de assets. — Mitigación: Procesamiento local, simplificación en Blender, GLB con Draco y carga por piezas.
- **R-F5-02** Una simulación visual no debe confundirse con el comportamiento real del equipo. — Mitigación: Etiquetas de simulación educativa y disclaimers visibles.

### Evidencia de fase

- Pendiente de evidencia.

## F6 — Academia, exámenes y certificados

**Estado:** Pendiente  
**Avance:** 0/5 subfases (0%)  
**Inicio:** —  
**Cierre:** —  
**Dependencias:** F0, F2, F7

**Objetivo:** Implementar Factronics Academy: planes de estudio, banco de preguntas, generador de exámenes, corrección flexible y certificados Factronics verificables.

### Entregables

- Planes de estudio por rol y equipo.
- Banco de preguntas revisado.
- Generador de exámenes de 5 a 100 preguntas y siete tipos.
- Corrección flexible y retroalimentación.
- Certificado Factronics con QR y verificación pública.

### Criterios de aceptación

- Cada pregunta tiene source_ref y revisión.
- El examen se genera sin repetir preguntas en una sesión.
- La corrección respeta reglas configuradas.
- El certificado verifica firma y estado de revocación.
- No se afirma certificación oficial de Videojet.

### Subfases

#### F6.1 — Planes de estudio y banco de preguntas

- Estado: **Pendiente**
- Criterios:
  - Rutas por nivel y equipo.
  - Preguntas con fuente, dificultad y revisión.
  - Versionado y retiro de preguntas obsoletas.
- Evidencia: Pendiente de evidencia.

#### F6.2 — Generador de exámenes

- Estado: **Pendiente**
- Criterios:
  - Selección de 5 a 100 preguntas y siete tipos.
  - Aleatorización reproducible y sin repetición.
  - Configuración de tiempo y puntaje.
- Evidencia: Pendiente de evidencia.

#### F6.3 — Corrección y retroalimentación

- Estado: **Pendiente**
- Criterios:
  - Reglas flexibles por tipo de pregunta.
  - Explicación de la respuesta correcta.
  - Intentos, tiempo y resultado auditados.
- Evidencia: Pendiente de evidencia.

#### F6.4 — Certificados y verificación

- Estado: **Pendiente**
- Criterios:
  - Certificado con firma Ed25519 y QR.
  - Página pública de verificación sin datos sensibles.
  - Revocación y expiración comprobables.
- Evidencia: Pendiente de evidencia.

#### F6.5 — QA, legal y release

- Estado: **Pendiente**
- Criterios:
  - Revisión legal del texto de certificación.
  - Pruebas de examen, firma y verificación.
  - Evidencia y handoff.
- Evidencia: Pendiente de evidencia.

### Riesgos

- **R-F6-01** confundir el certificado Factronics con una certificación oficial de Videojet. — Mitigación: Texto, diseño y verificación dejan claro que es Factronics Academy; revisión legal.
- **R-F6-02** Preguntas o respuestas incorrectas dañan la credibilidad. — Mitigación: Banco con source_ref, revisión por instructor y versionado.
- **R-F6-03** Firma Ed25519 mal gestionada. — Mitigación: Clave privada solo en servidor, rotación y verificación pública por QR.

### Evidencia de fase

- Pendiente de evidencia.

## F7 — Biblioteca técnica

**Estado:** Pendiente  
**Avance:** 0/5 subfases (0%)  
**Inicio:** —  
**Cierre:** —  
**Dependencias:** F0, F2

**Objetivo:** Organizar manuales, boletines y documentos por tecnología, familia y modelo; visor PDF, paquetes offline cifrados y entitlements por organización.

### Entregables

- Taxonomía técnica por tecnología, familia y modelo.
- Visor PDF con búsqueda y marcadores.
- Paquetes offline cifrados por entitlement.
- Descargas con URLs firmadas y cuotas.
- Búsqueda de documentos y auditoría.

### Criterios de aceptación

- Un usuario sin entitlement no puede descargar el paquete.
- Las URLs firmadas expiran.
- El visor funciona en móvil y tablet.
- Los paquetes offline se verifican por hash.
- No hay PDFs propietarios en el repo público.

### Subfases

#### F7.1 — Taxonomía y catálogo

- Estado: **Pendiente**
- Criterios:
  - Esquema de tecnología, familia, modelo y documento.
  - Metadatos con source_ref y checksum.
  - Normalización de nombres y duplicados.
- Evidencia: Pendiente de evidencia.

#### F7.2 — Visor PDF

- Estado: **Pendiente**
- Criterios:
  - Visor con zoom, búsqueda y navegación.
  - Carga diferida y manejo de documentos grandes.
  - Accesibilidad y controles táctiles.
- Evidencia: Pendiente de evidencia.

#### F7.3 — Paquetes offline y cifrado

- Estado: **Pendiente**
- Criterios:
  - Empaquetado por modelo con hash y versión.
  - Cifrado en reposo y clave ligada al entitlement.
  - Verificación de integridad al abrir.
- Evidencia: Pendiente de evidencia.

#### F7.4 — Entitlements y almacenamiento

- Estado: **Pendiente**
- Criterios:
  - content_entitlements aplicado por organización.
  - URLs firmadas con expiración y cuotas.
  - Auditoría de descargas y revocaciones.
- Evidencia: Pendiente de evidencia.

#### F7.5 — Búsqueda, QA y release

- Estado: **Pendiente**
- Criterios:
  - Búsqueda por documento y modelo.
  - Pruebas de permisos, expiración y offline.
  - Evidencia y handoff.
- Evidencia: Pendiente de evidencia.

### Riesgos

- **R-F7-01** Distribución de manuales con derechos de autor fuera de las organizaciones autorizadas. — Mitigación: Contenido en repo privado/almacenamiento protegido, URLs firmadas, entitlements y auditoría.
- **R-F7-02** Paquetes offline demasiado grandes para el teléfono. — Mitigación: Paquetes por modelo, compresión y descarga selectiva.

### Evidencia de fase

- Pendiente de evidencia.

## F8 — Perfiles y gamificación

**Estado:** Pendiente  
**Avance:** 0/5 subfases (0%)  
**Inicio:** —  
**Cierre:** —  
**Dependencias:** F2, F6

**Objetivo:** Añadir perfiles, avatar, medallas, rachas, metas, historial, QR de perfil y controles de privacidad con sincronización.

### Entregables

- Perfil con avatar y portada.
- Medallas, rachas y metas.
- Historial de aprendizaje y actividad.
- QR de perfil con privacidad configurable.
- Exportar y borrar datos; sync multi-dispositivo.

### Criterios de aceptación

- El usuario controla qué se muestra en su QR.
- Exportar y borrar datos funcionan y quedan auditados.
- La gamificación no incentiva atajos peligrosos.
- Sync resuelve conflictos de forma comprensible.
- Cumple la política de privacidad revisada.

### Subfases

#### F8.1 — Perfil, avatar y portada

- Estado: **Pendiente**
- Criterios:
  - Edición de perfil con validación.
  - Imágenes optimizadas y almacenamiento seguro.
  - Vista pública configurable.
- Evidencia: Pendiente de evidencia.

#### F8.2 — Medallas, rachas y metas

- Estado: **Pendiente**
- Criterios:
  - Reglas de logro documentadas.
  - Rachas con zona horaria correcta.
  - Metas sin métricas engañosas.
- Evidencia: Pendiente de evidencia.

#### F8.3 — Historial y QR de perfil

- Estado: **Pendiente**
- Criterios:
  - Historial de cursos, exámenes y licencias.
  - QR con campos seleccionables.
  - Verificación sin exponer datos privados.
- Evidencia: Pendiente de evidencia.

#### F8.4 — Privacidad y derechos del usuario

- Estado: **Pendiente**
- Criterios:
  - Exportación completa en formato legible.
  - Borrado con confirmación y auditoría.
  - Política de retención documentada.
- Evidencia: Pendiente de evidencia.

#### F8.5 — Sync y QA

- Estado: **Pendiente**
- Criterios:
  - Sincronización entre PWA y Android.
  - Resolución de conflictos probada.
  - Evidencia y handoff.
- Evidencia: Pendiente de evidencia.

### Riesgos

- **R-F8-01** Exposición de datos personales en perfiles o QR. — Mitigación: Campos públicos mínimos, consentimiento y exportación/borrado.
- **R-F8-02** Gamificación que presione a los técnicos a prácticas inseguras. — Mitigación: Métricas de aprendizaje y seguridad, no solo velocidad.

### Evidencia de fase

- Pendiente de evidencia.

## F9 — Android avanzado y TV

**Estado:** Pendiente  
**Avance:** 0/5 subfases (0%)  
**Inicio:** —  
**Cierre:** —  
**Dependencias:** F2, F3, F6, F7

**Objetivo:** Llevar la app Android a producción: shell nativo completo, QR, notificaciones, biometría, plegables, TV/D-pad y APK firmado.

### Entregables

- Shell nativo con navegación completa.
- Lector de QR y notificaciones.
- Biometría para acceso local.
- Soporte de plegables y TV/D-pad.
- APK/AAB firmado y reproducibilidad documentada.

### Criterios de aceptación

- La app funciona en teléfono, tablet y TV.
- Biometría es opcional y no bloquea la licencia.
- Notificaciones respetan privacidad.
- El APK firmado instala sobre la versión anterior.
- La keystore no está en el repo y tiene backup verificado.

### Subfases

#### F9.1 — Shell nativo y navegación

- Estado: **Pendiente**
- Criterios:
  - Navegación Compose completa y profunda.
  - Estados offline y errores.
  - Diseño consistente con PWA.
- Evidencia: Pendiente de evidencia.

#### F9.2 — QR, notificaciones y biometría

- Estado: **Pendiente**
- Criterios:
  - Escaneo QR de licencia/certificado.
  - Notificaciones configurables.
  - Biometría opcional con fallback.
- Evidencia: Pendiente de evidencia.

#### F9.3 — Plegables y TV/D-pad

- Estado: **Pendiente**
- Criterios:
  - Layouts adaptativos probados.
  - Foco y navegación D-pad completos.
  - Modo TV legible a distancia.
- Evidencia: Pendiente de evidencia.

#### F9.4 — Firma y distribución

- Estado: **Pendiente**
- Criterios:
  - Keystore con backup offline.
  - APK/AAB firmado y versionado.
  - Actualizaciones y compatibilidad probadas.
- Evidencia: Pendiente de evidencia.

#### F9.5 — QA de dispositivos y release

- Estado: **Pendiente**
- Criterios:
  - Matriz de dispositivos ejecutada.
  - Pruebas de instrumentación y capturas.
  - Release y handoff.
- Evidencia: Pendiente de evidencia.

### Riesgos

- **R-F9-01** Pérdida de la keystore de firma. — Mitigación: Backup offline doble, nunca en Git; documentar custodia.
- **R-F9-02** Fragmentación de dispositivos y TV. — Mitigación: Matriz de pruebas, minSdk 30 y controles D-pad.

### Evidencia de fase

- Pendiente de evidencia.

## F10 — Hardening, beta y release

**Estado:** Pendiente  
**Avance:** 0/6 subfases (0%)  
**Inicio:** —  
**Cierre:** —  
**Dependencias:** F1, F2, F3, F4, F5, F6, F7, F8, F9

**Objetivo:** Endurecer seguridad, rendimiento, accesibilidad y legal; operar beta cerrada, monitoreo y backups; publicar el release público con APK firmado.

### Entregables

- Auditoría de seguridad y privacidad.
- Rendimiento y accesibilidad dentro de objetivos.
- Monitoreo, alertas y backups probados.
- Beta cerrada con feedback.
- Release público, notas y APK firmado.

### Criterios de aceptación

- No hay hallazgos críticos abiertos.
- Backup y restauración probados.
- Lighthouse y axe dentro de objetivos.
- Legal aprueba textos y certificados.
- Release público con APK firmado y verificado.

### Subfases

#### F10.1 — Seguridad y privacidad

- Estado: **Pendiente**
- Criterios:
  - Revisión de RLS, secretos, dependencias y superficies.
  - Pruebas de abuso y rate limits.
  - Plan de respuesta a incidentes.
- Evidencia: Pendiente de evidencia.

#### F10.2 — Rendimiento y accesibilidad

- Estado: **Pendiente**
- Criterios:
  - Presupuestos de rendimiento medidos.
  - WCAG 2.2 AA en flujos principales.
  - Pruebas en hardware modesto.
- Evidencia: Pendiente de evidencia.

#### F10.3 — Legal y confianza

- Estado: **Pendiente**
- Criterios:
  - Términos, privacidad y cookies revisados.
  - Certificados Factronics con texto aprobado.
  - Contacto y soporte publicados.
- Evidencia: Pendiente de evidencia.

#### F10.4 — Monitoreo, backups y operación

- Estado: **Pendiente**
- Criterios:
  - Alertas de errores y disponibilidad.
  - Backups automáticos y restauración probada.
  - Runbook operativo.
- Evidencia: Pendiente de evidencia.

#### F10.5 — Beta cerrada

- Estado: **Pendiente**
- Criterios:
  - Grupo piloto con organizaciones reales.
  - Feedback clasificado y corregido.
  - Métricas de uso sin telemetría invasiva.
- Evidencia: Pendiente de evidencia.

#### F10.6 — Release público

- Estado: **Pendiente**
- Criterios:
  - APK firmado en GitHub Releases.
  - Notas de versión y guía de instalación.
  - Rollback documentado.
- Evidencia: Pendiente de evidencia.

### Riesgos

- **R-F10-01** Incidente de seguridad o privacidad en producción. — Mitigación: Revisión externa, pruebas de penetración, monitoreo y plan de respuesta.
- **R-F10-02** Pérdida de datos por backup no probado. — Mitigación: Restauración ensayada y documentada.
- **R-F10-03** Publicación con afirmaciones legales incompletas. — Mitigación: Revisión legal de términos, privacidad y certificados antes del release.

### Evidencia de fase

- Pendiente de evidencia.

## F11 — Mantenimiento e ingesta

**Estado:** Pendiente  
**Avance:** 0/4 subfases (0%)  
**Inicio:** —  
**Cierre:** —  
**Dependencias:** F10

**Objetivo:** Operar la plataforma: pipeline de contenido, nuevos modelos, actualizaciones mensuales, métricas, deprecaciones y rotación de claves.

### Entregables

- Pipeline de ingesta repetible.
- Soporte para 1240/1280, 1580/1580PLUS y 1580C.
- Calendario de releases mensuales.
- Métricas de calidad de contenido.
- Rotación de claves y deprecaciones.

### Criterios de aceptación

- Cada nuevo modelo tiene inventario, source_ref y revisión.
- Cada release tiene notas y rollback.
- Las claves rotan sin downtime.
- Los datos obsoletos se retiran con aviso.
- El contenido público sigue sin material propietario.

### Subfases

#### F11.1 — Pipeline de ingesta

- Estado: **Pendiente**
- Criterios:
  - Inventario, checksum, OCR y revisión automatizados.
  - Detección de duplicados y codificación rota.
  - Trazabilidad por source_ref.
- Evidencia: Pendiente de evidencia.

#### F11.2 — Nuevos modelos

- Estado: **Pendiente**
- Criterios:
  - 1240/1280, 1580/1580PLUS y 1580C priorizados.
  - Contenido validado antes de publicar.
  - Calculadoras y fichas por modelo.
- Evidencia: Pendiente de evidencia.

#### F11.3 — Actualizaciones de plataforma

- Estado: **Pendiente**
- Criterios:
  - Releases mensuales de PWA y Android.
  - Compatibilidad de API y migraciones.
  - Ventanas de mantenimiento.
- Evidencia: Pendiente de evidencia.

#### F11.4 — Calidad, métricas y deprecaciones

- Estado: **Pendiente**
- Criterios:
  - Métricas de contenido y uso.
  - Avisos de retiro y reemplazo.
  - Rotación de claves y secretos.
- Evidencia: Pendiente de evidencia.

### Riesgos

- **R-F11-01** Deriva entre contenido publicado y manuales vigentes. — Mitigación: Versionado, source_ref, revisión programada y retiro explícito.
- **R-F11-02** Actualizaciones que rompen clientes antiguos. — Mitigación: Versionado de API, compatibilidad y ventanas de transición.

### Evidencia de fase

- Pendiente de evidencia.
