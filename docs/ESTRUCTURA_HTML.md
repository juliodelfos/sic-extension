# Estructura HTML observada en SIC

Esta descripción sale de capturas HTML locales de `Home`, `BusquedaCurso`, `InicioPracticaLaboral`, el formulario abierto y el modal de adjuntos. Las capturas contienen datos operativos y no se publican. Los selectores y endpoints siguientes son evidencia de esas capturas; su vigencia en el sitio activo sigue pendiente de comprobar.

## Navegación y página de búsqueda

La búsqueda de cursos contiene `<form id="searchForm" action="/Curso/buscarCursosEjecucionControl">`. Entre sus controles están `<input id="codigo_curso">`, filtros `<select id="programa">`, `#llamado`, `#region`, `#comuna`, `#anio` y `#fase`. El resultado se muestra en `<table id="tbCursos">` mediante jqGrid. La función de búsqueda serializa `#searchForm` y recarga la grilla. Una acción de fila llama `InicioPracticaLaboral(idCurso)`, que navega a `/EjecucionControl/InicioPracticaLaboral?idCurso=<id>`.

`idCurso` en la URL es un identificador interno numérico. El código de negocio `CAP-26-01-13-...` aparece en el contenido de la página. La extensión actual busca este segundo código en el texto del documento; no deduce uno a partir del otro.

## Página inicial de práctica laboral

En la captura inicial existen:

| Elemento | Tipo HTML | Función observada |
| --- | --- | --- |
| `#GrillaAlumnosPracticaLaboral` | `<table>` | Lista de alumnos con práctica laboral en la página principal. |
| `#Agregar` | `<button>` | «Agregar / Editar»; llama `AgregarPracticaLaboralAlumno()`. |
| `#btnAdjuntarFase` | `<button>` | «Adjuntar Archivo»; llama `AdjuntarArchivoFase()`. |

La grilla para elegir alumno y el formulario detallado **no** forman parte de la captura inicial. Aparecen al abrir Agregar / Editar. Cualquier integración debe esperar a que SIC inserte el contenido correspondiente.

## Estado bloqueado: fase lectiva sin visar

La captura local `InicioPracticaLaboralSinFaseLectivaAprobada.html` usa la misma ruta `/EjecucionControl/InicioPracticaLaboral?idCurso=<id>`. Contiene el encabezado `Fases del Curso "CAP-..."` y botones de fases como `#btnFL` y `#btnPL`, pero muestra el mensaje: «Para dar inicio a práctica laboral, debe estar visada la fase lectiva».

En ese estado **no existen** `#GrillaAlumnosPracticaLaboral`, `#Agregar` ni `#btnAdjuntarFase`. Por tanto, la ruta y el código del curso son insuficientes para afirmar que se puede trabajar en la práctica. La extensión comprueba el mensaje de bloqueo y la presencia de los tres controles; si la fase no está visada, muestra el motivo y desactiva la revisión. Si faltan controles sin el mensaje esperado, indica que no reconoce el estado de pantalla.

## Diálogo Agregar / Editar y selección de alumno

`AgregarPracticaLaboralAlumno()` hace POST a `/EjecucionControl/AbrirAgregarPracticaLaboralAlumno` con `idCurso` y estado de visado. La respuesta HTML se inserta mediante `senceDialog`.

Dentro del diálogo observado:

| Elemento | Tipo HTML | Función observada |
| --- | --- | --- |
| `#GrillaAlumnosCurso` | `<table>` jqGrid | Nómina de alumnos del curso; se carga desde `/EjecucionControl/CargarJQGridAlumnosCursoInicioPL`. |
| Acción por fila | `<a class="agregar">` | Llama `SeleccionarAlumno(pkNomina, rutAlumno, nomAlumno)`. |
| `#DetallePracticaLaboral` | `<div>` | Contenedor inicialmente vacío para el formulario del alumno elegido. |
| `#GrillaAlumnosPracticaLaboralDialog` | `<table>` jqGrid | Lista dentro del diálogo de alumnos ya asociados a práctica. |

La grilla pagina por defecto a 10 filas. Una sola página visible no equivale a toda la nómina. Los datos de fila incluyen `rutAlumno`, `nombrecompleto` y `pkNomina`; este último es una clave interna y está oculto en la grilla.

Al seleccionar una fila, SIC consulta `/EjecucionControl/InfoPracticaLaboral` con `idnomina=pkNomina`. Luego carga HTML en `#DetallePracticaLaboral` desde `/EjecucionControl/SeleccionarAlumnoPracticaLaboral`. Si ya existe práctica, pasa los datos existentes al formulario; si no, pasa campos vacíos. Ese comportamiento es importante antes de rellenar: un formulario poblado puede corresponder a un registro previo.

## Formulario de práctica insertado en #DetallePracticaLaboral

La captura con el alumno seleccionado contiene un `<form action="/EjecucionControl/SeleccionarAlumnoPracticaLaboral">` sin `id` propio. Los scripts anteriores lo buscan como `#DetallePracticaLaboral form`. Sus controles observados son:

| Grupo | Controles HTML |
| --- | --- |
| Empresa | `<input id="rut">`, `#dv`, `#nomEmpresa` |
| Fechas | `<input id="fecInicio">`, `#fecTermino` |
| Dirección | `<input id="calle">`, `#numCalle`, `<select id="region">`, `#PK_SNC_COM_ID_COMUNA` |
| Contacto | `<input id="codRegFono">`, `#numFijo` |
| Clasificación | `<select id="ID_CATEGORIA_EMPRESA">`, `#ID_ACTIVIDAD_ECONOMICA`, `#ID_JORNADA_PRACTICA` |
| Identidad y estado | `<input type="hidden" id="pkNomina">`, `#idCurso`, `#reemplazar`, `#DuracionPracticaEsPorAlumno` |
| Acción | `<input type="button" value="Guardar">` con `onclick="GuardarDatosPracticaLaboral()"` |

