# Bitácora de LMR

## 2026-12-13 · Etapa 2 del panel

El inicio usa hasta cuatro servicios en orden, prioriza los elegidos y completa con los visibles. Los accesos a especialidades retiradas llevan al listado. Las fichas de proyecto se abren desde el inicio aunque no tengan fotos. Cinco ilustraciones se guardaron con los píxeles de sus recortes originales para que el panel y la web puedan usar la misma portada.

Se verificaron los destinos al ocultar cada servicio y con dos servicios visibles. El validador ahora admite cantidades variables, altas con foto propia y proyectos sin datos internos. Las pruebas en QA usan su propio inventario de publicaciones y borradores.

## 2026-12-13 · Versión de la demo

Se asignó la revisión `d302f39c-e31b-4807-92ca-6575c2f33865` en `content/lmr/panel-media.json` a la actualización conjunta de marcas, equipo y servicios. Para verificar el despliegue, comparar la cabecera `X-Solution-Revision` de la demo con el manifiesto de `main` y el contenido de Empresa y Servicios con el sitio generado.

## 2026-12-13 · Tableros de comando y control

En `content/lmr/{textos,site,servicios,servicios-ui}.json` se reemplazó la oferta de programación por montaje y conexionado de tableros. Se retiraron de la ficha general las prestaciones de software y calibración no confirmadas. Las seis fichas de proyectos se conservaron. El filtro `automatizacion-control`, el ancla `#automatizacion` y el parámetro `?servicio=automatizacion` siguen siendo compatibles con los enlaces existentes.

Los cambios en `apps/lmr/services-page.mjs`, `apps/lmr/visuals.mjs`, `shared/styles/home.css` y `shared/styles/services-catalog.css` acompañan la nueva ilustración de [[10_UI_UX_Diseno]]. `scripts/build.mjs` y `shared/layout.mjs` generan la vista previa social y su texto alternativo. `tests/site.test.mjs` comprueba la oferta, el recurso, la consulta y los datos estructurados.

Se verificaron los accesos de Inicio, la apertura y el cierre de la ficha, el filtro y la selección del servicio en Contacto en Chrome a 320, 390, 768, 1024, 1280 y 1440 px. Sin envíos, cambios en otras aplicaciones ni publicación.

Pasaron `npm run check`, las 39 pruebas y `npm run build:demo`. Se comprobaron 250 referencias locales a páginas y recursos de la demo. La vista local, el paquete de demo y la compilación de prueba de producción quedaron sin menciones a PLC en HTML, CSS, JavaScript y JSON.

## 2026-12-13 · Ingeniería y ejecución

Se actualizó la portada de Servicios en `content/lmr/textos.json` y `shared/styles/services-catalog.css`. El título abarca todas las especialidades. La bajada explica el trabajo del plano a la puesta en marcha. Se adaptó `tests/site.test.mjs` para validar el alcance de la portada sin exigir la sigla PLC en Servicios.

Se revisaron las cinco páginas y las seis fichas de proyectos. El seguimiento de los cambios de alcance está en [[05_Pendientes]]. Cambios locales, sin publicación.

Pasaron `npm run check`, las 39 pruebas y `npm run build:demo`. En Chrome se comprobaron los enlaces, la alineación de los rótulos y la ausencia de desbordes en ocho anchos de 320 a 1440 px.

## 2026-12-13 · Marcas y equipo de LMR

