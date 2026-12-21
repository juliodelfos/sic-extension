# SIC Asistente

Extensión local para apoyar tareas administrativas en SIC. El proyecto reúne el contexto, los flujos existentes y el código de la extensión en desarrollo.

> **Estado:** la extensión prepara revisiones locales de PDF y dispone de una carga bancaria secuencial desde libros XLSX. La revisión de PDF no escribe en SIC; la carga bancaria sí guarda en la ficha de cada alumno tras mostrar una vista previa y pedir confirmación.

## Empezar

- Lee [el contexto del proyecto](docs/CONTEXTO.md) y [los flujos](docs/FLUJOS.md), junto con [la estructura HTML observada](docs/ESTRUCTURA_HTML.md) antes de modificar el comportamiento.
- Revisa el [formato de la matriz](docs/FORMATO_MATRIZ.md); la revisión actual solo necesita dos columnas.
- Consulta el [escenario de actualización parcial](docs/ACTUALIZACIONES_PARCIALES.md), donde un curso ya tiene datos y puede recibir respaldos complementarios.
- Consulta el [inventario de scripts anteriores](docs/SCRIPTS_ANTERIORES.md) y el [roadmap](docs/ROADMAP.md) para distinguir código legado de funciones implementadas.
- Para instalar la extensión localmente, sigue las instrucciones de [extension/README.md](extension/README.md).

Los documentos separan los hechos observados, el comportamiento actual y las decisiones pendientes. No se incluyen matrices reales, PDF, reportes ni capturas de SIC.