Los controles tienen `name` además de `id`; son los nombres que se serializan al guardar. La función de la página `GuardarDatosPracticaLaboral()` llama `ValidarFormulario()`, serializa un formulario con jQuery y hace POST a `/EjecucionControl/GuardarDatosPracticaLaboral`. La captura muestra validación explícita de `pkNomina` y RUT de empresa, además de atributos `data-val` en varios controles. La extensión todavía no usa este flujo.

Dependencias dinámicas observadas:

- Cambiar `#region` carga las opciones de `#PK_SNC_COM_ID_COMUNA` desde `/Curso/obtenerSelectComunas`. Primero debe terminar esa carga; después se puede elegir comuna.
- Las fechas usan datepicker con formato `dd/mm/yy`.
- `BuscarEmpresa()` consulta `/EjecucionControl/BuscarEmpresaPracticaLaboral` y puede rellenar datos de empresa. Con un RUT ya presente, la captura cambia la disponibilidad de esa búsqueda.
- El botón Guardar vuelve a cargar grillas tras una respuesta `Success`; para cualquier automatización futura también hay que verificar el registro al releerlo.

## Modal Adjuntar Archivo

`#btnAdjuntarFase` llama `AdjuntarArchivoFase()`, que hace POST a `/EjecucionControl/AbrirAgregarArchivoFase` y abre otro `senceDialog`. En la captura del modal se observan:

| Elemento | Tipo HTML | Función observada |
| --- | --- | --- |
| `#formDatosProyecto` | `<form action="/EjecucionControl/AdjuntarArchivo">` | Contenedor del formulario de adjuntos. |
| `#idAcuerdo` | `<input type="hidden">` | Identificador del curso/acuerdo dentro del modal. |
| `#etapa` | `<select>` | `0` sin seleccionar, `1` Inicio Fase, `2` Término Fase. |
| `#contenedorArchivo` | `<input type="file" name="Archivo">` | Selector de archivo del sitio. |
| `#tbBeneficiarios` | `<table>` jqGrid | Listado de archivos, cargado desde `/EjecucionControl/obtenerArchivoFase`. |

El sitio configura `#contenedorArchivo` con un plugin jQuery `fileupload` y `autoUpload: true`, apuntando a `/EjecucionControl/AgregarArchivoFase` con `idFase`, `idCurso` y `etapa` en la URL. Por eso elegir un archivo en el control del propio sitio puede iniciar una carga. El `action` del formulario y la URL usada por el plugin son distintos en la captura. La extensión actual no activa ninguno.

## DOM propio de la extensión

El content script añade `<div id="sic-asistente-host">` al documento y dentro crea un Shadow DOM. Ese panel contiene sus propios `#matrix`, `#pdfFiles`, `#pdfFolder`, `#review` y `#results`. Sus selectores se buscan dentro del Shadow DOM, separados de los controles de SIC. El popup de la extensión comunica la orden de abrir el panel al content script. En modo `COMPLEMENTO`, el script lee celdas `td[aria-describedby="GrillaAlumnosPracticaLaboral_<campo>"]` de filas `tr.jqgrow` y el total de `#sence_grilla_alumnos_pract_lab_pager .ui-paging-info`. Para adjuntos lee `td[aria-describedby="tbBeneficiarios_NOMBRE_DOCUMENTO"]` y el paginador `#tbBeneficiarios_pager .ui-paging-info` solo cuando el modal está visible. Una página parcial se marca no verificable. El script no llama funciones de la página ni endpoints de SIC.

## Límites de esta evidencia

Las capturas muestran estados concretos y pueden tener código o DOM obsoleto. No prueban que todos los cursos compartan exactamente las mismas opciones, ni que las respuestas HTTP actuales conserven el mismo esquema. Los identificadores de curso y alumno de las capturas no se incluyen aquí. Antes de escribir sobre SIC, inspeccionar una sesión actual y confirmar transiciones, selectores, respuestas y permisos.

## Mantenedor de alumnos: datos bancarios observados

La captura guardada de /Alumno muestra la búsqueda por #rutValor y el botón #btnBuscarRut. La búsqueda valida el RUT, abre «Configuración de Datos de Alumno» y entrega una ficha con el RUT en #rut. En la sección bancaria se observan:

| Control | Uso observado |
| --- | --- |
| #radio21 | Cuenta RUT |
| #radio22 | Otro Banco |
| #id_banco | Banco; select con combo de búsqueda |
| #id_tipo_cuenta | Tipo dependiente del banco |
| #numeroCuenta | Número de cuenta, hasta 17 dígitos |
| #btnGuardarCuentaBancaria | Guarda los datos bancarios |

Al cambiar banco, el script de SIC consulta /Alumno/TiposCuentaPorBanco. El botón de cuenta solicita datos actuales en /Alumno/EnviarAlumnoAVista y guarda mediante /Alumno/ActualizarAlumno. La extensión usa esos controles y espera el mensaje de respuesta antes de abrir el siguiente alumno. Esta descripción procede del HTML guardado en referencias-sic; no certifica que el sitio activo conserve los mismos selectores o respuestas.