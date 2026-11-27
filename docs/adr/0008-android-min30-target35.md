# ADR 0008 — Android teléfono, tablet y TV

- **Estado:** aceptada
- **Fecha:** 2026-11-26

## Contexto

La app debe funcionar en teléfono, tablet y TV. El parque conocido incluye Android 14 y
se quiere evitar fragmentación innecesaria.

## Decisión

- Kotlin + Jetpack Compose.
- Paquete `com.factronics.hub`.
- `minSdk 30`, `targetSdk 35`, `compileSdk 35`.
- Tema oscuro industrial y layouts adaptativos.
- F0 solo teléfono/tablet; TV/D-pad, plegables y biometría se trabajan en F9.

## Consecuencias

- Se cubre Android 11+.
- Los emuladores de TV y system-images no están instalados en F0; las pruebas de TV son
  posteriores.
- La firma release y el keystore quedan para F9/F10 y nunca se commitean.
