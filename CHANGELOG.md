# Changelog

## 1.6.0 — 2026-12-09
- Quebras de página inteligentes no PDF: cortam numa faixa de linhas em branco perto do fim da página, em vez de a meio de uma linha de texto ou de uma legenda.
- Captura mais robusta: passagem de aquecimento para carregar imagens «lazy», espera pelas imagens, scroll instantâneo (sem `scroll-behavior: smooth`), posição real de cada fatia, barras de scroll escondidas, e elementos `sticky` só escondidos quando estão colados (antes desapareciam conteúdos).
- Página de Opções (abre na instalação): Transferências diretamente, subpasta dentro de Transferências, qualquer pasta à escolha (File System Access API) ou «Guardar como» a cada ficheiro.

## 1.5.0 — 2026-09-11
- SHA-256 do PDF no cabeçalho do TXT; SHA-256 do PDF e do TXT no manifesto CSV.
- Metadados da página no cabeçalho do TXT (título, og:title, site, data de publicação, autor, canonical, idioma), com fallback a JSON-LD.
- Bloco `MAIN TEXT` (corpo do artigo) antes do `PAGE TEXT`.
- Manifesto acumulado (popup + fila) com exportação CSV; CSV por corrida da fila.
- `scripts/manifesto.py`: reconstrução e verificação do manifesto a partir dos ficheiros em disco.
- Código de captura partilhado em `common.js`. Créditos no manifest e no TXT.

## 1.4 — 2026-08
- Modo fila (`ID | URL`) com relatório.
- Sidecar TXT com texto e ligações.

## 1.1 — 2026-08
- Captura por deslizar-e-coser sem debugger; rodapé APA em todas as páginas.
