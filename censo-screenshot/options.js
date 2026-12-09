// Censo · Evidência v1.6 — opções (pasta de destino)
const $ = id => document.getElementById(id);
const msg = (m, err) => { $('st').textContent = m; $('st').className = err ? 'err' : ''; };
async function load() {
  const s = await CENSO.settingsGet();
  document.querySelector(`input[name=mode][value=${s.mode}]`).checked = true;
  $('sub').value = s.subfolder;
  const h = await CENSO.dirHandleGet().catch(() => null);
  $('picked').textContent = h ? `«${h.name}»` : 'nenhuma escolhida';
}
$('pick').addEventListener('click', async () => {
  try {
    const h = await window.showDirectoryPicker({ mode: 'readwrite', id: 'censo-destino' });
    await CENSO.dirHandleSet(h);
    $('picked').textContent = `«${h.name}»`;
    document.querySelector('input[name=mode][value=custom]').checked = true;
    msg('Pasta escolhida. Clica «Guardar opções».');
  } catch (e) { if (e.name !== 'AbortError') msg('Não foi possível usar essa pasta: ' + e.message + ' (escolhe uma subpasta).', true); }
});
$('save').addEventListener('click', async () => {
  const mode = document.querySelector('input[name=mode]:checked').value;
  if (mode === 'custom' && !(await CENSO.dirHandleGet().catch(() => null))) { msg('Escolhe primeiro a pasta.', true); return; }
  await CENSO.settingsSet({ mode, subfolder: CENSO.cleanSub($('sub').value) || 'evidencia_censo' });
  msg('Opções guardadas. Destino atual: ' + await CENSO.destLabel() + '.');
});
load();
