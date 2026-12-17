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
- La revisión no debe cargar ni guardar nada en SIC.
- La documentación del sistema y sus flujos forma parte del producto y debe mantenerse junto con el código.
- No se versionan datos reales de alumnos ni materiales descargados desde SIC.

## Estado observado

El prototipo en `extension/` contiene un popup y un content script. El content script busca un código de curso en el texto de la página, ofrece seleccionar un XLSX y una carpeta, lee la primera hoja y prepara una tabla de propuestas. Si la matriz incluye las columnas R–U del ejemplo de complemento, agrupa varios documentos por alumno y muestra un plan de cotejo simulado. Valida los encabezados B y C descritos en [FORMATO_MATRIZ.md](FORMATO_MATRIZ.md).

El usuario indicó que la detección de práctica funciona. La captura `InicioPracticaLaboralSinFaseLectivaAprobada.html` muestra un curso con la fase lectiva aún no visada: en esa página no hay formulario ni adjuntos de práctica. Después se probó la vista de complemento con el curso 0056-1: la persona informó que el selector mostró siete casos y los PDF de prueba correspondientes. Luego se probó 0056-2: cuatro casos y cinco PDF, incluido el paso previsto para `DATOS_INCOMPLETOS`. Aún no se ha cotejado el estado real de SIC. Esto no equivale a validar selección de archivos, lector XLSX, coincidencias ni comportamiento de carga.

## Historial funcional

1. Existían scripts para preparar datos desde matrices Excel y completar formularios SIC.
2. Algunos scripts anteriores guardan registros directamente; otros solo rellenan el formulario y dejan Guardar a la persona.
3. Había scripts específicos para emparejar y cargar convenios PDF por curso.
4. Se propuso iniciar la extensión con detección, selección de archivos y revisión; las operaciones de escritura quedarían para etapas posteriores con confirmación y reporte.
5. Se identificó que el formato Excel debía quedar definido y validado, no asumido silenciosamente.

## Límites y preguntas abiertas

- La detección de práctica fue confirmada por el usuario; no se ha validado el flujo completo de Excel y PDF con un curso disponible.
- No se ha definido una plantilla canónica para el flujo de registro de prácticas.
- Las equivalencias de actividad económica y excepciones de nombres dependen de cursos y de datos concretos; no deben generalizarse sin revisión.
- No se ha definido si las reglas especiales de emparejamiento se configurarán en un archivo local, una interfaz o se eliminarán mediante mejoras al algoritmo.
- Antes de añadir guardado o carga automática, hay que comprobar endpoints, formularios, validaciones y resultados actuales de SIC.
- El correo «Documentos convenios prácticas faltantes» del 17 de diciembre de 2026 y su respuesta describen respaldos adicionales en 0056-1/2; la respuesta no confirma cuáles archivos concretos se completaron. Ver [ACTUALIZACIONES_PARCIALES.md](ACTUALIZACIONES_PARCIALES.md).
