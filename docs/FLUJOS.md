# Flujos del sistema

Este documento distingue el flujo implementado en la extensión del comportamiento que existe únicamente en scripts anteriores.

## A. Revisión local de convenios (prototipo implementado)

1. La persona abre en SIC la pantalla Inicio de Práctica Laboral.
2. La extensión se activa solo en la ruta configurada del host SIC administrativo.
3. La persona abre el popup y pulsa **Abrir asistente en SIC**.
4. El content script busca en el texto de la página uno de los códigos configurados: `0053-1/2`, `0054-1/2` o `0056-1/2`.
5. En el panel, la persona selecciona la matriz XLSX y la carpeta de convenios. No se elige ningún archivo de forma automática.
6. El navegador lee la primera hoja y valida los encabezados. Busca filas del curso abierto y compara el nombre de cada alumno con palabras del nombre de cada PDF.
7. El panel presenta estados: listo, sin archivo, revisar o excluido.
8. La persona revisa la tabla. El prototipo termina ahí: no sube archivos, no hace POST a SIC, no guarda cambios y no genera reportes.

### Reglas de emparejamiento actuales

- Normaliza mayúsculas y tildes antes de comparar.
- Omite palabras frecuentes de nombres de archivo, como «convenio», «carta» y «pdf».
- Tiene algunas equivalencias de escritura no personales.
- Si no hay coincidencia única, se muestra para revisión.
- No hay sobrescritura automática para casos especiales con nombres reales en el repositorio.

## B. Registro o llenado de prácticas (scripts anteriores; no es flujo de la extensión)

Los scripts de `carga_automatica_*.py` obtienen filas desde Excel, identifican alumnos en la grilla de SIC, revisan si ya hay registro, completan formularios y envían el guardado a SIC. Luego intentan releer el registro para verificarlo. Son scripts de consola específicos por curso; no deben describirse como una capacidad de la extensión.

Otros scripts solo completan campos en un formulario y dejan el botón Guardar a la persona. Ver [SCRIPTS_ANTERIORES.md](SCRIPTS_ANTERIORES.md).

## C. Carga de adjuntos (scripts anteriores; no es flujo de la extensión)

Los scripts `subir_convenios_*.js` y `preparar_adjuntos_sic.py` preparan una propuesta de asociación de PDF y pueden enviar archivos al endpoint de adjuntos de SIC después de una confirmación explícita. La versión de extensión en este repo todavía no implementa esa carga.

## Condición antes de ampliar los flujos

Antes de añadir cualquier guardado o carga a la extensión, documenta el flujo propuesto y verifica curso, alumno, formulario, etapa y respuesta de SIC. Debe quedar una confirmación humana clara, una política de detención ante error o resultado incierto y un reporte que permita evitar reenvíos duplicados.
