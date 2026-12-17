# Actualizaciones parciales de cursos existentes

## Por qué existe este escenario

El correo **«Documentos convenios prácticas faltantes»** del 17 de diciembre de 2026 enumera 11 respaldos adicionales: 7 para 0056-1 y 4 para 0056-2. La lista incluye tres casos de convenio y carta, una carta de rechazo, cuatro respaldos de renuncia por WhatsApp y tres constancias de contacto sin respuesta. El correo indica que un respaldo solo de WhatsApp requiere además una carta firmada por jefatura.

Una respuesta posterior dice que la mayoría de las carpetas está bien y que se avisará cuando termine la subida de lo pendiente. **No identifica los archivos completados ni confirma su presencia en SIC.** Los correos no tienen PDF adjuntos.

El reporte local anterior registra 11 prácticas y 11 adjuntos enviados por cada uno de esos cursos. También advierte que los 11 respaldos adicionales estaban fuera de aquel lote. Algunos PDF con nombres de esas personas ya figuran en las carpetas locales, pero fueron clasificados como excluidos por el cargador anterior porque su matriz no incluía esas filas. La presencia local de un archivo no prueba que sea el respaldo correcto ni que esté en SIC.

Esta documentación conserva categorías y cantidades; el repo no contiene la lista nominal del correo ni los documentos.

## Modelo de estado por caso

Cada caso necesita estados independientes:

| Dimensión | Estados útiles | Fuente que se debe consultar |
| --- | --- | --- |
| Identidad | confirmada, ambigua, no encontrada | Curso y nómina de SIC; RUT o `pkNomina` para confirmar, nunca solo nombre |
| Datos de práctica | completo, ausente, diferente, no aplica, incierto | `InfoPracticaLaboral` y formulario actual |
| Respaldo local | disponible, falta, tipo incorrecto, por revisar | Archivo seleccionado por la persona y tipo esperado |
| Adjunto SIC | ya presente, falta, posible duplicado, incierto | Listado `obtenerArchivoFase` del curso/fase/etapa |
| Acción | ninguna, completar datos, adjuntar, ambas, detener | Revisión humana de las cuatro dimensiones anteriores |

«OK» en un Excel expresa el estado de esa planilla, no certifica que SIC tenga el adjunto. Asimismo, un PDF por nombre no demuestra por sí solo que corresponda al curso o tipo de respaldo correcto. El sitio adjunta por curso, fase y etapa; los scripts anteriores no identifican una relación individual entre PDF y alumno dentro de SIC.

## Flujo propuesto para la extensión

1. **Elegir curso y comprobar disponibilidad.** Confirmar el código visible, el `idCurso` de la URL y que la fase lectiva permita trabajar en práctica laboral. Una página bloqueada detiene el flujo.
2. **Traer el estado actual.** Leer la nómina completa, las prácticas registradas y el listado de adjuntos. Registrar cuándo se consultó cada lista para no trabajar sobre una vista antigua.
3. **Incorporar la lista complementaria.** El correo da nombres y tipo esperado, pero no RUT. La persona debe seleccionar o confirmar cada alumno de la nómina antes de asociar un archivo o datos. La lista privada puede introducirse localmente; no debe quedar dentro del código fuente.
4. **Cruzar con fuentes locales.** Mostrar qué PDF existe, de qué carpeta proviene y qué tipo de respaldo parece ser. Un documento de renuncia o contacto no se trata como convenio de práctica.
5. **Clasificar cada caso.** Distinguir datos faltantes, archivo faltante, ambos, ya completo y caso que requiere aclaración. Los casos con registro previo se comparan campo por campo; no se sobrescriben por defecto.
6. **Revisar condiciones especiales.** Comprobar la carta firmada cuando el único respaldo sea WhatsApp; resolver discrepancias de participación, jornada o E-RUT con la fuente institucional correspondiente. Una constancia de «sin respuesta» requiere revisar el respaldo concreto.
7. **Preparar acciones explícitas.** Mostrar curso, alumno confirmado, tipo de documento, etapa, archivo y cambios de datos propuestos. La persona aprueba cada lote o caso antes de una operación que escriba en SIC.
8. **Ejecutar y verificar.** Después de cada guardado o carga, releer SIC. Si la respuesta es incierta, detenerse y consultar el estado antes de reintentar. Registrar un resultado local mínimo para evitar duplicados.

## Límites actuales

La extensión coteja las filas de práctica y los nombres de adjuntos que SIC ya muestra en el DOM, además de los PDF locales. No lee la nómina completa ni el formulario detallado `InfoPracticaLaboral`, no abre el modal automáticamente y no adjunta archivos. Una grilla paginada o un modal cerrado deja la ausencia como «no verificable». El cotejo por nombre de archivo no prueba el contenido del PDF ni su pertenencia individual. **El cotejo aún no se ha validado en una sesión SIC viva de los 11 casos**, y no habilita cargas automáticas.

La respuesta al correo no confirma que todos los respaldos estén disponibles. Antes de practicar con archivos concretos, revisar las carpetas actualizadas y el listado actual de SIC. No se envió ni modificó ningún correo y no se realizó ninguna carga en SIC durante esta investigación.
