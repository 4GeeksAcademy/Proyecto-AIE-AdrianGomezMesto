# Contexto tecnológico de Brasaland Digital

- El repositorio contiene una plantilla de desarrollo, tipos compartidos y ejemplos de código. Este documento distingue las tecnologías que ya se usan, las previstas en la arquitectura y las recomendaciones para construir la primera aplicación.

## Tecnologías presentes

- **Python 3.12 y pandas:** Python es el lenguaje configurado para scripts y análisis. El [ejemplo de limpieza](../skills/data-analysis/scripts/pandas_clean.py) requiere pandas para leer un CSV, eliminar columnas vacías, normalizar nombres y quitar duplicados.
- **TypeScript:** Define [tipos compartidos](../packages/shared/types/index.ts), como el identificador y la entidad base. Todavía no hay una interfaz web implementada.
- **Node.js 22, Corepack y pnpm:** Node.js ejecuta las herramientas de JavaScript; Corepack activa pnpm para gestionar paquetes. Node.js no es el backend previsto para la API central.
- **CSV, JSON y Markdown:** CSV representa datos tabulares; JSON contiene configuración y metadatos de paquetes; Markdown se usa para requisitos, guías e instrucciones de agentes.
- **VS Code, Dev Containers, Docker y Ubuntu 24.04:** Proporcionan un [entorno de desarrollo reproducible](../.devcontainer/devcontainer.json). El uso de Docker aquí no implica que haya un despliegue en producción.
- **Bash y SSH:** Bash es la terminal predeterminada del contenedor; SSH permite el acceso remoto.
- **venv, pip y uv:** Aíslan el entorno de Python e instalan o sincronizan sus dependencias.
- **JupyterLab y Jupyter para VS Code:** Permiten explorar datos y ejecutar cuadernos interactivos.
- **Git, GitHub, GitHub CLI y GitLens:** Guardan el historial de cambios, alojan el repositorio y permiten consultarlo desde la terminal o el editor.
- **Python para VS Code y Pylance:** Integran el intérprete de Python en el editor y permiten analizar el código y sus tipos.
- **Prettier, ESLint y Error Lens:** Dan formato al código, detectan problemas y muestran diagnósticos en el editor. No sustituyen a las pruebas automáticas.
- **Docker para VS Code y 4Geeks Student:** Integran en el editor la gestión de contenedores y la plataforma formativa.
- **GitHub Copilot:** Asistente usado en el desarrollo, según el [registro de progreso](./progress.md); no es un proveedor de IA elegido para el producto.

## Tecnologías previstas en la arquitectura

- La [guía del proyecto](../README.es.md) contempla estos componentes, pero todavía no hay una implementación de producto que los utilice.

- **FastAPI:** Framework de Python para construir la API central de locales, menús, ventas y otros datos de Brasaland.
- **n8n:** Conectar sistemas y automatizar tareas, como enviar alertas o programar informes. Aún no hay [flujos exportados](../workflows/).
- **Model Context Protocol (MCP):** Permitir que los agentes de IA consulten recursos y utilicen herramientas externas. Hay un [espacio reservado para servidores MCP](../mcps/), sin un servidor implementado.
- **Docker Compose:** Arrancar juntos la API, la base de datos y otros servicios en desarrollo. La guía lo prevé, pero aún no hay configuración de Compose en la raíz.

## Recomendaciones para la primera aplicación

- Estas propuestas responden a las [necesidades de Brasaland](../BRIEFING.md); no representan dependencias instaladas ni decisiones definitivas.

- **Interfaz web:** **HTML semántico** para estructurar páginas, tablas y formularios accesibles; **CSS** para adaptar su presentación a móviles y ordenadores; **React, TypeScript y Vite** para construir un panel interno interactivo y reutilizar componentes entre ventas, locales y proveedores.
- **Base de datos:** **PostgreSQL** para guardar locales, pedidos, ventas y precios. Conservar la moneda junto al importe de cada venta: no sumar COP y USD sin una conversión explícita.
- **Acceso a datos:** **SQLAlchemy** para consultar PostgreSQL desde FastAPI y **Alembic** para versionar los cambios en las tablas sin recrear la base de datos.
- **Pruebas:** **pytest y HTTPX** para comprobar permisos, filtros y totales de la API. **Playwright** para verificar en el navegador que un responsable puede seleccionar un local y consultar su informe.
- **Integración continua:** **GitHub Actions** para ejecutar las pruebas y compilar la interfaz en cada propuesta de cambio, antes de integrarla.
- **Despliegue:** **Docker Compose** en desarrollo. Para producción, empezar con **un servicio gestionado de contenedores y PostgreSQL con copias de seguridad**, sin introducir Kubernetes de entrada. Elegir el proveedor según región y presupuesto.
- **Asistente de IA:** **API de un modelo de lenguaje con herramientas de consulta de solo lectura**. La API calcula los totales y el modelo los explica, sin modificar pedidos o inventario. Comparar proveedores con preguntas reales en español e inglés antes de elegir uno.

- **Primer paso:** registrar una venta de prueba en PostgreSQL, consultarla con FastAPI y mostrarla en el panel. Verificar que aparece para el local seleccionado, que no aparece al seleccionar otro y que conserva su importe y moneda. Así se valida el recorrido completo antes de añadir automatizaciones o IA.

## Alternativas y decisiones abiertas

- **Interfaces e integraciones:** la plantilla cita Streamlit y Gradio para interfaces, Make y Zapier para automatizaciones, y OpenAPI y JSON Schema para describir APIs y validar estructuras de datos. Son ejemplos, no requisitos.
- **Infraestructura:** Terraform, Kubernetes y Nginx se mencionan como opciones para aprovisionar infraestructura, ejecutar contenedores y servir o redirigir tráfico. No hay un proveedor de producción seleccionado.
- **Pruebas de agentes:** la [plantilla de pruebas](../agents/_template/tests/README.es.md) contempla pruebas funcionales, de regresión y de calidad, sin fijar una herramienta. La inspección no incluyó el documento de evaluación restringido por la política de contenido de la organización.
- **Herramientas actuales del negocio:** Excel, WhatsApp y Google Drive describen cómo trabaja hoy Brasaland. No son dependencias confirmadas de la nueva aplicación.