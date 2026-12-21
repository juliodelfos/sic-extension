# Roadmap

## Etapa 1 — Base documentada y prototipo local

- [x] Registrar contexto, flujos, estructura HTML observada, formato Excel, scripts anteriores y límites.
- [x] Separar el prototipo de extensión en `extension/`.
- [x] Quitar del código compartido las excepciones que contenían nombres y nombres de PDF reales.
- [x] Corregir la revisión cuando un PDF es candidato para varios alumnos o hay varios PDF candidatos.
- [x] Reconocer la página de práctica bloqueada por fase lectiva no visada y desactivar la revisión.
- [ ] Revisar el lector XLSX y matching con fixtures sintéticos.
- [ ] Validar el popup y el panel en Chrome/Edge.

## Etapa 2 — Revisión de adjuntos confiable

- Probar el panel en una sesión SIC cuando haya un curso disponible.
- Probar matrices válidas, encabezados incorrectos, filas vacías, nombres duplicados, carpetas y PDF ambiguos con datos sintéticos.
- Definir si las excepciones de matching se reemplazan por mejores reglas o por overrides locales que no se suben al repo.
- Exportar un reporte local solo si se acuerda el esquema y el manejo de datos personales.
- Mantener esta etapa sin llamadas que escriban en SIC hasta validar la experiencia de revisión.

## Etapa 3 — Reconciliación de actualizaciones parciales

- [x] Documentar el escenario de cursos con datos y adjuntos ya cargados.
- [x] Crear un paquete local de simulación con 11 casos, 17 columnas base, columnas R–U y 15 PDF ficticios.
- [x] Mostrar un plan de complemento por alumno y agrupar varios PDF sin escribir en SIC.
- [x] Permitir seleccionar varios PDF sueltos o una carpeta completa desde controles distintos.
- [x] Probar la selección y vista de complemento de 0056-1 en el navegador: el usuario informó siete filas y diez PDF visibles (última fila truncada en el resultado compartido).
- [x] Probar 0056-2: el usuario informó cuatro filas, cinco PDF y el paso de `DATOS_INCOMPLETOS` esperado.
- [x] Implementar cotejo de solo lectura contra las grillas visibles de práctica y adjuntos, sin usar T/U como fuente SIC.
- [ ] Probar el cotejo en una sesión SIC viva con grillas completas, paginadas y modal abierto/cerrado. Ver [ACTUALIZACIONES_PARCIALES.md](ACTUALIZACIONES_PARCIALES.md).
- Obtener una lista de casos complementarios sin publicar datos personales en el repo.
- Resolver la identidad por curso y RUT/clave de nómina; el correo contiene nombres, no RUT.
- Leer el registro y el listado de adjuntos actuales de SIC antes de proponer cambios.
- Separar «faltan datos», «falta archivo», «faltan ambos», «ya existe» y «requiere revisión».
- No reintentar una carga con resultado incierto hasta releer SIC.

## Etapa 4 — Llenado asistido de prácticas

- Comparar las dos matrices utilizadas por los scripts anteriores.
- Definir el formato canónico y validaciones de RUT, empresa, dirección, comuna, teléfono, tamaño, jornada, fechas y actividad económica.
- Tomar opciones de formularios desde SIC en tiempo de uso; no depender de snapshots guardados como fuente vigente.
- Completar formulario y dejar el guardado manual hasta validar precisión y recuperación de errores.

## Etapa 5 — Actualización bancaria y guardado integrado

- [x] Leer la hoja con «Subsidios» por encabezado y preparar la vista previa por curso.
- [x] Buscar cada alumno por RUT, comprobar la identidad de la ficha y usar los selectores dependientes de SIC para banco y tipo de cuenta.
- [x] Mostrar una confirmación antes de iniciar la secuencia; procesar de a un alumno y detener ante respuesta incierta.
- [x] Comprobar que SIC mantiene el número de cuenta después de cargar el tipo de cuenta.
- [ ] Validar en una sesión SIC los tipos de cuenta de todos los bancos admitidos y confirmar la persistencia de cada actualización.
- [ ] Añadir llenado asistido de datos de práctica solo después de acordar validaciones y una confirmación por registro.
- [ ] Mantener la revisión/carga de adjuntos como flujo separado, con verificación de duplicados y respuesta incierta.

## Criterio de avance

Cada etapa debe actualizar `docs/FLUJOS.md`, `docs/FORMATO_MATRIZ.md` y este roadmap. Si falta una sesión de SIC para verificar algo, dejarlo marcado como pendiente en vez de asumir el resultado.
