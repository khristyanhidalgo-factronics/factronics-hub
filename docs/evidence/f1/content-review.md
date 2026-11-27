# F1 — Revisión de contenido y fuentes

**Fecha:** 2026-11-26
**Fase:** F1 — Portal público e identidad
**Objetivo:** dejar trazabilidad de lo publicado, distinguir hechos confirmados de
pendientes y demostrar que no se inventaron personas, fechas, cifras, logos ni datos
legales.

> Regla aplicada: si un dato no está confirmado, se marca `PENDIENTE` y no se publica
> como hecho.

## Hechos confirmados y fuente

| Dato publicado | Fuente | Estado |
| -------------- | ------ | ------ |
| Factronics Venezuela es el proyecto/organización de origen. | Documentación F0, `AGENTS.md`, `README.md`. | Confirmado |
| “Distribuidor oficial Videojet en Venezuela” es una mención factual aportada por Factronics. | Comunicación de Factronics (Khristyan Hidalgo) y textos F0 del portal. | Confirmado como dato aportado; autorización escrita de marca `PENDIENTE` |
| F0 se completó el 2026-11-26. | `ROADMAP.json`, `docs/evidence/f0/verification-summary.md`. | Confirmado |
| F1 se completó el 2026-11-26. | `ROADMAP.json`, evidencia F1. | Confirmado |
| Los módulos calculadora, partes, 3D, academia, biblioteca y perfiles corresponden a F3–F8. | `ROADMAP.json`, fases F3–F8. | Confirmado |
| Los certificados son de Factronics Academy, no de Videojet. | `DECISIONS.md`, textos legales F0/F1. | Confirmado |
| El portal no usa telemetría; guarda tema e idioma en `localStorage`. | `apps/portal/src/lib/theme.ts`, `packages/i18n/src/I18nProvider.tsx`. | Verificado en código |
| El correo de contacto es `khristyan.hidalgo@factronics.com.ve`. | Configuración y documentos del repositorio. | Confirmado |
| No hay logos, fotos del equipo ni fotos reales del 1880C. | `SESSION_HANDOFF.json` (bloqueo B-004), ADR 0006. | Confirmado |

## Decisiones de contenido

- **Equipo:** no se publicaron nombres, roles ni fotos. La página `/equipo` muestra
  “Equipo en incorporación” y explica qué falta: nombre, rol, autorización escrita,
  foto opcional y revisión final.
- **Historia:** no se inventaron fechas fundacionales ni anécdotas. `/historia` muestra
  el punto de partida confirmado y los hitos verificables de F0/F1 tomados del roadmap.
- **Misión:** se redactó como borrador editorial y así se marca en el portal. No es una
  cita atribuida a una persona. La validación final de Khristyan queda pendiente al
  aprobar el release; no se presenta como texto aprobado.
- **Videojet:** solo se usa la mención factual de distribuidor oficial. No hay logos,
  capturas, manuales ni material gráfico de Videojet.
- **Roadmap:** los títulos, objetivos y criterios se mantienen en español como fuente
  canónica. La interfaz y la navegación tienen paridad ES/EN; la página advierte que el
  corpus del roadmap no se tradujo en F1.
- **Legal:** es un borrador de trabajo, no un aviso legal definitivo. No se inventaron
  razón social, RIF, domicilio, registro mercantil ni jurisdicción.

## Datos marcados PENDIENTE

- Razón social del titular.
- RIF.
- Domicilio legal.
- Registro mercantil.
- Jurisdicción aplicable.
- Autorización escrita de uso de marca Videojet.
- Revisión legal profesional.
- Fechas e hitos fundacionales de la empresa.
- Nombres, roles, fotos y autorizaciones del equipo.
- Licencia legal del código (decisión pendiente desde F0).

## Contenido que no se publicó

- Manuales, imágenes de manuales, boletines, videos o STEP.
- Números de parte, fórmulas, compatibilidades o cálculos técnicos.
- Fotos de personas, logos de terceros, testimonios o cifras comerciales.
- Secretos, `service_role`, PAT, keystores o APK.
- Contenido del repositorio privado `factronics-vj-content` o de `content-local/`.

## Mapa de rutas públicas

| Ruta | Propósito | Estado |
| ---- | --------- | ------ |
| `/` | Home narrativo, propuesta de valor, ecosistema, hitos y confianza. | Publicada |
| `/historia` | Hechos confirmados, hitos del proyecto y pendientes de la historia. | Publicada |
| `/ecosistema` | Seis módulos con fase, estado y entregables desde `ROADMAP.json`. | Publicada |
| `/equipo` | Estado vacío honesto “equipo en incorporación”. | Publicada |
| `/novedades` | Releases enlazados a `CHANGELOG.md` y `docs/releases/`. | Publicada |
| `/roadmap` | Dashboard con filtros, progreso calculado y enlaces de release. | Publicada |
| `/roadmap/:phaseId` | Detalle de fase con subfases, riesgos y evidencia. | Publicada |
| `/legal` | Borrador legal y de privacidad con datos `PENDIENTE`. | Publicada |
| `*` | 404 con recuperación a inicio, roadmap y ecosistema. | Publicada |

## Verificación de no invención

- No hay personas ficticias ni fotos de stock.
- No hay fechas de fundación ni cifras comerciales.
- No hay logos ni material de Videojet.
- No hay datos técnicos del 1880C.
- No hay testimonios.
- No hay datos legales no confirmados presentados como definitivos.
