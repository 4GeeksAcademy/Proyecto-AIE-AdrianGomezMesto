## Lo que el agente IA debe leer **antes de trabajar** en una tarea

1. **Leer** el documento **AGENTS.md** al completo para determinar que debe leer en total antes de trabajar una tarea.
2. **Leer** al completo todo lo que contiene la carpeta **memory-bank.md**.
3. **Leer** al completo y **aplicar** en cada caso que proceda cada carpeta y documento de la carpeta **rules** dentro de la carpeta **.agents**.
4. **Leer** al completo y **aplicar** en cada caso que proceda cada carpeta y documento de la carpeta **skills** dentro de la carpeta **.agents**.

## El flujo que el agente IA debe seguir **antes de hacer un commit1**

1. **Leer** todos los archivos que han sido modificados.
2. **Invocar y completar siempre** la skill [auditoria-practicas-agente](.agents/skills/auditoria-practicas-agente/SKILL.md), antes de crear cualquier commit y aunque el desarrollador no lo solicite explícitamente.
3. **Desplegar** una lista en la descripción del commit con los archivos modificados en **orden cronológico**.
4. **Nombrar** al usuario que modificó cada archivo en la descripción del commit.
5. **Poner la fecha y hora** en la descripción del commit de cuándo se realizaron los cambios de cada archivo.
6. **Resumir** en máximo 4 lineas en la descripción del commit lo que se ha cambiado en cada archivo modificado.

## Lo que el agente IA nunca debe modificar **sin preguntar** sin consentimiento del desarrollador

1. El agente debe preguntar siempre si debe mantener o deshacer cambios que haya realizado en cualquier documento del proyecto.
2. El agente **NUNCA** debe modificar el archivo **.gitignore** sin confirmación explícita del desarrollador.
