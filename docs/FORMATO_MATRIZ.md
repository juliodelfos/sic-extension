# Formato de la matriz

## Matriz para revisar convenios en la extensión actual

El prototipo espera un archivo XLSX con estos datos en la **primera hoja**:

| Columna | Encabezado en fila 1 | Uso |
| --- | --- | --- |
| B | `Código curso` | Filtrar filas del curso detectado, por ejemplo `CAP-26-01-13-0054-1` |
| C | `Nombre alumno` | Comparar palabras del nombre contra el nombre del PDF |

La fila 1 se trata como encabezado. El prototipo normaliza tildes y mayúsculas al comprobar los encabezados. El código del curso en las filas debe coincidir exactamente con el formato completo `CAP-26-01-13-<código>`.

En la matriz inspeccionada también aparecen A = `Curso` y D = `RUT alumno`. La revisión actual no los usa; D no es requisito para este flujo. Las columnas adicionales se ignoran. No se debe inferir que son irrelevantes para el futuro flujo de completar prácticas.

## Datos usados por scripts anteriores de prácticas

Los scripts Python consultados también leen datos por posición de columna. Según su código, esperan:

| Columna | Campo que leen los scripts |
| --- | --- |
| B | Código de curso |
| C | Nombre del alumno (según la matriz) |
| D | RUT del alumno |
| E | RUT de la empresa |
| F | Nombre de empresa |
| G | Calle |
| H | Número o complemento de dirección |
| J | Comuna |
| K | Prefijo telefónico |
| L | Teléfono |
| M | Tamaño de empresa |
| N | Jornada |
| O | Fecha de inicio |
| P | Fecha de término |
| Q | Código de actividad económica |

La columna I no queda identificada por los scripts revisados. Este mapeo describe lo que el código antiguo intenta leer; no confirma un formato canónico vigente. Hay dos nombres de matriz en los scripts (`Matriz_Practicas_Laborales.xlsx` y `Matriz_Practicas_Laborales2.xlsx`) y reglas de equivalencia por curso. Antes de implementar este flujo en la extensión, comparar ambas plantillas, encabezados, tipos y valores con datos sintéticos o una copia anonimizada.

## Validaciones requeridas

- Comprobar archivo XLSX válido y primera hoja disponible.
- Comprobar encabezados antes de procesar filas.
- Rechazar curso sin alumnos o alumno sin nombre.
- Mostrar claramente el curso detectado y el número de filas seleccionadas.
- No aceptar un formato distinto de forma silenciosa.
- Para el futuro flujo de prácticas, validar también RUT, fechas, campos requeridos, duplicados y equivalencias contra opciones vigentes de SIC.
