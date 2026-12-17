const status = document.querySelector('#status');
document.querySelector('#open').addEventListener('click', async () => {
  try {
    const [tab] = await chrome.tabs.query({active: true, currentWindow: true});
    if (!tab?.id || !tab.url?.startsWith('https://sicadministrativo.sence.cl/EjecucionControl/InicioPracticaLaboral')) {
      status.textContent = 'Abre primero Inicio de Práctica Laboral en SIC.';
      return;
    }
    await chrome.tabs.sendMessage(tab.id, {type: 'SIC_OPEN_PANEL'});
    window.close();
  } catch {
    status.textContent = 'No se pudo abrir el asistente. Recarga la página SIC y vuelve a intentarlo.';
  }
});
