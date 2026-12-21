# Flujos del sistema

Los pasos siguientes describen **lo observado en capturas HTML**, **lo implementado en la extensión** y **lo disponible solo en scripts anteriores**. La estructura de cada pantalla y sus selectores están en [ESTRUCTURA_HTML.md](ESTRUCTURA_HTML.md).

## 1. Llegar al curso en SIC (sitio observado)

1. En la búsqueda de cursos, la persona usa filtros del `#searchForm`; el código de curso se introduce en `#codigo_curso`.
2. La página valida que exista al menos un filtro y recarga `#tbCursos` mediante jqGrid.
3. La acción «Práctica Laboral» de una fila llama `InicioPracticaLaboral(idCurso)` y navega a `/EjecucionControl/InicioPracticaLaboral?idCurso=<id>`.
4. Si la fase lectiva está visada, aparecen `#GrillaAlumnosPracticaLaboral`, `#Agregar` y `#btnAdjuntarFase`. Si SIC muestra el aviso de fase lectiva no visada, esos controles aún no existen y el flujo se detiene.

`idCurso` es una clave interna numérica. El código de negocio `CAP-26-01-13-...` es otro dato y debe comprobarse por separado.

## 2. Revisar convenios con la extensión (implementado)

**Entrada:** página Inicio de Práctica Laboral abierta, matriz XLSX y varios PDF sueltos o una carpeta elegidos por la persona.

1. El popup comprueba que la pestaña activa está en la ruta de práctica laboral de SIC y envía una orden al content script.
2. El content script añade un panel con Shadow DOM. Busca un único código completo con formato `CAP-AA-BB-CC-NNNN-N` en el texto de la página. Comprueba si SIC muestra el bloqueo por fase lectiva no visada y si existen los controles de práctica. Si el estado está bloqueado o no se reconoce, explica el motivo y desactiva la selección de archivos.
3. La persona selecciona la matriz y varios PDF sueltos, una carpeta completa o ambas fuentes. El navegador conserva esos archivos solo durante la sesión de la página; el prototipo no los almacena en la extensión.
4. El lector XLSX prefiere «Cruce estudiante-empresa» y ubica campos por encabezado: código de curso, estudiante, RUT, razón social, RUT de empresa, comuna y fechas. Si esa hoja no existe, conserva el formato antiguo de primera hoja con «Código curso» en B y «Nombre alumno» en C. Filtra por el código completo del curso abierto. Los detalles están en [FORMATO_MATRIZ.md](FORMATO_MATRIZ.md).
5. El panel considera PDF de la carpeta del curso. Normaliza mayúsculas, tildes y palabras frecuentes del nombre del archivo. Cada PDF debe coincidir de forma única con palabras del nombre de un alumno. Si un PDF es candidato para varios alumnos, todos quedan en `revisar`; si un alumno tiene varios PDF candidatos, también queda en `revisar`.
6. La tabla resultante distingue `listo` (una relación única), `sin archivo` (sin candidato), `revisar` (varios candidatos o PDF compartido) y `excluido` (PDF sin candidato); muestra totales. Una ambigüedad no se resuelve automáticamente.
7. La persona revisa la propuesta. Aquí termina el flujo implementado: no hay botón de carga, POST, guardado ni reporte.

**Detenciones actuales:** ruta o curso no reconocido, fase lectiva no visada, controles de práctica ausentes, falta de matriz/carpeta, XLSX ilegible, encabezados distintos, ausencia de filas del curso o nombre vacío. La extensión muestra el error en el panel.

**Pendiente de validar:** el usuario comprobó que la detección de práctica funciona, pero no dispone ahora de un curso para probar el flujo completo de matriz y PDF.

## 3. Agregar o editar una práctica (comportamiento del sitio y scripts anteriores)

Este flujo no está implementado en la extensión.

