# UI, UX y diseño

## 2026-12-13 · Contenido editable

El inicio distingue título corto y resumen de los textos extensos del servicio. Los vínculos de las tarjetas, el diagrama y los accesos del encabezado comprueban el destino antes de agregar un ancla. Una imagen cargada tiene prioridad sobre la ilustración e incluye texto alternativo. Las categorías sin servicios se omiten.

## 2026-12-13 · Tableros de comando y control

La tarjeta y el diálogo de Servicios usan una ilustración de catálogo con texto alternativo. El archivo `apps/lmr/assets/source/tablero-comando.png` se sirve en WebP de 240, 480 y 1000 px. Se muestra completo con `object-fit: contain`. La alternativa de la lámina compartida también es un tablero. El efecto de acercamiento respeta la preferencia de movimiento reducido.

Inicio muestra un ícono de tablero con pulsadores y alinea las etiquetas MT, BT y Control en pantallas de hasta 1180 px. El gráfico para compartir presenta «Ingeniería y ejecución» y el alcance «Energía · Control · Comunicaciones».

**Instrucción de generación de la ilustración** (herramienta integrada ImageGen)

> Ilustración de catálogo industrial para una tarjeta web, render 3D fotorrealista apaisado 2:1, fondo blanco puro con sombra suave. Un único tablero de comando electromecánico para motores, gris claro con detalles azul industrial, visto en tres cuartos levemente desde arriba. A la derecha el gabinete metálico abierto muestra tres contactores con sus relés térmicos, borneras y cableado azul ordenado en canaletas grises. A la izquierda la puerta entreabierta deja ver su frente con pulsadores físicos verdes y rojos y selectores negros. Composición horizontal centrada, equipo entero con márgenes blancos finos, iluminación de estudio, bordes nítidos. Sin pantallas, PLC, módulos digitales, textos, marcas, personas ni otros objetos.

## 2026-12-13 · Portada de Servicios

El título «Ingeniería y ejecución» destaca la ejecución en celeste. El texto presenta las instalaciones eléctricas, el control y las comunicaciones. El título y el párrafo equilibran sus líneas con CSS. Los tres rótulos inferiores usan la separación de la lista, sin el margen adicional de los elementos consecutivos. Se conservan las acciones para ver especialidades y consultar un proyecto.

## 2026-12-13 · Inicio y Empresa

Las flechas del carrusel disponen de espacio lateral en celulares. La grilla del equipo muestra cuatro columnas desde 1280 px, dos en tamaños intermedios y una hasta 760 px. Las tarjetas sin retrato usan iniciales. Cada integrante muestra solo sus medios de contacto disponibles. El teléfono usa un enlace de llamada cuando falta un WhatsApp explícito. Los correos largos permiten un salto antes de la arroba.

## Corrección21 de fichas públicas — 2026-11-18

La demo debe mostrar también los apartados pendientes y tres fotos de posición en cada popup, como el local. Se corrigió el flag del artefacto sin alterar diseño ni datos reales. Cinco apartados, galería manual y controles presentes en las seis fichas; comparación de HTML normalizado por hash6/6 y doce casos1440/390 sin desbordes. [[21_Fichas_Completas_Demo]]. Ejemplos explícitos solo para demo/revisión; producción definitiva sin ejemplos.

## Publicación20 — 2026-11-18

Diseño16–19 ya publicado con autorización: hero/aire de Servicios, introducción por rubros, CTA destacado y seis fichas de proyectos. Diez casos públicos1440/390 sin overflow/errores; menú, filtros y cierres correctos. Ejemplos de texto/fotos permanecen locales; la web muestra solo datos confirmados. [[20_Publicacion_Mejoras_LMR]].

## Revisión local19 — 2026-11-18

[[19_Revision_Visual_y_Maqueta_Proyectos]]: separación de68/44px del hero de Servicios; tarjeta azul con botón blanco en la invitación de Proyectos. Datos generales a todo el ancho, relato/galería en columnas y móvil apilado. Ejemplos de campos/fotos solo en modo `--review`, con textos explícitos y borde discontinuo; contenido real prioritario. Galería manual accesible con flechas, miniaturas, Home/End; sin nuevos controles de pausa ni dependencias. QA1440/768/390 sin overflow, hover con contraste y cierres Escape/exterior correctos. Sin publicar.

## Etapa local18 — 2026-11-18

[[18_Hero_Servicios_Proyectos_y_Contacto]]: hero de Servicios, introducción por rubros y seis popups con alcance confirmado. Modelo opcional de cliente/ubicación/objetivo/solución/resultado y galería compatible con panel. Formulario local y artefacto futuro dirigidos a infolmr@solution.com.ar, sin aviso inicial y sin enviar solicitudes o activaciones. Recepción no validada; no prometer Recibidos. 36 pruebas/check/build y QA1440/390 correctos; panel 26 pruebas, 155 registros/cuatro borradores preservados. **LMR sigue local, sin publicación**: este turno autoriza publicar i-Solution. No modificar ERP, dominio, DNS, cuentas o archivos privados.


## 02/11/2026 ? Formato desde panel

Las plantillas admiten B/I opcional conservando estilos por defecto y atributos planos. Misma presentación al abrir fichas. [[17_Formato_Editorial_Panel]].

## 02/11/2026 — Cierre local de funcionalidad y calidad

Se conserva la paleta, tipografía, heros, tarjetas y animaciones aprobadas de LMR. El cambio visible principal es la validación de Contacto: mensajes de 14 px junto al campo y resumen con enlaces, foco visible y texto de error además del color. Funciona con teclado y en móvil, sin desplazar el diseño general.

Se conserva la relación entre servicio, ventana de detalle y retorno del foco. La validación no altera el diseño de Inicio o Empresa.

Revisión conjunta: 31 páginas / cuatro anchos / 124 casos sin desbordes, axe-core sin infracciones automáticas en las reglas ejecutadas. Revisión manual representativa de heros y errores móviles. Galerías/servicios accesibles por teclado y contenido disponible sin JavaScript; preferencias de reducción de movimiento conservadas. No agregar botón visible de pausa o reducción de animaciones por este trabajo.

Detalle y límites en [[14_Funcionalidad_y_Calidad]]. Recursos/fotos originales y revisión final del material que entregue el cliente permanecen pendientes; no inventarlos.

## 02/11/2026 — Portada de servicio y cantidad dinámica

El renderizador admite foto individual opcional con fallback al atlas y calcula el número desde las tarjetas activas. Adaptación para panel separado; sin cambios de contenido/diseño original ni publicación. Ver [[16_Adaptador_Servicios_Para_Panel_Local]].
