/* Resolve Elétrica: interações mínimas (o FAQ usa <details>, sem JS) */
(function () {
  'use strict';
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  // Abre só uma pergunta do FAQ por vez
  var itens = document.querySelectorAll('.faq details');
  itens.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      itens.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });
})();
