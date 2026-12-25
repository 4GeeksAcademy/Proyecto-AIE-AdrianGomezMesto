---
name: revision-aplicacion-seo-geo
description: Guía de buenas prácticas para revisar y mejorar SEO técnico y contenido comprensible, verificable y útil para motores de búsqueda y sistemas generativos (GEO).
---

# Revisión de SEO y GEO

Aplica estas convenciones generales al crear o revisar páginas. GEO se entiende aquí como optimización de contenido para que sistemas generativos puedan descubrirlo, interpretarlo y citarlo con precisión; no existe un marcado que garantice inclusión o posicionamiento en respuestas de IA.

## SEO técnico y metadatos

- Define un `<title>` único, conciso y fiel al propósito de la página; prioriza claridad y evita acumulaciones artificiales de palabras clave.
- Escribe una descripción meta única, informativa y coherente con el contenido visible. Puede influir en el fragmento mostrado, pero no garantiza una clasificación concreta.
- Establece el idioma principal con `lang` y usa codificación UTF-8 y viewport móvil.
- Mantén una URL estable y legible; configura una URL canónica absoluta cuando se conozca la URL pública definitiva y evita declarar una canónica ficticia.
- Usa enlaces internos descriptivos, navegables y con destinos reales. Evita enlaces vacíos, enlaces rotos y texto ancla genérico.
- Asegura que el contenido esencial esté disponible como HTML rastreable y que las páginas no estén bloqueadas accidentalmente por `robots.txt`, `noindex` o autenticación cuando deban indexarse.
- Optimiza rendimiento, seguridad, diseño adaptable y Core Web Vitals. Sirve imágenes dimensionadas y comprimidas, y utiliza formatos adecuados sin sacrificar calidad.
- Añade Open Graph y tarjetas sociales solo con URL, imagen, título y descripción correctos; estos metadatos apoyan la presentación al compartir, no sustituyen el SEO.
- Cuando el sitio crezca, mantén sitemap XML, reglas de rastreo y redirecciones coherentes con las URLs reales. No publiques mapas con páginas inexistentes.

## Contenido y relevancia

- Escribe contenido original, útil, preciso y orientado a las necesidades reales de las personas. Evita repetición de palabras clave, texto generado para manipular ranking o páginas puerta.
- Usa un encabezado principal claro y una jerarquía de secciones lógica. Los encabezados deben describir el contenido que sigue.
- Incluye términos del negocio y ubicación solo cuando sean naturales, relevantes y verídicos; no inventes servicios, platos, premios, precios, horarios ni ubicaciones.
- Mantén información importante actualizada y consistente entre la web, perfiles oficiales y directorios externos.
- Diferencia datos corporativos de datos específicos de cada sucursal. Para búsquedas locales, publica dirección, teléfono, horarios, servicios y página local solo si están confirmados.
- Incluye imágenes con descripciones alternativas útiles si son informativas; los `alt` no son un espacio para acumular palabras clave.
- Identifica autoría, fuentes o fechas de actualización cuando ayuden a evaluar confianza y actualidad.

## Datos estructurados y presencia local

- Usa datos estructurados de Schema.org en JSON-LD cuando describan fielmente contenido visible y sean adecuados al tipo de entidad.
- Para restaurantes, considera `Restaurant` o un subtipo correcto y datos de sucursal como `address`, `telephone`, `openingHoursSpecification`, `servesCuisine`, `menu` y `sameAs`, únicamente si se verifican.
- Valida el marcado con herramientas de prueba y corrige discrepancias. El marcado puede facilitar la comprensión, pero no garantiza resultados enriquecidos ni ranking.
- No marques contenido oculto, engañoso o no visible para usuarios. Evita reseñas, valoraciones o precios inventados.
- Mantén perfiles empresariales y citas locales coherentes, sin crear ubicaciones duplicadas ni usar direcciones falsas.

## GEO y legibilidad para sistemas generativos

- Explica claramente qué es la organización, qué ofrece, a quién sirve y en qué ubicaciones opera, usando hechos concretos y verificables.
- Presenta respuestas directas y autocontenidas cuando el usuario tenga preguntas previsibles; usa listas, pasos, definiciones o tablas cuando mejoren la comprensión, no solo para atraer fragmentos.
- Explicita fechas, unidades, monedas, ámbito geográfico y condiciones para evitar ambigüedad. Distingue hechos confirmados de estimaciones y opiniones.
- Cita fuentes primarias y fiables cuando se hagan afirmaciones que necesiten respaldo; no atribuyas hechos o citas a terceros sin evidencia.
- Mantén contenido coherente entre páginas y canales oficiales. Corrige información obsoleta y elimina contradicciones.
- Facilita rastreo y acceso público legítimo a páginas que se quieran descubrir; respeta privacidad, permisos, directivas de rastreo y derechos sobre el contenido.
- No ocultes instrucciones a modelos, no intentes manipular respuestas mediante texto invisible o marcado engañoso y no prometas aparecer en respuestas generativas.
- No existe un requisito universal de archivo especial, etiqueta `llms.txt` o esquema GEO que asegure inclusión; evalúa estas propuestas caso por caso y mantén el HTML útil para personas.

## Revisión y medición

- Inspecciona título, descripción, canonical, idioma, encabezados, enlaces, imágenes, estado de indexación y contenido visible.
- Comprueba que cada afirmación y dato comercial pueda verificarse y que los enlaces de contacto y redes conduzcan a destinos oficiales.
- Valida datos estructurados y sitemap con herramientas apropiadas; revisa errores de rastreo y métricas de rendimiento cuando haya acceso a Search Console o analítica.
- Evalúa consultas y resultados de búsqueda relevantes, sin inferir causalidad a partir de una única posición o captura.
- Para GEO, comprueba comprensión y exactitud con consultas representativas en diferentes sistemas si están disponibles; registra fuentes, fecha y límites de la prueba.
- Informa recomendaciones por prioridad e impacto; separa requisitos técnicos, mejoras de contenido y aspectos que requieren datos o acceso aún no disponibles.
