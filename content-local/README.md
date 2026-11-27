# content-local — material propietario (ignorado)

Esta carpeta está **ignorada por Git** salvo este README. Sirve para enlazar la carpeta
local de documentos de Videojet sin copiarlos al repositorio.

En este equipo existe un junction:

```text
content-local/documentos-videojet
  → C:\Users\Sr_Hidalgo\Documents\documentos de videojet para usar en proyecto
```

Reglas:

- No copies manuales, IPB, imágenes, videos, STEP ni claves a Git.
- No ejecutes ingesta masiva sin autorización.
- Todo dato que salga de aquí necesita `source_ref`, checksum y revisión.
- El contenido autorizado para producción va al repo privado `factronics-vj-content`.
- La PWA solo descargará contenido con entitlement (F7).
