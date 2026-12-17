# Prototipo de extensión

## Instalar localmente

1. Abre `chrome://extensions` o `edge://extensions`.
2. Activa Modo de desarrollador.
3. Pulsa Cargar descomprimida y selecciona la carpeta `extension/`.
4. Abre o recarga en SIC Inicio de Práctica Laboral.
5. Pulsa el icono de la extensión y luego **Abrir asistente en SIC**.

## Alcance actual

Detecta un código único de curso en el texto de la página. Si SIC indica que la fase lectiva no está visada, muestra el bloqueo y desactiva la revisión. Cuando están presentes los controles de práctica, permite seleccionar la matriz XLSX y una carpeta de convenios, y muestra propuestas de matching. Procesa archivos localmente. No completa formularios, no carga PDFs, no realiza solicitudes de escritura a SIC ni guarda un reporte.

La matriz debe cumplir [el formato documentado](../docs/FORMATO_MATRIZ.md). Los casos que requieren una regla especial se muestran para revisión manual. También se marcan `revisar` todos los alumnos implicados si un PDF coincide con más de uno.
