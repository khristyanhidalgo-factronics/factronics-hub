# AGENTS.md — reglas para agentes y personas

Este documento es obligatorio para cualquier agente o colaborador que toque
`factronics-hub`. Léelo junto con `ROADMAP.json`, `SESSION_HANDOFF.json` y el ADR más
reciente.

## Principios

1. **Una sesión = una fase = un entregable probado.** No adelantes fases.
2. **Exactitud > velocidad.** Un dato técnico incorrecto es peor que un módulo incompleto.
3. **Fuente primero.** Todo dato técnico necesita `source_ref` y revisión. Si falta,
   se marca `PENDIENTE`; no se inventa.
4. **No secretos.** Nunca pegues secret keys, PAT, keystores ni documentos privados en
   el repo, en chats, en logs o en capturas.
5. **No contenido propietario en el repo público.** Manuales, IPB, videos, STEP y packs
   viven en `factronics-vj-content` o en `content-local/` (ignorado).
6. **No ingeniería inversa** del APK PassGenerate ni de la licencia de Videojet.
7. **No decisiones destructivas sin autorización.** Nada de `git push --force`, borrar
   trabajo del usuario ni reescribir historia.
8. **Verifica antes de declarar terminado.** Ejecuta los comandos y guarda evidencia.
9. **Si un comando falla dos veces, cambia de estrategia.** Máximo tres intentos; luego
   documenta el bloqueo en `SESSION_HANDOFF.json` y continúa con algo no bloqueado.
10. **Decisiones de dinero, legal, privacidad o seguridad:** detente y pregunta.

## Estado actual

- Fase: **F1 — Portal público e identidad: completada**.
- Tags `f0` y `f1` y releases publicados.
- CI en verde y GitHub Pages desplegado con historia, ecosistema, equipo en
  incorporación, novedades, roadmap con filtros y legal en borrador.
- Próxima fase: **F2 — PWA, autenticación y licencia diaria**. No se inicia en la
  sesión F1.
- La publishable key de Supabase aún no está configurada; el modo demo es intencional.
- Las migraciones SQL están escritas pero **no aplicadas**. Requieren autorización.
- El equipo sigue en incorporación: no hay nombres, roles ni fotos autorizados.
- Los datos legales del titular siguen `PENDIENTE`.

## Flujo de una fase

1. Leer `ROADMAP.json`, `SESSION_HANDOFF.json`, `AGENTS.md` y `docs/handoff/<fase>.md`.
2. Verificar el entorno con `node -v`, `npm -v`, `git status`, `gh auth status`,
   `adb devices` si aplica.
3. Implementar solo el alcance de la fase.
4. Actualizar `ROADMAP.json` (**fuente única**) con estados y evidencias reales.
5. Ejecutar `npm run roadmap:render`.
6. Ejecutar `npm run verify` y, si aplica, build Android/ADB.
7. Actualizar `CHANGELOG.md`, `SESSION_HANDOFF.json`, evidencia y `docs/handoff/<siguiente>.md`.
8. Commit, push y tag de fase. Nunca tag antes de CI en verde.

## Estados del roadmap

- `pendiente`: no iniciada.
- `en_curso`: iniciada, con evidencia parcial.
- `completada`: terminada, probada y con evidencia.
- `bloqueada`: detenida por una dependencia externa documentada.

El progreso se calcula contando subfases `completada`. **No escribas porcentajes a mano.**

## Comandos de calidad

```powershell
npm run format:check
npm run lint
npm run typecheck
npm run test
npm run test:i18n
npm run test:schemas
npm run test:rls
npm run roadmap:check
npm run check:secrets
npm run build
npm run test:e2e
npm run audit:lighthouse
npm run verify        # todo lo anterior excepto Lighthouse
```

Android:

```powershell
cd apps/android
.\gradlew.bat :app:assembleDebug :app:testDebugUnitTest --no-daemon
.\gradlew.bat :app:connectedDebugAndroidTest --no-daemon
```

No dejes servidores en modo watch. No uses comandos interactivos.

## Reglas de código

- TypeScript estricto; no usar `any` sin justificación.
- Componentes accesibles: foco visible, etiquetas, contraste, teclado y D-pad.
- Textos de UI en `packages/i18n` (ES/EN). No hardcodees cadenas visibles nuevas.
- Datos técnicos en `packages/content` con Zod y `source_ref`.
- Cálculos de negocio en `packages/domain` con pruebas unitarias.
- UI compartida en `packages/ui`; no dupliques estilos.
- Android: Kotlin + Compose, `minSdk 30`, `targetSdk 35`, paquete `com.factronics.hub`.
- No cambies el contrato Android ni los nombres públicos sin un ADR.

## Seguridad

- `.env.local` ignorado. `.env.example` solo contiene placeholders.
- Cliente: únicamente `SUPABASE_PUBLISHABLE_KEY`.
- Servidor: `service_role`/secret solo en Supabase Secrets.
- RLS activo en todas las tablas; no desactives RLS para “probar”.
- `code_hash` y `fingerprint_hash` no se conceden al cliente.
- `audit_log` es append-only.
- APK firmado: keystore con backup offline, nunca en Git.
- Certificados: clave privada Ed25519 solo en servidor.

## Contenido

- `source_ref` obligatorio: manual, boletín, IPB, esquema, calculadora, CAD, foto.
- Estados: `pending`, `approved`, `rejected`; una fuente aprobada exige revisor y fecha.
- No inventes números de parte, códigos, fórmulas, fechas ni compatibilidades.
- No subas escaneos al repo público. Usa el repo privado y URLs firmadas.
- Respeta derechos de autor y marcas de terceros.

## Git y release

- Configura el correo corporativo solo en estos repos:
  `git config user.email khristyan.hidalgo@factronics.com.ve`.
- Commits en español, claros y atómicos.
- No `git push --force`.
- Tag de fase anotado: `git tag -a f0 -m "F0 — Fundaciones"`.
- Release con notas desde `docs/releases/<fase>.md`.
- APK: artefacto de CI en F0; release firmado en F9/F10.

## Protocolo de bloqueo

Si falta un acceso:

1. No inventes credenciales ni resultados.
2. Escribe el bloqueo en `SESSION_HANDOFF.json` con `owner`, `impact` y `next_action`.
3. Continúa con tareas no bloqueadas.
4. Pide exactamente lo necesario (por ejemplo, `npx supabase login`, la publishable
   key real, o habilitar “Instalar vía USB” en MIUI).

## Handoff

Cada fase termina con:

- `SESSION_HANDOFF.json` actualizado.
- `CHANGELOG.md` actualizado.
- `ROADMAP.json` y documentos regenerados.
- Evidencia en `docs/evidence/<fase>/`.
- `docs/handoff/<siguiente>.md` con el prompt exacto de la siguiente sesión.
