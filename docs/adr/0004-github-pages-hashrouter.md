# ADR 0004 — GitHub Pages y HashRouter

- **Estado:** aceptada
- **Fecha:** 2026-11-26

## Contexto

El portal y la PWA deben publicarse sin servidor propio en F0. GitHub Pages no permite
reescribir rutas arbitrarias hacia `index.html` en todos los casos.

## Decisión

- Portal en la raíz del repo Pages y PWA en `/tecnico/`.
- `HashRouter` en ambos para que las rutas funcionen sin configuración de servidor.
- Vite `BASE_PATH` distinto por app en el workflow de despliegue.
- Se copia `index.html` a `404.html` como respaldo.

## Consecuencias

- URLs con `#/` (por ejemplo `/#/roadmap`). Es aceptable en F0.
- Si en F1/F10 se necesita SEO profundo, se puede migrar a un host con rewrites y
  BrowserRouter mediante un ADR nuevo.
- El service worker de la PWA queda con scope `/factronics-hub/tecnico/`.
