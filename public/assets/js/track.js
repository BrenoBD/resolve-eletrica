/* =========================================================================
   Rastreamento leve — visita, clique no contato, tempo na página, rolagem
   e ranking de botões. Envia eventos para /track (mesmo domínio) via
   sendBeacon (robusto mesmo quando a pessoa sai rumo ao WhatsApp).
   Sem cookies, sem libs, sem dado pessoal.
   ========================================================================= */
(function () {
  'use strict';
  var page = location.pathname;

  function send(data) {
    try {
      data.page = page;
      var body = JSON.stringify(data);
      if (navigator.sendBeacon) {
        navigator.sendBeacon('/track', new Blob([body], { type: 'application/json' }));
      } else {
        fetch('/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body, keepalive: true });
      }
    } catch (e) { /* silêncio */ }
  }

  // ---- visita (pageview) ----
  send({ type: 'view' });

  // rótulo legível de um elemento clicável
  function labelOf(el) {
    var t = (el.getAttribute('data-track') || el.getAttribute('aria-label') || el.textContent || '')
              .replace(/\s+/g, ' ').trim();
    return t.slice(0, 60);
  }

  // ---- cliques: contato (WhatsApp/telefone) + ranking de botões ----
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('a[href],button,[data-track]');
    if (!el) return;
    var href = (el.getAttribute && el.getAttribute('href')) || '';
    var channel = href.indexOf('wa.me') > -1 ? 'whatsapp'
                : (href.indexOf('tel:') === 0 ? 'phone' : null);
    var label = labelOf(el);

    // conversão (mantém a métrica original)
    if (channel) send({ type: 'contact', channel: channel, label: label });

    // ranking: CTAs de verdade (botões, .btn, [data-track] ou contato) — evita ruído
    var isCTA = el.tagName === 'BUTTON' || el.hasAttribute('data-track') ||
                (el.classList && el.classList.contains('btn')) || channel;
    if (isCTA && label) send({ type: 'click', label: label });
  }, true);

  // ---- tempo na página (enviado uma vez, quando a pessoa sai/esconde) ----
  var t0 = Date.now(), sentTime = false;
  function sendTime() {
    if (sentTime) return;
    sentTime = true;
    var secs = Math.round((Date.now() - t0) / 1000);
    if (secs >= 1 && secs <= 1800) send({ type: 'time', val: secs });
  }
  // pagehide cobre navegação; visibilitychange→hidden cobre o mobile (ir pro WhatsApp)
  window.addEventListener('pagehide', sendTime);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') sendTime();
  });

  // ---- profundidade de rolagem (marcos 25/50/75/100, cada um uma vez) ----
  var marks = [25, 50, 75, 100], hit = {}, ticking = false;
  function checkScroll() {
    ticking = false;
    var doc = document.documentElement;
    var total = doc.scrollHeight - window.innerHeight;
    var pct = total <= 0 ? 100 : (doc.scrollTop || document.body.scrollTop) / total * 100;
    for (var i = 0; i < marks.length; i++) {
      var m = marks[i];
      if (!hit[m] && pct >= m - 0.5) { hit[m] = 1; send({ type: 'scroll', val: m }); }
    }
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(checkScroll); }
  }, { passive: true });
  checkScroll(); // página curta já conta os marcos visíveis de cara
})();
