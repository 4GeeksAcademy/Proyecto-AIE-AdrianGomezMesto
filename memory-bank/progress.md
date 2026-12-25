## 1. Skill obligatoria de auditoria precommit

- **Usuario:** adriangm23
- **Fecha:** 2026-11-29
- **Agente de IA:** GitHub Copilot
- **Proceso:**
  1.  Revisadas las instrucciones del repositorio y las reglas aplicables en [AGENTS.md](../AGENTS.md) y [Rule1-RegistroDeProgreso.md](../.agents/rules/Rule1-RegistroDeProgreso.md).
  2.  Creada la skill [auditoria-practicas-agente](../.agents/skills/auditoria-practicas-agente/SKILL.md) para detectar incumplimientos antes de cada commit.
  3.  Registrada su invocacion obligatoria en [AGENTS.md](../AGENTS.md).

## 2. Documentación del contexto tecnológico de Brasaland Digital

- **Usuario:** solicitante de la sesión (nombre no indicado).
- **Fecha:** 2026-12-04
- **Agente de IA:** GitHub Copilot
- **Proceso:**
  1. Se distinguieron las herramientas del [entorno de desarrollo](../.devcontainer/devcontainer.json) de los componentes previstos en la [guía del proyecto](../README.es.md).
  2. Se documentaron el inventario, las recomendaciones y el primer recorrido de prueba en el [contexto tecnológico](./techContext.md).

## 3. Conversión del contexto tecnológico a viñetas

- **Usuario:** solicitante de la sesión (nombre no indicado).
- **Fecha:** 2026-12-04
- **Agente de IA:** GitHub Copilot
- **Proceso:** se convirtieron las tablas y los párrafos del [contexto tecnológico](./techContext.md) en listas, conservando las secciones y los enlaces.

## 4. Regla sobre el formato de los documentos Markdown

- **Usuario:** solicitante de la sesión (nombre no indicado).
- **Fecha:** 2026-12-04
- **Agente de IA:** GitHub Copilot
- **Proceso:** se consultó el formato preferido y se redactó la [regla de formato Markdown](../.agents/rules/Rule2-FormatoDeDocumentosMarkdown.md) con un párrafo y una lista de opciones.

## 5. Estructura HTML de la landing page de Brasaland

- **Usuario:** solicitante de la sesión (nombre no indicado).
- **Fecha:** 2026-12-22
- **Agente de IA:** GitHub Copilot
- **Proceso:**
  1. Se revisaron el [briefing de Brasaland](../BRIEFING.md), las instrucciones del repositorio y las reglas aplicables.
  2. Se implementó en [index.html](../uis/web/index.html) la estructura semántica en español: navegación, presentación, historia, beneficios, contacto, redes sociales y pie de página, sin CSS ni JavaScript.
  3. Se validó el archivo con los diagnósticos disponibles; no se encontraron errores.

## 6. Skills de revisión de accesibilidad y SEO/GEO

- **Usuario:** solicitante de la sesión (nombre no indicado).
- **Fecha:** 2026-12-22
- **Agente de IA:** GitHub Copilot
- **Proceso:**
  1. Se consultaron las instrucciones del repositorio, el briefing y las reglas aplicables.
  2. Se creó la guía de buenas prácticas de accesibilidad en [RevisiónAplicación-Accesibilidad/SKILL.md](../.agents/skills/RevisiónAplicación-Accesibilidad/SKILL.md), con criterios semánticos, teclado, lectores de pantalla y verificación.
  3. Se creó la guía de SEO y GEO en [RevisiónAplicación-SEO-GEO/SKILL.md](../.agents/skills/RevisiónAplicación-SEO-GEO/SKILL.md), con recomendaciones técnicas, de contenido, datos estructurados, presencia local y evaluación.
