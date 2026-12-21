# Formato de la matriz

## Libro de curso para revisar prácticas

El lector prioriza la hoja **Cruce estudiante-empresa** y ubica los campos por sus encabezados, sin depender de la posición física de la hoja ni de letras fijas:

| Encabezado | Uso |
| --- | --- |
| Código del curso | Filtrar contra el curso abierto en SIC |
| Nombre estudiante | Asociar alumno y PDF |
| RUT estudiante | Confirmar identidad en el cotejo de complemento |
| Razón social | Comparar el nombre de empresa |
| RUT empresa | Comparar el RUT de empresa |
| Comuna empresa | Comparar comuna |
| Fecha inicio práctica / Fecha término práctica | Comparar fechas |

En libros que contienen «Identificación estudiantes» y «Cruce estudiante-empresa», esta última es la fuente del flujo porque lista alumnos con cruce de empresa y fechas de práctica. Si no existe la hoja, se admite el formato antiguo: primera hoja, fila 1, Código curso en B y Nombre alumno en C. El lector normaliza mayúsculas y tildes en encabezados y filtra el código completo de curso que detecta SIC.

Internamente, los campos del cruce se normalizan al esquema usado por el cotejo de complemento: RUT empresa, razón social, comuna y fechas. Las fechas XLSX numéricas se convierten a dd/mm/aaaa. La revisión normal de PDF usa el curso y el nombre del estudiante; ningún modo completa ni guarda datos de práctica.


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

- Comprobar archivo XLSX válido y las hojas requeridas por el flujo.
- Comprobar encabezados en la hoja seleccionada antes de procesar filas.
- Rechazar curso sin alumnos o alumno sin nombre.
- Mostrar claramente el curso detectado y el número de filas seleccionadas.
- No aceptar un formato distinto de forma silenciosa.
- Para el futuro flujo de prácticas, validar también RUT, fechas, campos requeridos, duplicados y equivalencias contra opciones vigentes de SIC.
## Libro para datos bancarios

El flujo bancario busca una hoja cuyo nombre contenga «Subsidios», por ejemplo «Pagos subsidios» o «Pago Subsidios FL». Los encabezados identifican RUT, nombre del estudiante, banco, tipo de cuenta y número de cuenta. Puede encontrar estos datos en diferentes columnas; en el formato «Pago Subsidios FL» se observan RUT en C, nombre en D, banco en H, tipo en I y número en J. El curso se toma de su columna cuando existe; en caso contrario se detecta el código CAP de la parte superior de la hoja.

El lector no sube el libro. Durante la operación confirmada, la extensión usa el RUT para buscar la ficha y envía los datos bancarios mediante el formulario de SIC. Los bancos que no tienen equivalencia inequívoca, por ejemplo Mercado Pago en la lista observada, quedan para revisión.