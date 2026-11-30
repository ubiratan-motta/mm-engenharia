/**
 * MM Engenharia — Landing Page
 * Scroll reveal · Header glassmorphism · Mobile menu · Form submission
 */
(function () {
  'use strict';

  /* ── Scroll reveal ── */
  var reveals = Array.from(document.querySelectorAll('.rv,.rvl,.rvr'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('on');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.07 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('on'); });
  }
  setTimeout(function () {
    reveals.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('on');
    });
  }, 100);

  /* ── Header glassmorphism on scroll ── */
  var hdr = document.getElementById('hdr');
  if (hdr) {
    window.addEventListener('scroll', function () {
      hdr.classList.toggle('up', window.scrollY > 60);
    }, { passive: true });
  }

  /* ── Mobile menu ── */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    var setNav = function (open) {
      nav.classList.toggle('open', open);
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      document.body.classList.toggle('nav-lock', open);
    };
    burger.addEventListener('click', function () {
      setNav(!nav.classList.contains('open'));
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setNav(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) setNav(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 768 && nav.classList.contains('open')) setNav(false);
    });
  }

  /* ── Form: lead submission ──
   * Envia a solicitação por e-mail para a equipe (FormSubmit, AJAX).
   * Na primeira vez, o FormSubmit pede uma confirmação no e-mail de destino.
   * Se o envio falhar, abre o WhatsApp com a mensagem pronta.
   */
  var WA = 'https://wa.me/5541997569604';
  var ENDPOINT = 'https://formsubmit.co/ajax/contato.mm@mmenge.com';
  var form = document.getElementById('lead-form');
  var statusEl = document.getElementById('form-status');

  function val(id) { var el = form.querySelector(id); return el ? el.value.trim() : ''; }
  function setStatus(msg, cls) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.className = 'form-status' + (cls ? ' ' + cls : '');
  }
  function whatsappFallback(d) {
    var lines = ['Olá! Quero solicitar uma demonstração.', '', 'Nome: ' + d.nome, 'WhatsApp: ' + d.tel,
      'E-mail: ' + d.email, 'Empresa: ' + d.empresa, 'Sistema: ' + d.produto];
    if (d.msg) lines.push('', 'Mensagem:', d.msg);
    window.open(WA + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener,noreferrer');
  }

  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var d = { nome: val('#f-nome'), tel: val('#f-tel'), email: val('#f-email'),
        empresa: val('#f-empresa'), produto: val('#f-produto'), msg: val('#f-msg') };
      var ok = form.querySelector('#f-ok');
      if (!d.nome || !d.tel || !d.email || !d.produto) { setStatus('Preencha nome, WhatsApp, e-mail e o sistema de interesse.', 'err'); return; }
      if (ok && !ok.checked) { setStatus('Para enviar, aceite a Política de Privacidade.', 'err'); return; }
      var honey = form.querySelector('[name="_honey"]');
      if (honey && honey.value) return;

      var btn = form.querySelector('button[type="submit"]');
      btn.disabled = true; setStatus('Enviando…');
      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: 'Solicitação de demonstração — ' + d.produto,
          _template: 'table', _captcha: 'false',
          Nome: d.nome, WhatsApp: d.tel, Email: d.email, Empresa: d.empresa,
          Sistema: d.produto, Mensagem: d.msg
        })
      }).then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
        .then(function () {
          form.reset();
          setStatus('Recebemos sua solicitação. Retornamos em até 1 dia útil.', 'ok');
          if (window.plausible) window.plausible('Lead', { props: { sistema: d.produto } });
        })
        .catch(function () {
          setStatus('Não foi possível enviar agora. Abrimos o WhatsApp para você falar com a equipe.', 'err');
          whatsappFallback(d);
        })
        .then(function () { btn.disabled = false; });
    });
  }

  /* ── Medição: cliques de contato (sem dados pessoais) ── */
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || !window.plausible) return;
    var h = a.getAttribute('href');
    if (h.indexOf('wa.me') > -1) window.plausible('WhatsApp');
    else if (h.indexOf('mailto:') === 0) window.plausible('Email');
    else if (/^https:\/\/(paypro|orcapro|coachpro)\.mmenge\.com/.test(h)) window.plausible('Acessar sistema', { props: { sistema: a.textContent.trim() } });
  });
})();
