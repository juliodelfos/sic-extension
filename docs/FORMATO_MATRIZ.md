# Formato de la matriz

## Matriz para revisar convenios en la extensión actual

El prototipo espera un archivo XLSX con estos datos en la **primera hoja**:

| Columna | Encabezado en fila 1 | Uso |
| --- | --- | --- |
| B | `Código curso` | Filtrar filas del curso detectado, por ejemplo `CAP-26-01-13-0054-1` |
| C | `Nombre alumno` | Comparar palabras del nombre contra el nombre del PDF |

La fila 1 se trata como encabezado. El prototipo normaliza tildes y mayúsculas al comprobar los encabezados. El código del curso en las filas debe coincidir exactamente con el código completo que SIC muestra en la página. La detección acepta `CAP-AA-BB-CC-NNNN-N`, por ejemplo `CAP-26-01-13-0055-4`.

Ambas matrices locales inspeccionadas tienen la primera hoja `Matriz Prácticas` y los mismos encabezados en A–Q. También aparecen A = `Curso` y D = `RUT alumno`. En el modo `COMPLEMENTO`, D permite confirmar la identidad frente a la grilla de prácticas cuando contiene un RUT real; si tiene un identificador `DEMO` o está vacía, la asociación queda solo por nombre. D no es requisito para la revisión inicial de PDF. Las columnas adicionales se usan según el escenario, como se detalla abajo. No se debe inferir que son irrelevantes para el futuro flujo de completar prácticas.

## Columnas adicionales del ejemplo de complemento

El paquete local de simulación conserva A–Q y añade:

| Columna | Encabezado exacto | Uso en el prototipo |
| --- | --- | --- |
| R | `Escenario` | Valor `COMPLEMENTO` activa la vista de actualización parcial |
| S | `Respaldo esperado` | Tipo de documento o combinación que se espera revisar |
| T | `Datos SIC simulados` | Estado ficticio del ejemplo; se ignora al cotejar SIC |
| U | `Adjuntos SIC simulados` | Estado ficticio del ejemplo; se ignora al cotejar SIC |

El ejemplo tiene 11 filas (7 en 0056-1 y 4 en 0056-2) y 15 PDF ficticios. Los RUT de alumno y empresa en el ejemplo son identificadores `DEMO`, no RUT válidos. Los nombres de estudiantes y tipos de respaldo proceden del correo; los demás valores son inventados. No se versionan estos archivos de prueba.

En el cotejo de práctica visible se comprueba si SIC tiene valores en fechas, RUT y nombre de empresa, dirección, comuna, teléfono, tamaño y actividad. Cuando D tiene un RUT real, se comparan E (RUT empresa), F (nombre empresa), J (comuna), O y P (fechas) con los valores visibles. Las fechas numéricas de Excel se convierten a `dd/mm/aaaa`. Los demás campos requieren una equivalencia de formato o un formulario detallado antes de poder compararlos con seguridad.

## Alcance de la matriz

La matriz de prácticas utilizada por los scripts anteriores no incluye todos los casos de respaldos complementarios descritos en el correo del 17 de diciembre. Por ello, una actualización parcial necesita una lista de casos separada o una selección explícita desde la nómina de SIC; nunca debe inferir que una persona fuera de esta matriz no pertenece al curso. Ver [ACTUALIZACIONES_PARCIALES.md](ACTUALIZACIONES_PARCIALES.md).

## Datos usados por scripts anteriores de prácticas

Los scripts Python consultados leen datos por posición de columna. La tabla combina los encabezados observados en ambas matrices con el uso que hacen esos scripts:

| Columna | Encabezado observado | Uso en los scripts anteriores |
| --- | --- | --- |
| A | Curso | No consultado por los scripts revisados |
| B | Código curso | Filtrar curso |
| C | Nombre alumno | Identificar alumno |
| D | RUT alumno | Identificar alumno en SIC |
| E | RUT empresa | Identificar empresa |
| F | Nombre empresa | Rellenar empresa |
| G | Dirección empresa | Calle |
| H | Número dirección | Número o complemento |
| I | Región | No consultada directamente; los scripts fijan o buscan la región en opciones de SIC |
| J | Comuna | Elegir comuna |
| K | Identificador teléfono (2 fijo / 9 celular) | Valor que los scripts colocan en `codRegFono`; su significado debe revisarse antes de migrarlo |
| L | Teléfono empresa (8 dígitos) | Teléfono |
| M | Tamaño empresa | Categoría |
| N | Jornada alumno | Jornada |
| O | Fecha inicio práctica | Fecha inicial |
| P | Fecha término práctica | Fecha final |
| Q | Actividad económica (SII) | Código que requiere equivalencia con SIC |

La columna I contiene Región, aunque los scripts revisados no la leen directamente. El nombre del campo K no equivale necesariamente a un prefijo regional: esa interpretación de los scripts antiguos requiere comprobación. Este mapeo describe lo que el código antiguo intenta leer; no confirma un formato canónico vigente. Hay dos nombres de matriz en los scripts (`Matriz_Practicas_Laborales.xlsx` y `Matriz_Practicas_Laborales2.xlsx`) y reglas de equivalencia por curso. Antes de implementar este flujo en la extensión, comparar ambas plantillas, encabezados, tipos y valores con datos sintéticos o una copia anonimizada.

## Validaciones requeridas

- Comprobar archivo XLSX válido y primera hoja disponible.
- Comprobar encabezados antes de procesar filas.
- Rechazar curso sin alumnos o alumno sin nombre.
- Mostrar claramente el curso detectado y el número de filas seleccionadas.
- No aceptar un formato distinto de forma silenciosa.
- Para el futuro flujo de prácticas, validar también RUT, fechas, campos requeridos, duplicados y equivalencias contra opciones vigentes de SIC.
