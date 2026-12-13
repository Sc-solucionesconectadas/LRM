# Publicación e infraestructura

## 2026-12-13 · Actualización de LMR

La versión funcional `7ab4413` de `main` se compiló con `npm run build:demo` y se publicó con `npm run deploy:demo`. Las cinco páginas y los 85 recursos se comprobaron en el dominio de la demo. La cabecera `X-Solution-Revision` coincide con el manifiesto. Se verificaron el filtro, la ficha de tableros y el acceso a Contacto en seis anchos de pantalla. El formulario se mantuvo sin envíos durante las pruebas.

El panel comprueba la versión de GitHub al consultar LMR. Para cambios directos en el repositorio, verificar por separado el despliegue público y el contenido de la demo.

## 2026-11-18 — Corrección21 de fichas completas

[[21_Fichas_Completas_Demo]]: commit296013bea677ae2f5f7c4382972c43901090fad1, build525ec2cf-c037-4f06-be2c-b89f9dc5cd89 completed/success, versión2c47ae4c-dc7f-467a-8456-0966f8a22a7d. Demo preview ahora incluye ejemplos explícitos de textos/fotos para mostrar toda la ficha igual al local; producción definitiva no los admite.84 recursos correctos y seis dossiers iguales por hash, doce casos responsive de fichas correctos. Noindex, exclusión de material privado y destino institucional conservados; cero envíos/activaciones. Cierre documental en commit posterior sin cambios de interfaz, comprobar su check.

## 2026-11-18 — Mejoras16–19 publicadas

[[20_Publicacion_Mejoras_LMR]]: commit funcional de81c031cff917e50d0ae13d87f568f015d6ccf1, check GitHub Workers Builds completed/success, build4ccf918c-08a8-41b2-ae6c-96fa7b42cad4. URL https://lmr-demo.scsolucionesconectadas.com.ar/ confirmada:84 recursos/diez casos responsive y navegación/modales correctos. Fuente/flujo Git y Worker existentes sin cambios; sin tocar DNS/plan/dominio final. Formulario ahora dirigido al correo institucional por pedido previo; cero envíos/activaciones y recepción aún no validada. Noindex y exclusión de ejemplos/material privado conservados. Este estado supera las notas históricas de transporte vacío. Cierre documental en commit posterior, comprobar también su check.

## 02/11/2026 — Mejoras publicadas y verificadas

Commitfbf4e78, check Cloudflare completed/success, build1eb6699f-8ac4-4039-a9e4-a57d7b490ddd. 84 recursos públicos correctos y revisión conjunta de62 casos responsive. Evidencia en [[15_Actualizacion_Demo_Publica]]. Transporte vacío/noindex conservados; sin correos/activaciones o cambios de DNS/plan/dominio final. Documentación de cierre sincronizada mediante un commit posterior sin cambios funcionales.

## 02/11/2026 — Actualización de mejoras autorizada

Publicar [[14_Funcionalidad_y_Calidad]] mediante el flujo main → lmr-demo. Ver [[15_Actualizacion_Demo_Publica]] para el resultado vigente. Conservar endpoint vacío/noindex; no modificar dominios finales o servicio de correo.

## Demo pública — 02/11/2026

- URL: https://lmr-demo.scsolucionesconectadas.com.ar/.
- Worker: lmr-demo, solo archivos estáticos, sin script de aplicación ni base de datos.
- URL técnica: https://lmr-demo.contacto-solucionesconectadas.workers.dev/.
- Dominio personalizado de la zona existente de SC, creado sin modificar raíz, MX, TXT de correo ni servidores DNS.
- Primera publicación manual: versión 5a1b24df, mostrada como 100% lista.
- Configuración reproducible: deploy/lmr-demo/wrangler.jsonc, ruta raíz, auto-trailing-slash y 404-page.
- Artefacto: 84 archivos/2.295.626 bytes; ZIP de 2.061.867 bytes. No incluye fuentes, docs, credenciales, i-Solution o material pendiente de permiso.
- X-Robots-Tag noindex/nofollow/noarchive, meta robots noindex y robots.txt Disallow: /. Cloudflare añade contenido administrado a robots.txt; conservar la directiva final y no exigir igualdad binaria de ese único archivo.
- Las otras 81 respuestas verificadas coinciden con sus archivos locales; cinco páginas x tres anchos (390/768/1365) sin overflow, imágenes rotas ni errores JavaScript. Formulario disabled y endpoint vacío en la demo. No se realizaron envíos.

## GitHub y publicación automática — verificada

Repositorio https://github.com/Scsolucionesconectadas/LRM, main, raíz /.

Aplicación oficial Cloudflare Workers and Pages instalada con Only select repositories → LRM, no todos los repositorios. No copiar secretos al proyecto.

Build: `npm run check && npm test && npm run build:demo`. Deploy: `npx --yes wrangler@4.156.1 deploy --config deploy/lmr-demo/wrangler.jsonc`. Cloudflare realiza instalación npm según lockfile. Node 22 fijado en .nvmrc.

Primer commit subido: bc8ce28f751f623058f588b232d58d38ec2fd72e. Check GitHub Workers Builds: lmr-demo completed/success; build dd06484c-14f5-4e77-a755-713d02595ee0, duración aproximada58s, versión8367edaa lista. La URL personalizada responde200 con X-Robots-Tag noindex. La subida se hizo con la cuenta autorizada Scsolucionesconectadas y autenticación aislada; el primer intento desde otra cuenta recibió403 y no modificó el remoto.

Validación posterior a Git: recursos200 y cabeceras correctas. Al comparar Windows con el build Linux, normalizar CRLF/LF en textos. La tarjeta PNG social se genera con fuentes del entorno; comprobar formato PNG1200x630, no imponer igualdad binaria entre sistemas operativos. Estos matices no representan archivos ausentes o una versión equivocada. Las notas finales se suben en un segundo commit para verificar otra activación del flujo.
