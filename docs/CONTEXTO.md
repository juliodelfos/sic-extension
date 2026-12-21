# Contexto del proyecto

## Propósito

SIC Asistente busca reunir en una extensión de navegador varias tareas que hoy se realizan con scripts Python que generan JavaScript para pegar en la consola de una sesión autenticada de SIC, más scripts JavaScript específicos por curso.

El repositorio debe poder ser entendido por otra persona o IA sin depender de la conversación original. Este documento registra decisiones, límites y estado; no es una especificación de SIC ni reemplaza validar el comportamiento real.

## Decisiones confirmadas

- El destino es una extensión Manifest V3 para Chrome o Edge, de uso local.
- El sitio de trabajo es `https://sicadministrativo.sence.cl`.
- El primer flujo es detectar el curso abierto, comprobar si práctica laboral está disponible y revisar localmente nombres de alumnos contra nombres de PDF cuando SIC ofrece esa pantalla.
- Los archivos de Excel y PDF se seleccionan por la persona y se procesan en el navegador.
- La revisión debe mostrar coincidencias, faltantes, ambigüedades y archivos excluidos.
- Existe otro escenario: actualizar cursos que ya tienen registros y adjuntos, comprobando primero lo existente y agregando solo datos o respaldos pendientes.
- La revisión de convenios PDF no escribe en SIC. El flujo bancario sí actualiza la ficha del alumno en SIC después de leer y mostrar los datos de Excel, confirmar el curso y pedir confirmación antes de iniciar.
- La documentación del sistema y sus flujos forma parte del producto y debe mantenerse junto con el código.
- No se versionan datos reales de alumnos ni materiales descargados desde SIC.

## Estado observado

La extensión en `extension/` contiene un popup y un content script. En Inicio de Práctica Laboral selecciona archivos localmente para revisar PDF; prioriza la hoja «Cruce estudiante-empresa» de libros de curso y conserva compatibilidad con matrices antiguas. En Mantenedores → Alumnos ofrece una carga bancaria desde una hoja cuyo nombre contiene «Subsidios», con revisión previa, selección de curso y guardado secuencial confirmado. La carga bancaria utiliza el formulario de SIC y espera la respuesta antes de continuar.

El usuario indicó que la detección de práctica funciona. La captura `InicioPracticaLaboralSinFaseLectivaAprobada.html` muestra un curso con la fase lectiva aún no visada: en esa página no hay formulario ni adjuntos de práctica. Después se probó la vista de complemento con el curso 0056-1: la persona informó que el selector mostró siete casos y los PDF de prueba correspondientes. Luego se probó 0056-2: cuatro casos y cinco PDF, incluido el paso previsto para `DATOS_INCOMPLETOS`. Aún no se ha cotejado el estado real de SIC. Esto no equivale a validar selección de archivos, lector XLSX, coincidencias ni comportamiento de carga.

## Historial funcional

1. Existían scripts para preparar datos desde matrices Excel y completar formularios SIC.
2. Algunos scripts anteriores guardan registros directamente; otros solo rellenan el formulario y dejan Guardar a la persona.
3. Había scripts específicos para emparejar y cargar convenios PDF por curso.
4. La revisión de convenios quedó como cotejo local de solo lectura. Posteriormente se incorporó el flujo bancario, que guarda en SIC con vista previa, confirmación por lote, coincidencia de RUT y parada ante respuesta incierta.
5. Se identificó que el formato Excel debía quedar definido y validado, no asumido silenciosamente.

## Límites y preguntas abiertas

- La detección de práctica fue confirmada por el usuario; no se ha validado el flujo completo de Excel y PDF con un curso disponible.
- No se ha definido una plantilla canónica para el flujo de registro de prácticas.
- Las equivalencias de actividad económica y excepciones de nombres dependen de cursos y de datos concretos; no deben generalizarse sin revisión.
- No se ha definido si las reglas especiales de emparejamiento se configurarán en un archivo local, una interfaz o se eliminarán mediante mejoras al algoritmo.
- El guardado de datos bancarios se implementó usando el formulario observado de SIC. La integración debe seguir verificando la ficha por RUT y detenerse si el formulario o la respuesta cambian. El llenado de prácticas y la carga de PDF siguen fuera de la extensión.
- El correo «Documentos convenios prácticas faltantes» del 17 de diciembre de 2026 y su respuesta describen respaldos adicionales en 0056-1/2; la respuesta no confirma cuáles archivos concretos se completaron. Ver [ACTUALIZACIONES_PARCIALES.md](ACTUALIZACIONES_PARCIALES.md).
