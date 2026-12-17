# Inventario de scripts anteriores

Los scripts enumerados aquí viven en el espacio de trabajo original. No están copiados en este repositorio. Se documentan para conservar procedencia y propósito sin incluir listas de personas, reportes, PDFs ni snapshots de SIC.

| Archivo o grupo | Propósito observado | Consideración |
| --- | --- | --- |
| `preparar_adjuntos_sic.py` | Lee la matriz y genera JavaScript para seleccionar PDF, revisar coincidencias y preparar carga de adjuntos. | La matriz consultada por el script tiene nombre versionado; la lógica debe separarse de la interfaz de extensión. |
| `subir_convenios_0053_1.js`, `subir_convenios_0053_2.js`, `subir_convenios_0054_1.js`, `subir_convenios_0054_2.js`, `subir_convenios_0056_1.js`, `subir_convenios_0056_2.js` | Scripts específicos por curso para adjuntar convenios PDF en SIC. | Pueden hacer POST a SIC; revisar respuesta incierta y duplicados antes de reintentar. |
| `carga_automatica_0053_1.py`, `carga_automatica_0053_2.py`, `carga_automatica_0054_1.py`, `carga_automatica_0054_2.py`, `carga_automatica_0056_2.py` | Preparan datos de prácticas desde Excel y automatizan registros en SIC, incluyendo guardado y verificación posterior. | Mutan datos en SIC. No ejecutar ni portar a la extensión sin revisión del flujo y confirmación explícita por operación. |
| `preparar_curso_sic.py` | Prepara un helper para rellenar formularios de prácticas a partir de matriz y opciones guardadas de SIC. | No pulsa Guardar; limitado a un curso y a datos/códigos que requieren revalidación. |
| `preparar_prueba_sic.py` | Genera JavaScript de apoyo para rellenar un formulario de prueba. | Deja Guardar a la persona; depende de snapshot HTML local. |

## Cómo aprovecharlos

- Reutilizar validaciones y reglas de negocio solo después de identificar el curso, fuente y vigencia.
- Separar lectura/validación de matriz, matching de archivos, interacción con formulario y envío HTTP.
- Mantener los scripts como referencia local mientras se migra su lógica; no versionar archivos con payloads de estudiantes o nombres de PDF.
- Documentar cada regla específica como general, curso-específica o dato por confirmar.
