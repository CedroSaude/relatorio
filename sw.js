// 02/12/2026 (Daniel: o atalho com a logo "nunca funcionou"): o Chrome/Edge so oferecem "Instalar" para pagina com
// manifesto (+ este service worker). Ele NAO guarda nada: toda pagina vem sempre da internet (o site e do Google).
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* sem cache: o navegador busca normalmente */ });
