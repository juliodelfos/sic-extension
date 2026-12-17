(() => {
  'use strict';

  const COURSE_RE = /\bCAP-\d{2}-\d{2}-\d{2}-\d{4}-\d+\b/g;
  const STOP = new Set(['con','conv','convenio','convenios','carta','cart','cartas','car','conc','y','a','de','del','la','el','por','sin','merged','aac','1','2','pdf','whatsapp','renuncia','jefatura','practica','rechazo','rechazando','respuesta','correo','constancia','contacto','firmada']);
  const normalize = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es-CL');
  const words = value => normalize(value).match(/[a-z0-9]+/g) || [];
  const canonical = word => ({ashley:'ashelyn', ashelyn:'ashelyn', jonathan:'jhonattan', jhonattan:'jhonattan'})[word] || word;
  const studentTokens = name => words(name).map(canonical);
  const fileTokens = name => words(name).filter(word => !STOP.has(word)).map(canonical);
  const documentType = name => {
    const value = normalize(name);
    if (value.includes('whatsapp')) return 'WhatsApp de renuncia';
    if (value.includes('jefatura')) return 'Carta firmada por jefatura';
    if (value.includes('convenio') && value.includes('carta')) return 'Convenio y carta de práctica';
    if (value.includes('rechaz')) return 'Carta de rechazo';
    if (value.includes('constancia') || value.includes('sin respuesta') || value.includes('correo')) return 'Constancia de contacto';
    return 'Tipo no identificado';
  };
  const requiredTypes = value => {
    const kind = normalize(value);
    if (kind.includes('whatsapp')) return ['WhatsApp de renuncia', 'Carta firmada por jefatura'];
    if (kind.includes('convenio')) return ['Convenio y carta de práctica'];
    if (kind.includes('rechaz')) return ['Carta de rechazo'];
    if (kind.includes('sin respuesta')) return ['Constancia de contacto'];
    return [];
  };
  const activeCourse = () => {
    const courses = new Set((document.body?.innerText || '').match(COURSE_RE) || []);
    return courses.size === 1 ? [...courses][0] : null;
  };
  const practiceState = () => {
    const text = document.body?.innerText || '';
    if (/Para dar inicio a pr[aá]ctica laboral, debe estar visada la fase lectiva\./i.test(text)) return 'fase no visada';
    if (document.querySelector('#Agregar') && document.querySelector('#btnAdjuntarFase') &&
        document.querySelector('#GrillaAlumnosPracticaLaboral')) return 'disponible';
    return 'pantalla no reconocida';
  };

  function zipEntries(buffer) {
    const view = new DataView(buffer);
    const bytes = new Uint8Array(buffer);
    const decoder = new TextDecoder();
    let eocd = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65558); i--) {
      if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error('El archivo no parece ser un Excel .xlsx válido.');
    const count = view.getUint16(eocd + 10, true);
    let offset = view.getUint32(eocd + 16, true);
    const entries = new Map();
    for (let n = 0; n < count; n++) {
      if (view.getUint32(offset, true) !== 0x02014b50) throw new Error('No se pudo leer la estructura del Excel.');
      const method = view.getUint16(offset + 10, true);
      const size = view.getUint32(offset + 20, true);
      const nameLength = view.getUint16(offset + 28, true);
      const extraLength = view.getUint16(offset + 30, true);
      const commentLength = view.getUint16(offset + 32, true);
      const localOffset = view.getUint32(offset + 42, true);
      const name = decoder.decode(bytes.slice(offset + 46, offset + 46 + nameLength));
      const localNameLength = view.getUint16(localOffset + 26, true);
      const localExtraLength = view.getUint16(localOffset + 28, true);
      const start = localOffset + 30 + localNameLength + localExtraLength;
      entries.set(name, {method, data: bytes.slice(start, start + size)});
      offset += 46 + nameLength + extraLength + commentLength;
    }
    return entries;
  }

  async function unzipText(entries, path) {
    const entry = entries.get(path);
    if (!entry) throw new Error(`Falta ${path} en la matriz Excel.`);
    if (entry.method === 0) return new TextDecoder().decode(entry.data);
    if (entry.method !== 8 || typeof DecompressionStream === 'undefined') throw new Error('Este navegador no puede descomprimir esta matriz Excel.');
    const stream = new Blob([entry.data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new TextDecoder().decode(await new Response(stream).arrayBuffer());
  }

  function xml(text) {
    const doc = new DOMParser().parseFromString(text, 'application/xml');
    if (doc.querySelector('parsererror')) throw new Error('No se pudo interpretar una hoja de la matriz Excel.');
    return doc;
  }

  async function readMatrix(file) {
    const entries = zipEntries(await file.arrayBuffer());
    const wb = xml(await unzipText(entries, 'xl/workbook.xml'));
    const firstSheet = wb.getElementsByTagNameNS('*', 'sheet')[0];
    if (!firstSheet) throw new Error('La matriz no contiene hojas.');
    const relId = firstSheet.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id');
    const rels = xml(await unzipText(entries, 'xl/_rels/workbook.xml.rels'));
    const relation = Array.from(rels.getElementsByTagNameNS('*', 'Relationship')).find(node => node.getAttribute('Id') === relId);
    if (!relation) throw new Error('No se encontró la primera hoja de la matriz.');
    let sheetPath = relation.getAttribute('Target');
    if (sheetPath.startsWith('/')) sheetPath = sheetPath.slice(1);
    else if (!sheetPath.startsWith('xl/')) sheetPath = `xl/${sheetPath}`;
    const parts = [];
    for (const part of sheetPath.split('/')) { if (part === '..') parts.pop(); else if (part && part !== '.') parts.push(part); }
    const sheet = xml(await unzipText(entries, parts.join('/')));
    let shared = [];
    if (entries.has('xl/sharedStrings.xml')) {
      const strings = xml(await unzipText(entries, 'xl/sharedStrings.xml'));
      shared = Array.from(strings.getElementsByTagNameNS('*', 'si'), item => Array.from(item.getElementsByTagNameNS('*', 't')).map(t => t.textContent).join(''));
    }
    return Array.from(sheet.getElementsByTagNameNS('*', 'row')).map(row => {
      const cells = {};
      for (const cell of Array.from(row.getElementsByTagNameNS('*', 'c'))) {
        const col = cell.getAttribute('r').replace(/[0-9]/g, '');
        const type = cell.getAttribute('t');
        const value = cell.getElementsByTagNameNS('*', 'v')[0]?.textContent || '';
        if (type === 's') cells[col] = shared[Number(value)] ?? '';
        else if (type === 'inlineStr') cells[col] = Array.from(cell.getElementsByTagNameNS('*', 't')).map(t => t.textContent).join('');
        else cells[col] = value;
      }
      return cells;
    });
  }

  function makePanel() {
    if (document.querySelector('#sic-asistente-host')) return;
    const host = document.createElement('div');
    host.id = 'sic-asistente-host';
    Object.assign(host.style, {position:'fixed', zIndex:'2147483647', right:'18px', bottom:'18px'});
    document.documentElement.append(host);
    const root = host.attachShadow({mode:'open'});
    root.innerHTML = `
      <style>
        * { box-sizing:border-box } .panel { width:390px; max-height:82vh; overflow:auto; padding:16px; border:1px solid #c8d2dc; border-radius:10px; background:#fff; color:#172635; box-shadow:0 8px 32px #14202b40; font:14px/1.45 system-ui,sans-serif }
        header { display:flex; align-items:center; justify-content:space-between } h2 { margin:0; font-size:18px } button { border:0; border-radius:5px; padding:8px 11px; color:#fff; background:#075b9a; cursor:pointer } button.secondary { background:#526574 } button:disabled { opacity:.55; cursor:wait }
        label { display:block; margin-top:12px; font-weight:650 } input { display:block; width:100%; margin-top:5px } .muted { color:#5b6975; font-size:12px } #status { margin-top:12px; white-space:pre-wrap } #results { margin-top:12px; max-height:32vh; overflow:auto } table { width:100%; border-collapse:collapse; font-size:12px } th,td { padding:5px 3px; border-bottom:1px solid #e4e9ed; text-align:left; vertical-align:top } .listo { color:#137333 } .revisar { color:#a15c00 } .missing,.excluded { color:#8a2630 }
      </style>
      <section class="panel" aria-label="SIC Asistente">
        <header><h2>SIC Asistente</h2><button id="close" class="secondary" title="Cerrar">Cerrar</button></header>
        <p id="course"></p>
        <label for="matrix">Matriz de prácticas (.xlsx)</label><input id="matrix" type="file" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet">
        <p class="muted">Primera hoja: fila 1 con «Código curso» en B y «Nombre alumno» en C. La extensión valida estos encabezados.</p>
        <label for="pdfFiles">Archivos PDF (puedes elegir varios)</label><input id="pdfFiles" type="file" accept=".pdf,application/pdf" multiple>
        <label for="pdfFolder">Carpeta completa (elige una carpeta)</label><input id="pdfFolder" type="file" webkitdirectory>
        <p id="selectedCount" class="muted">Ningún PDF seleccionado.</p>
        <button id="review">Preparar revisión</button>
        <div id="status" role="status">La preparación solo analiza nombres y no envía ni guarda archivos.</div>
        <div id="results"></div>
        <p class="muted">Los archivos se procesan localmente en este navegador. Revisa todas las coincidencias antes de continuar.</p>
      </section>`;
    const course = activeCourse();
    const state = practiceState();
    root.querySelector('#course').textContent = course ? `Curso detectado: ${course}` : 'No pude identificar un curso único en esta pantalla.';
    const selectedFiles = () => {
      const loose = Array.from(root.querySelector('#pdfFiles').files || []);
      const folder = Array.from(root.querySelector('#pdfFolder').files || []);
      return [...loose, ...folder].filter(file => file.name.toLowerCase().endsWith('.pdf'));
    };
    const showSelectedCount = () => {
      const loose = root.querySelector('#pdfFiles').files?.length || 0;
      const folder = root.querySelector('#pdfFolder').files?.length || 0;
      root.querySelector('#selectedCount').textContent = `${selectedFiles().length} PDF seleccionados (${loose} archivos sueltos, ${folder} archivos en carpeta).`;
    };
    root.querySelector('#pdfFiles').addEventListener('change', showSelectedCount);
    root.querySelector('#pdfFolder').addEventListener('change', showSelectedCount);
    if (state !== 'disponible') {
      root.querySelector('#matrix').disabled = true;
      root.querySelector('#pdfFiles').disabled = true;
      root.querySelector('#pdfFolder').disabled = true;
      root.querySelector('#review').disabled = true;
      root.querySelector('#status').textContent = state === 'fase no visada'
        ? 'SIC indica que la fase lectiva debe estar visada antes de iniciar práctica laboral. Este curso aún no ofrece el formulario ni el modal de adjuntos.'
        : 'No se encontraron los controles de práctica laboral esperados en esta pantalla de SIC.';
    }
    root.querySelector('#close').onclick = () => host.remove();
    root.querySelector('#review').onclick = async event => {
      const button = event.currentTarget;
      const status = root.querySelector('#status');
      const matrix = root.querySelector('#matrix').files[0];
      const files = selectedFiles();
      if (!course || practiceState() !== 'disponible') { status.textContent = 'La práctica laboral no está disponible en esta pantalla.'; return; }
      if (!matrix || !files.length) { status.textContent = 'Selecciona la matriz Excel y varios PDF o una carpeta que los contenga.'; return; }
      button.disabled = true;
      try {
        status.textContent = 'Leyendo la matriz y comparando nombres…';
        const rows = await readMatrix(matrix);
        if (normalize(rows[0]?.B) !== 'codigo curso' || normalize(rows[0]?.C) !== 'nombre alumno') {
          throw new Error('Formato de Excel no reconocido. En la primera hoja, la fila 1 debe tener «Código curso» en B y «Nombre alumno» en C.');
        }
        const students = rows.slice(1).flatMap((row, index) => row.B === course ? [{row:index + 2, name:(row.C || '').trim(), scenario:row.R || '', expected:row.S || '', dataState:row.T || '', attachmentState:row.U || ''}] : []);
        if (!students.length) throw new Error(`No hay alumnos en la primera hoja de la matriz para ${course}.`);
        if (students.some(student => !student.name)) throw new Error('Hay una fila del curso sin nombre de alumno en la columna C. Corrige la matriz antes de seguir.');
        const folder = course.split('-').slice(-2).join('-');
        const available = files.filter(file => file.name.toLowerCase().endsWith('.pdf') && (!file.webkitRelativePath || file.webkitRelativePath.split('/').includes(folder)));
        const complement = normalize(rows[0]?.R) === 'escenario' && students.some(student => normalize(student.scenario) === 'complemento');
        if (complement) {
          if (normalize(rows[0]?.S) !== 'respaldo esperado' || normalize(rows[0]?.T) !== 'datos sic simulados' || normalize(rows[0]?.U) !== 'adjuntos sic simulados')
            throw new Error('El ejemplo de complemento requiere los encabezados R–U documentados.');
          if (students.some(student => normalize(student.scenario) !== 'complemento'))
            throw new Error('El curso mezcla filas de complemento con otro escenario.');
          const matches = students.map(student => ({student, candidates:available.filter(file => {
            const fw = fileTokens(file.name), sw = new Set(studentTokens(student.name));
            return fw.length >= 2 && fw.every(word => sw.has(word));
          })}));
          const usage = new Map();
          for (const match of matches) for (const file of match.candidates) usage.set(file, (usage.get(file) || 0) + 1);
          const results = matches.map(({student, candidates}) => {
            const expected = requiredTypes(student.expected);
            const found = new Set(candidates.map(file => documentType(file.name)));
            const missing = expected.filter(type => !found.has(type));
            const shared = candidates.some(file => usage.get(file) > 1);
            const status = !expected.length || shared || missing.length ? 'revisar' : 'preparado para cotejo';
            const dataState = normalize(student.dataState);
            const nextStep = status === 'revisar' ? 'Resolver documentos y asociación con alumno'
              : dataState === 'datos_incompletos' ? 'Cotejar registro existente; completar solo campos faltantes y verificar adjuntos'
              : dataState === 'datos_existentes' ? 'Confirmar datos existentes y verificar si falta adjuntar respaldo'
              : dataState === 'no_aplica' ? 'Verificar respaldo; no crear práctica solo por existir un PDF'
              : 'Revisar estado de datos antes de decidir una acción';
            return {student, candidates, missing, shared, status, nextStep};
          });
          const ready = results.filter(item => item.status === 'preparado para cotejo').length;
          status.textContent = `Complemento simulado: ${results.length} casos, ${ready} con respaldos esperados y ${results.length - ready} por revisar. Los estados del Excel no describen SIC real; antes de cualquier carga hay que cotejar allí los datos y adjuntos existentes.`;
          const body = results.map(item => `<tr><td>${escapeHtml(item.student.name)}</td><td>${escapeHtml(item.student.expected)}</td><td>${escapeHtml(item.candidates.map(file => file.name).join(' | ') || '—')}</td><td>${escapeHtml(item.student.dataState)} / ${escapeHtml(item.student.attachmentState)}</td><td>${escapeHtml(item.status)}${item.missing.length ? ': falta ' + escapeHtml(item.missing.join(', ')) : ''}${item.shared ? ': PDF compartido' : ''}<br>${escapeHtml(item.nextStep)}</td></tr>`).join('');
          root.querySelector('#results').innerHTML = `<table><thead><tr><th>Alumno</th><th>Respaldo esperado</th><th>PDF seleccionados</th><th>Estado simulado</th><th>Plan</th></tr></thead><tbody>${body}</tbody></table>`;
          return;
        }
        const matches = students.map(student => ({
          student,
          candidates: available.filter(file => {
            const fw = fileTokens(file.name), sw = new Set(studentTokens(student.name));
            return fw.length >= 2 && fw.every(word => sw.has(word));
          })
        }));
        const fileUsage = new Map();
        for (const match of matches) {
          for (const file of match.candidates) fileUsage.set(file, (fileUsage.get(file) || 0) + 1);
        }
        const proposals = matches.map(({student, candidates}) => {
          if (!candidates.length) return {student, status:'sin archivo', detail:'No se encontró una coincidencia inequívoca.'};
          if (candidates.length > 1) return {student, status:'revisar', detail:candidates.map(file => file.name).join(' | ')};
          const file = candidates[0];
          if (fileUsage.get(file) > 1) return {student, file, status:'revisar', detail:'El PDF coincide con más de un alumno.'};
          return {student, file, status:'listo', detail:''};
        });
        for (const file of available) if (!fileUsage.has(file)) proposals.push({file, status:'excluido', detail:'No coincide con alumnos de la matriz.'});
        for (const file of files) if (file.name.toLowerCase().endsWith('.pdf') && !available.includes(file)) proposals.push({file, status:'excluido', detail:'Está fuera de la carpeta del curso seleccionado.'});
        const counts = Object.fromEntries(['listo','sin archivo','revisar','excluido'].map(key => [key, proposals.filter(item => item.status === key).length]));
        status.textContent = `${students.length} alumnos; ${counts.listo} coincidencias, ${counts['sin archivo']} sin PDF, ${counts.revisar} por revisar y ${counts.excluido} excluidos. No se cargó ningún archivo.`;
        const table = root.querySelector('#results');
        const body = proposals.map(item => `<tr><td>${escapeHtml(item.student?.name || '—')}</td><td>${escapeHtml(item.file?.name || item.detail)}</td><td class="${item.status === 'sin archivo' ? 'missing' : item.status}">${escapeHtml(item.status)}</td></tr>`).join('');
        table.innerHTML = `<table><thead><tr><th>Alumno</th><th>Archivo / detalle</th><th>Estado</th></tr></thead><tbody>${body}</tbody></table>`;
      } catch (error) {
        status.textContent = `No se pudo preparar la revisión: ${error.message}`;
      } finally { button.disabled = false; }
    };
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  }

  chrome.runtime.onMessage.addListener(message => {
    if (message?.type === 'SIC_OPEN_PANEL') makePanel();
  });
})();
