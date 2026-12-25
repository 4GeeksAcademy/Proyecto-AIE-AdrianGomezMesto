---
name: revision-aplicacion-accesibilidad
description: Guía buenas prácticas para revisar y mejorar accesibilidad web, especialmente HTML semántico, navegación por teclado y compatibilidad con lectores de pantalla.
---

# Revisión de accesibilidad web

Usa esta guía al crear o revisar interfaces web. Aplica convenciones generales de accesibilidad y busca alineación con WCAG 2.2 nivel AA cuando el alcance lo permita. No afirmes conformidad sin pruebas suficientes.

## Estructura y semántica

- Declara el idioma principal correcto en `<html lang="…">`; marca cambios de idioma dentro del contenido con `lang` cuando corresponda.
- Utiliza elementos HTML nativos con su propósito semántico: encabezados, listas, enlaces, botones, formularios, `header`, `nav`, `main` y `footer`.
- Proporciona un único encabezado principal claro (`h1`) y una jerarquía de encabezados lógica, sin elegir niveles solo por apariencia.
- Mantén landmarks claros y nombra regiones de navegación cuando haya más de una (`aria-label` o `aria-labelledby`).
- Evita añadir ARIA si HTML nativo resuelve la necesidad. Los roles, nombres y estados ARIA deben coincidir con el comportamiento real.
- Incluye un enlace visible al recibir foco para saltar al contenido principal, especialmente cuando hay navegación repetida.

## Teclado y foco

- Todas las funciones deben poder operarse con teclado, sin depender exclusivamente del ratón o de gestos.
- Conserva un orden de tabulación lógico y coherente con el orden de lectura. No uses `tabindex` positivo.
- Asegura que los enlaces, botones y controles tengan foco visible y que no quede oculto por encabezados fijos o superposiciones.
- Usa enlaces para navegar y botones para acciones. No simules controles interactivos con texto o elementos no operables.
- Evita trampas de teclado; si hay diálogos o componentes compuestos, implementa gestión de foco, cierre y retorno de foco apropiados.
- Los enlaces deben tener destino real y describirlo fuera de contexto. No uses `href="#"` ni destinos vacíos como sustitutos de enlaces pendientes.

## Lectores de pantalla y contenido

- Proporciona nombres accesibles concisos y significativos para controles y enlaces; evita textos ambiguos como «pulsa aquí».
- Para imágenes informativas, escribe `alt` que comunique su información o función. Para imágenes decorativas o redundantes, usa `alt=""`. No incluyas expresiones como «imagen de» salvo que aporten información.
- Los logos enlazados deben comunicar el destino o la marca sin duplicaciones innecesarias. Actualiza los textos alternativos provisionales al incorporar los recursos finales.
- Asocia etiquetas visibles a campos de formulario; explica formato, obligatoriedad y errores programáticamente y con texto. No uses placeholder como única etiqueta.
- Anuncia cambios de estado dinámicos de forma no intrusiva cuando sea necesario, sin abusar de regiones vivas.
- Expande abreviaturas cuando sean necesarias para entender el contenido y conserva un lenguaje claro y directo.

## Presentación y medios

- No comuniques información solo mediante color, posición, forma, sonido o animación; proporciona otra señal textual o visual accesible.
- Comprueba contraste suficiente para texto, controles, iconos e indicadores de foco. No dependas de colores apenas distinguibles.
- Permite ampliación de texto y zoom, reflujo en pantallas estrechas y espaciado personalizado sin pérdida de contenido o funcionalidad.
- Respeta `prefers-reduced-motion`; evita destellos, movimiento innecesario y reproducción automática con sonido.
- Añade subtítulos y, según el contenido, transcripciones o audiodescripción a medios pregrabados. Proporciona controles accesibles.
- Asegura que las áreas táctiles sean cómodas y separadas conforme a la guía WCAG aplicable.

## Verificación

- Revisa HTML semántico, nombres/roles/estados, encabezados, enlaces, etiquetas y mensajes de error.
- Recorre la interfaz solo con teclado y verifica orden, foco, activación y ausencia de trampas.
- Prueba con lector de pantalla y navegador representativos cuando sea posible; no supongas que un validador automático sustituye estas pruebas.
- Usa herramientas automáticas como apoyo para detectar problemas, no como prueba completa de accesibilidad.
- Repite las pruebas en móvil, con zoom y con preferencias de movimiento reducido cuando aplique.
- Registra hallazgos concretos, impacto, ubicación y cómo reproducirlos; distingue errores verificados de recomendaciones.
