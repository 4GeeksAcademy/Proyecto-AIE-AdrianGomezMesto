---
name: auditoria-practicas-agente
description: Detecta incumplimientos de AGENTS.md y de las reglas y skills activas del repositorio. Debe ejecutarse siempre antes de crear un commit, incluso si el desarrollador no la solicita.
---

# Auditoria de practicas del agente.

## Activacion

Invoca esta skill antes de cada commit, sin esperar una solicitud del desarrollador. No se debe iniciar el commit hasta completar la revision y comunicar cualquier bloqueo.

## Procedimiento

1. Identifica todos los archivos modificados que entrarian en el commit, incluidos cambios staged y unstaged. No alteres ni descartes cambios para preparar la auditoria.
2. Lee por completo cada archivo modificado y contrasta el trabajo con `AGENTS.md`, todas las reglas aplicables de `.agents/rules/` y las skills aplicables de `.agents/skills/`.
3. Comprueba los requisitos previos al commit definidos en `AGENTS.md`: lista de archivos en orden cronologico, usuario responsable, fecha y hora de cada cambio, y resumen de cada archivo de no mas de cuatro lineas. No inventes autores ni marcas de tiempo; si no pueden verificarse, indicalo como hallazgo.
4. Comprueba que se ha respetado la instruccion de pedir al desarrollador que decida si mantiene o deshace los cambios hechos por el agente en documentos del proyecto. No reviertas cambios por iniciativa propia.
5. Comprueba que `.gitignore` no haya sido modificado sin confirmacion explicita del desarrollador.
6. No corrijas automaticamente los incumplimientos durante la auditoria. Informa los hallazgos para que el desarrollador decida los cambios necesarios.

## Informe

Devuelve un resultado breve con:

- **Resultado**: conforme, con hallazgos o bloqueado.
- **Hallazgos**: archivo afectado, regla incumplida y evidencia concreta; separa los bloqueos de las recomendaciones.
- **Verificaciones pendientes**: cualquier autor, fecha, confirmacion o requisito que no haya podido comprobarse.

Si hay un incumplimiento obligatorio o una confirmacion requerida pendiente, detente antes del commit y solicita la decision necesaria. Si todo esta conforme, deja constancia de que la auditoria se completo y se puede continuar con el commit.
