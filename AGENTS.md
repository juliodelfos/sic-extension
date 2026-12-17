# Instrucciones para agentes de IA

Antes de cambiar el comportamiento, lee `README.md`, `docs/CONTEXTO.md`, `docs/FLUJOS.md`, `docs/ESTRUCTURA_HTML.md`, `docs/ACTUALIZACIONES_PARCIALES.md` y el documento específico de datos o scripts relacionado con la tarea.

## Reglas de trabajo

- Escribe la documentación y los mensajes de interfaz en español.
- Separa con claridad: comportamiento implementado, comportamiento de scripts anteriores, propuesta y dato aún no verificado.
- No presentes los scripts de consola como código de la extensión. El inventario está en `docs/SCRIPTS_ANTERIORES.md`.
- No infieras el esquema completo de Excel a partir de la revisión de adjuntos. La extensión actual solo necesita B y C; el llenado de prácticas usa más columnas y tiene variantes.
- No subas ni reproduzcas datos de estudiantes, RUT, empresas, archivos PDF, capturas, reportes o HTML guardado de SIC. Usa datos sintéticos para ejemplos y validaciones.
- No reintroduzcas excepciones que contengan nombres o nombres de archivos reales. Los casos que requieren una asignación especial deben quedar para revisión hasta que exista una configuración local explícita.
- Mantén explícita la revisión humana antes de cualquier operación que guarde o cargue datos. La versión actual es solo de lectura respecto de SIC.
- Al modificar un flujo, actualiza `docs/FLUJOS.md`, `docs/ROADMAP.md` y los documentos de formato que correspondan.
- No afirmes que algo fue probado en SIC si no se validó en una sesión activa. Al momento de esta documentación, el usuario indicó que la detección funciona, pero no tiene un curso disponible para una prueba completa.
