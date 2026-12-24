# pwa-buscador-frontend (redirecionamento)

O ComparAI mudou para **https://comparaipwa.github.io/comparai/** (repositório `comparaipwa/comparai`).

Este repositório só existe para que o endereço antigo `https://comparaipwa.github.io/pwa-buscador-frontend/`, já cadastrado no Mercado Livre, Shopee e AliExpress, continue funcionando:

- `index.html` e `404.html` levam qualquer caminho para o mesmo caminho em `/comparai/`, mantendo `?q=`.
- `service-worker.js` substitui o service worker antigo de quem instalou o app aqui, se desliga e recarrega a página.