1. `#Agregar` abre un diálogo con POST a `AbrirAgregarPracticaLaboralAlumno`; el contenido se inserta después de recibir la respuesta.
2. `#GrillaAlumnosCurso` carga la nómina por jqGrid desde `CargarJQGridAlumnosCursoInicioPL`. Su paginación inicial es de 10 filas; hay que comprobar el total antes de afirmar que se vio todo el curso.
3. Una acción de fila llama `SeleccionarAlumno(pkNomina, rutAlumno, nomAlumno)`.
4. SIC consulta `InfoPracticaLaboral` para saber si existe un registro, y carga el formulario en `#DetallePracticaLaboral` con `SeleccionarAlumnoPracticaLaboral`. La existencia de datos previos cambia la decisión: no deben sobrescribirse por una coincidencia de nombre.
5. El formulario contiene RUT y nombre de empresa, fechas, dirección, región/comuna, teléfono, tamaño, actividad económica y jornada. Los campos ocultos `pkNomina` e `idCurso` vinculan el envío al alumno y curso.
6. Cambiar región dispara la carga de comunas. La actividad económica debe corresponder a una opción vigente del `<select>`; los scripts anteriores contienen equivalencias históricas, no un catálogo universal.
7. En el sitio, Guardar llama `ValidarFormulario()` y hace POST a `GuardarDatosPracticaLaboral`. Algunos scripts anteriores disparan ese POST y luego releen `InfoPracticaLaboral`; otros solo rellenan y dejan Guardar a la persona.

**Condiciones antes de implementarlo en la extensión:** esquema Excel completo acordado; identidad del alumno por RUT/`pkNomina`; opciones actuales del formulario; decisión explícita ante registro previo; validación de cada campo; manejo de carga asíncrona; confirmación y verificación después de cualquier guardado.

## 4. Adjuntar convenios (comportamiento del sitio y scripts anteriores)

Este flujo de carga no está implementado en la extensión.

1. `#btnAdjuntarFase` abre el modal de adjuntos mediante `AbrirAgregarArchivoFase`.
2. En `#formDatosProyecto` la persona elige `#etapa` y archivo. En la captura, `1` significa Inicio Fase y `2` Término Fase; `#idAcuerdo` debe concordar con el curso.
3. `#tbBeneficiarios` muestra archivos existentes desde `obtenerArchivoFase`. Hay que revisar el listado antes de enviar para evitar duplicados.
4. El control de archivo del sitio usa `autoUpload: true`; al elegir un archivo puede iniciar la carga a `AgregarArchivoFase`. Los scripts anteriores ofrecen otra selección local de PDF y requieren una llamada y confirmación explícitas para cargar.
5. Una respuesta incierta no autoriza un reintento directo: primero se recarga el listado y se comprueba si el archivo ya aparece. SIC adjunta archivos a curso/fase/etapa; los scripts anteriores advierten que no hay asociación individual de cada PDF a un alumno.

**Condiciones antes de implementarlo en la extensión:** etapa y curso verificados, revisión humana de la propuesta, confirmación del lote, comprobación de duplicados, detención ante resultado incierto y reporte local con estado por archivo.

## 5. Actualización parcial de un curso existente (cotejo visible de solo lectura)

El correo «Documentos convenios prácticas faltantes» aporta un escenario distinto al lote inicial: algunos alumnos y adjuntos ya figuran en SIC, otros respaldos quedaron fuera de la matriz utilizada por el cargador y pueden aparecer después en carpetas compartidas. La extensión debe reconciliar por curso y alumno antes de preparar una acción. No basta volver a ejecutar la carga original ni equiparar «OK» en Excel con presencia de un PDF en SIC. El flujo y sus decisiones se detallan en [ACTUALIZACIONES_PARCIALES.md](ACTUALIZACIONES_PARCIALES.md).

### Simulación local del complemento

Para ensayar este escenario sin escribir en SIC se preparó localmente una matriz de 11 casos con las 17 columnas habituales y cuatro columnas adicionales R–U. Hay 15 PDF ficticios: los cuatro casos de WhatsApp tienen también una carta ficticia de jefatura. Esta carpeta de prueba contiene nombres del correo y no se versiona.