Sobre la última publicación del panel se actualizaron `content/lmr/site.json`, `empresa.json` y `textos.json`. Se retiró del listado general el número asociado al integrante que salió del equipo. Se incorporaron los originales de [NOTIFIER by Honeywell](https://buildings.honeywell.com/es/es/products/by-brand/notifier) y [Prysmian](https://www.prysmian.com/en/media), en su versión para fondo blanco. El build genera las variantes WebP.

Los componentes de Empresa, los estilos de Inicio y Empresa y la validación admiten datos parciales. Las pruebas de integración comprueban los enlaces por tarjeta y los logos a partir de las respectivas listas. Ver [[10_UI_UX_Diseno]].

Pasaron `npm run check`, las 39 pruebas de `npm test` y `npm run build:demo`. En Chrome se comprobaron las fichas de 320 a 1440 px y el carrusel en escritorio y celular. Versión local pendiente de publicación.

## 2026-11-18 — Corrección21 de fichas públicas

La demo20 ocultaba ejemplos al forzar projectPlaceholders:false; usuario necesitaba ver toda la estructura que aprobó en local. Se activa true solo en demo provisional, manteniendo fuente privada excluida y producción definitiva sin ejemplos. Commit296013b, build525ec2cf-c037-4f06-be2c-b89f9dc5cd89 success.39 pruebas/check/build,84 recursos y comparación de seis dossiers por hash iguales al local. Doce casos1440/390 de apartados/galería/cierres correctos. Cero correos;155 registros/cuatro borradores del panel conservados en refresco de hash. [[21_Fichas_Completas_Demo]] documenta causa y evidencia.

## 2026-11-18 — Publicación20 verificada

Publicado el conjunto16–19 por pedido explícito. Commit funcional de81c03, build4ccf918c-08a8-41b2-ae6c-96fa7b42cad4, check completed/success.39 pruebas/check/build correctos;84 recursos y diez casos responsive, filtros, menú móvil, seis fichas y CTA de Contacto verificados en la demo pública. Ejemplos/material privado excluidos, noindex conservado; destino institucional configurado sin envíos/activaciones. Sin DNS, dominio final, panel o ERP. [[20_Publicacion_Mejoras_LMR]]; se sincroniza la documentación en un commit posterior sin cambios funcionales.

## 2026-11-18 — Revisión local19

Más separación del catálogo de Servicios, CTA de Proyectos en tarjeta azul y modo de revisión para completar los campos/fotos aún ausentes. Reorganizada la ficha para que datos/relato/galería no compitan por las mismas celdas del grid. Datos originales intactos;39 pruebas/check/build:demo correctos, QA1440/768/390 y seis popups con galería manual y cierres válidos. Renderizadores del panel refrescados conservando155 registros/cuatro borradores. [[19_Revision_Visual_y_Maqueta_Proyectos]] lista archivos, capturas y límites. Sin publicación ni envíos.

## Etapa local18 — 2026-11-18

[[18_Hero_Servicios_Proyectos_y_Contacto]]: hero de Servicios, introducción por rubros y seis popups con alcance confirmado. Modelo opcional de cliente/ubicación/objetivo/solución/resultado y galería compatible con panel. Formulario local y artefacto futuro dirigidos a infolmr@solution.com.ar, sin aviso inicial y sin enviar solicitudes o activaciones. Recepción no validada; no prometer Recibidos. 36 pruebas/check/build y QA1440/390 correctos; panel 26 pruebas, 155 registros/cuatro borradores preservados. **LMR sigue local, sin publicación**: este turno autoriza publicar i-Solution. No modificar ERP, dominio, DNS, cuentas o archivos privados.


## 2026-11-02 ? Soporte de formato editorial17

Helper de rangos B/I escapados y adaptación de plantillas, títulos de diálogos y pies de galerías; referencias ocultas no rompen Empresa.36 tests/check/build:demo y preview privado correctos. Sin datos/medios/PDF/emails/deploy. [[17_Formato_Editorial_Panel]].

## 2026-11-02 — Adaptación de servicios para panel local

services-page.mjs/services-catalog.css admiten portada individual y cantidad dinámica, conservando atlas.36 pruebas/check/build:demo correctos y altas QA en plantilla real. Sin cambios de datos/fotos/PDF/correo/publicación. Ver [[16_Adaptador_Servicios_Para_Panel_Local]].

## 02/11/2026 — Mejoras publicadas y verificadas

Commitfbf4e78, check Cloudflare completed/success, build1eb6699f-8ac4-4039-a9e4-a57d7b490ddd. 84 recursos públicos correctos y revisión conjunta de62 casos responsive. Evidencia en [[15_Actualizacion_Demo_Publica]]. Transporte vacío/noindex conservados; sin correos/activaciones o cambios de DNS/plan/dominio final. Documentación de cierre sincronizada mediante un commit posterior sin cambios funcionales.

## 2026-11-02 — Publicación de mejoras solicitada

El usuario autoriza actualizar la demo pública con las mejoras locales. Preparación y verificación en [[15_Actualizacion_Demo_Publica]]; se conservan transporte vacío/noindex y documentos originales. No ampliar operación, plan o dominio final por esta tarea.

## 2026-11-02 — Funcionalidad y calidad, puntos 1–4

Implementación local descrita en [[14_Funcionalidad_y_Calidad]], conservando diseño/datos/documentos aprobados. 36 pruebas/check/build:demo correctos. 31 páginas/124 casos responsive y revisión axe-core conjunta sin infracciones automáticas detectadas; teclado, fallback sin JavaScript y errores de formulario comprobados. Transporte simulado/interceptado, sin correos/activaciones. Sin commit/push/DNS o desarrollo de operación/dominio. UI documentada en [[10_UI_UX_Diseno]].

## 2026-11-02 — Separación y conexión de publicación

**Pedido:** subir LMR a Scsolucionesconectadas/LRM y vincular las modificaciones con su demo de Cloudflare.

**Cambios:** copia independiente de fuentes LMR, recursos, JSON y pruebas. package/lock propios y puerto local 4174. Configuración de Worker, generador de demo noindex y paquete ZIP portable. README/AGENTS/Obsidian para retomar desde esta carpeta. No se importan i-Solution, presupuestos, .env.local o fotos sin permiso.

**Validaciones locales:** npm ci sin vulnerabilidades reportadas; check correcto; 35 pruebas correctas. La revisión pública anterior pasó cinco páginas por tres anchos y 82 recursos, con robots.txt administrado por Cloudflare. No envíos de correo.

**Resultado:** bc8ce28 subido a main y Workers Builds: lmr-demo completed/success, build dd06484c-14f5-4e77-a755-713d02595ee0, versión8367edaa lista. Resuelto403 de otra sesión mediante login oficial del usuario como Scsolucionesconectadas en configuración aislada y helper local, sin modificar credenciales globales. Las notas finales se sincronizan en un segundo commit y se comprueba su build antes de cerrar.
