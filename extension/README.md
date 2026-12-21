# SIC Asistente

Extensión Manifest V3 para apoyar dos procesos en SIC administrativo:

- Revisar localmente la correspondencia de PDF de práctica laboral con los alumnos del curso abierto.
- Cargar datos bancarios desde un libro Excel en **Mantenedores → Alumnos**.

## Instalar o actualizar

1. Abre `chrome://extensions` o `edge://extensions`.
2. Activa **Modo de desarrollador**.
3. Selecciona **Cargar descomprimida** y elige esta carpeta `extension-sic`. Si ya está instalada, pulsa **Recargar**.
4. Abre o recarga la página de SIC donde trabajarás.
5. Abre la extensión y pulsa **Abrir asistente en SIC**.

## Revisión de respaldos de práctica

En **Inicio de Práctica Laboral**, selecciona la matriz `.xlsx` y los PDF sueltos o la carpeta del curso. Pulsa **Preparar revisión**. El asistente muestra coincidencias y casos que requieren revisión manual; esta función no carga PDF ni actualiza esos datos en SIC.

Cuando el libro incluye **“Cruce estudiante-empresa”**, el asistente usa esa hoja para el listado de estudiantes con práctica asignada. La revisión normal usa código del curso y nombre para cotejar los PDF; en el modo de complemento también se comparan RUT y datos de empresa, comuna y fechas de práctica. Conserva compatibilidad con matrices antiguas con `Código curso` en B y `Nombre alumno` en C de la primera hoja. Para la revisión de adjuntos simulada, consulta `../pruebas/datos_prueba_complemento/LEEME.txt`.

## Carga de datos bancarios

En **Mantenedores → Alumnos**, selecciona el libro `.xlsx` y pulsa **Leer libro**. Se busca una hoja cuyo nombre contenga `Subsidios`. El asistente ubica por encabezado las columnas de RUT, nombre, banco, tipo de cuenta y número de cuenta; admite el formato antiguo y el formato con banco/tipo/número en H, I y J. Si la hoja no tiene una columna de curso, usa el código `CAP-…` que aparece en la parte superior del libro.

Selecciona el curso y revisa la vista previa. Las filas con RUT inválido o repetido, datos incompletos o banco sin equivalencia se excluyen. **Mercado Pago** requiere revisión manual porque no aparece en las opciones del formulario. Los bancos y tipos se eligen en las listas de SIC; si SIC no ofrece el tipo indicado, la carga se detiene en esa fila. El número de cuenta se comprueba antes de guardar.

Al pulsar **Iniciar carga secuencial**, la extensión busca a cada persona por RUT, verifica la identidad de la ficha y guarda los datos bancarios del Excel, sobrescribiendo los que ya tenga SIC. Espera una respuesta de SIC antes de continuar. **Detener después de la fila actual** termina la operación en curso y deja las filas pendientes disponibles para reanudar mientras el panel permanezca abierto. Revisa el estado final y confirma en SIC los casos que indiquen error o revisión.

## Privacidad y alcance

Los archivos seleccionados se leen localmente en el navegador y no se suben a un servicio de la extensión. Durante la carga bancaria, SIC recibe los cambios de cada participante mediante el formulario del sitio. La extensión no incluye servidor, telemetría ni dependencias remotas.

El lector `.xlsx` usa API del navegador y admite compresión ZIP Store/Deflate. La extensión solo se inyecta en `sicadministrativo.sence.cl`, en las pantallas de Inicio de Práctica Laboral y Alumnos.