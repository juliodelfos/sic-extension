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

## Carga de datos bancarios desde el Libro de Clases

El archivo de referencia es un **Libro de Clases**: un libro de seguimiento del curso que reúne distintas pestañas con información académica, asistencia, subsidios, contactos y otros registros. Para cargar cuentas bancarias desde **Mantenedores → Alumnos**, se selecciona el libro completo `.xlsx` y se pulsa **Leer libro**. La extensión busca la pestaña cuyo nombre contenga `Subsidios`; en el ejemplo se llama **Pago Subsidios FL**. Las otras pestañas del Libro de Clases no se usan para esta carga.

![Estructura de la hoja Pago Subsidios FL del Libro de Clases](../docs/images/libro-clases-pago-subsidios.png)

*La captura muestra la disposición general de la hoja. Los datos identificatorios de los participantes están difuminados.*

### Cómo está organizada la hoja

En el ejemplo, la parte superior de **Pago Subsidios FL** identifica el curso: el nombre aparece en la fila 1 y el código `CAP-…` en la fila 2 (celda D2). La fila 3 contiene los encabezados de la tabla de participantes en las columnas A–J. Desde K en adelante aparecen las semanas, fechas y cálculos de subsidios; la fila 4 contiene los subencabezados de esos bloques. Los registros de participantes comienzan en la fila 5.

Para la carga bancaria, la extensión usa estos cinco campos de la tabla: **RUT** (columna C), **Nombre del Estudiante** (D), **Banco** (H), **Tipo Cuenta** (I) y **N° Cuenta** (J). Las demás columnas del libro —por ejemplo estado académico, correo, beneficio de cuidados, observaciones, asistencia y montos— no se envían como datos bancarios.

La lectura localiza la fila de encabezados por sus nombres y las columnas por el texto de cada encabezado, por lo que no depende de una fila fija ni de que las columnas estén exactamente en C, D, H, I y J. Esa ubicación corresponde al libro mostrado. Se aceptan encabezados equivalentes de RUT, nombre de estudiante o alumno, banco, tipo de cuenta y número de cuenta. Si no hay una columna de curso en la tabla, la extensión toma el código `CAP-…` de la parte superior del libro.

Selecciona el curso y revisa la vista previa. Las filas con RUT inválido o repetido, datos incompletos o banco sin equivalencia se excluyen. **Mercado Pago** requiere revisión manual porque no aparece en las opciones del formulario. Los bancos y tipos se eligen en las listas de SIC; si SIC no ofrece el tipo indicado, la carga se detiene en esa fila. El número de cuenta se comprueba antes de guardar.

Al pulsar **Iniciar carga secuencial**, la extensión busca a cada persona por RUT, verifica la identidad de la ficha y guarda los datos bancarios del Excel, sobrescribiendo los que ya tenga SIC. Espera una respuesta de SIC antes de continuar. **Detener después de la fila actual** termina la operación en curso y deja las filas pendientes disponibles para reanudar mientras el panel permanezca abierto. Revisa el estado final y confirma en SIC los casos que indiquen error o revisión.

## Privacidad y alcance

Los archivos seleccionados se leen localmente en el navegador y no se suben a un servicio de la extensión. Durante la carga bancaria, SIC recibe los cambios de cada participante mediante el formulario del sitio. La extensión no incluye servidor, telemetría ni dependencias remotas.

El lector `.xlsx` usa API del navegador y admite compresión ZIP Store/Deflate. La extensión solo se inyecta en `sicadministrativo.sence.cl`, en las pantallas de Inicio de Práctica Laboral y Alumnos.