// Censo · Evidência v1.6 — na instalação abre as Opções para escolher a pasta de destino.
chrome.runtime.onInstalled.addListener(d => { if (d.reason === 'install') chrome.runtime.openOptionsPage(); });