La extensión reconoce `COMPLEMENTO` en R y agrupa varios PDF por alumno. Al preparar la revisión lee las filas DOM de `#GrillaAlumnosPracticaLaboral` y, si el modal «Adjuntar Archivo» está abierto, los nombres DOM de `#tbBeneficiarios`. Compara RUT y nombre cuando D contiene un RUT real; con los RUT `DEMO` del ejemplo asocia solo por nombre y omite comparar los datos ficticios. Para una matriz real coteja presencia de campos y compara RUT de empresa, nombre de empresa, comuna y fechas. Clasifica diferencias, campos vacíos, ausencia visible y estados no verificables. Los valores T y U del Excel se ignoran para decidir el estado SIC. La asociación de adjuntos se basa en el nombre listado, no en el contenido del PDF ni en una relación individual dentro de SIC.

La ausencia solo se afirma si el paginador muestra todos los registros. Si el modal está cerrado, la grilla aún carga o hay más páginas, aparece «no verificable». La persona debe abrir «Adjuntar Archivo», esperar la lista y volver a pulsar «Preparar revisión». El cotejo no llama endpoints de SIC ni modifica datos. La lectura en una sesión viva de los cursos 0056-1 y 0056-2 sigue pendiente de prueba.

## 6. Estado de validación

| Parte | Evidencia disponible | Estado |
| --- | --- | --- |
| Selectores, formularios y endpoints | Capturas HTML locales y scripts anteriores | Documentados como observación histórica |
| Detección de práctica/curso | Comentario del usuario sobre el prototipo | Funciona en su experiencia |
| Vista de complemento 0056-1 | Prueba del usuario con Excel y PDF ficticios: siete filas y diez PDF visibles | Selección y asociación por nombre observadas; la última fila del resultado compartido quedó truncada |
| Vista de complemento 0056-2 | Prueba del usuario: cuatro filas y cinco PDF visibles | Asociación de archivos y rama simulada `DATOS_INCOMPLETOS` observadas |
| Cotejo de datos y adjuntos visibles de SIC | Lectura DOM y reglas probadas con casos sintéticos; selectores comprobados en capturas HTML | Implementado localmente; pendiente de prueba en sesión SIC viva |
| Guardado de prácticas y carga de adjuntos desde extensión | Código no implementado | Pendiente de diseño y validación |

## 7. Cargar datos bancarios (implementado)

**Entrada:** página **Mantenedores → Alumnos** abierta y un libro XLSX con una hoja cuyo nombre contiene «Subsidios».

1. La persona selecciona el libro, elige el curso de la vista previa y revisa RUT, nombres, banco, tipo y número de cuenta antes de iniciar.
2. El lector detecta por encabezado las columnas de RUT, estudiante, banco, tipo de cuenta y número. Admite el formato antiguo y hojas como «Pago Subsidios FL», donde banco, tipo y número aparecen en H, I y J. Si el encabezado no incluye una columna de curso, busca el código CAP en la cabecera de la hoja.
3. Se excluyen del lote RUT con formato incorrecto o duplicados, datos bancarios incompletos y bancos sin equivalencia SIC. La selección de tipo se compara con las opciones cargadas por SIC; si no hay una coincidencia única, la operación se detiene en esa fila. Mercado Pago requiere revisión manual porque no tiene opción equivalente en el formulario observado.
4. Antes de cada registro se busca al alumno por RUT y se comprueba que la ficha abierta tenga ese mismo RUT. Se elige Cuenta RUT u Otro Banco, se seleccionan banco y tipo desde los controles del sitio y se comprueba que SIC conserve el número de cuenta indicado.
5. Una confirmación del lote precede los guardados. El proceso atiende un alumno a la vez, espera la respuesta del formulario de SIC y se detiene ante respuesta incierta o error. La persona puede detenerse después de la fila actual y reanudar las pendientes mientras el panel permanezca abierto.
6. El formulario de SIC sobrescribe los datos bancarios existentes. La revisión y la confirmación son necesarias antes de iniciar. La extensión procesa el XLSX localmente; solo envía a SIC los datos de cada alumno durante los guardados.

**Validación pendiente:** no afirmar cobertura completa de bancos y tipos hasta comprobarlos en una sesión SIC disponible. El usuario informó que el flujo funcionaba; una corrección posterior movió el llenado del número de cuenta después de la carga asíncrona de tipos.