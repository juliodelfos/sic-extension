const status = document.querySelector('#status');
document.querySelector('#open').addEventListener('click', async () => {
  try {
    const [tab] = await chrome.tabs.query({active: true, currentWindow: true});
    if (!tab?.id || !/^https:\/\/sicadministrativo\.sence\.cl\/(EjecucionControl\/InicioPracticaLaboral|Alumno)(?:[/?#]|$)/.test(tab.url || '')) {
      status.textContent = 'Abre Inicio de Práctica Laboral o Mantenedores → Alumnos en SIC.';
      return;
    }
    await chrome.tabs.sendMessage(tab.id, {type: 'SIC_OPEN_PANEL'});
    window.close();
  } catch {
    status.textContent = 'No se pudo abrir el asistente. Recarga la página SIC y vuelve a intentarlo.';
  }
});