// ===== Configuração =====
// Troque pelo número real (código do país + DDD + número, só dígitos)
const WHATSAPP_NUMBER = '5511900000000';

const waLink = (msg) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

// Ano no rodapé
document.getElementById('year').textContent = new Date().getFullYear();

// Links de WhatsApp
document.querySelectorAll('.js-whatsapp').forEach((el) => {
  el.href = waLink(el.dataset.msg || 'Olá! Vim pelo site e gostaria de um orçamento.');
  el.target = '_blank';
  el.rel = 'noopener';
});

// Header + barra de progresso
const header = document.getElementById('header');
const bar = document.getElementById('progressBar');
const onScroll = () => {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 40);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Menu mobile
const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
const closeMenu = () => {
  nav.classList.remove('open');
  toggle.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
};
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));

// Animação ao rolar
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Contadores
const counters = document.querySelectorAll('[data-count]');
const countIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const end = Number(el.dataset.count);
    const start = performance.now();
    const dur = 1400;
    const tick = (t) => {
      const p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    countIO.unobserve(el);
  });
}, { threshold: 0.6 });
counters.forEach((c) => countIO.observe(c));

// Formulário de orçamento -> WhatsApp
const form = document.getElementById('quoteForm');
const errorMsg = document.getElementById('formError');
const overlay = document.getElementById('overlay');

form.addEventListener('submit', (ev) => {
  ev.preventDefault();
  let ok = true;
  form.querySelectorAll('[required]').forEach((f) => {
    const bad = !f.value.trim();
    f.classList.toggle('invalid', bad);
    if (bad) ok = false;
  });
  errorMsg.hidden = ok;
  if (!ok) {
    form.querySelector('.invalid')?.focus();
    return;
  }

  const d = new FormData(form);
  const servicos = d.getAll('servicos');
  const data = d.get('data') ? d.get('data').split('-').reverse().join('/') : '';
  const linhas = [
    '*Pedido de orçamento - Prime Staff Eventos*',
    '',
    `*Nome:* ${d.get('nome')}`,
    `*WhatsApp:* ${d.get('whatsapp')}`,
    `*Tipo de evento:* ${d.get('tipo')}`,
    `*Data:* ${data}`,
    `*Cidade:* ${d.get('cidade')}`,
  ];
  if (d.get('qtd')) linhas.push(`*Qtd. de profissionais:* ${d.get('qtd')}`);
  if (servicos.length) linhas.push(`*Serviços:* ${servicos.join(', ')}`);
  if (d.get('detalhes').trim()) linhas.push(`*Detalhes:* ${d.get('detalhes').trim()}`);

  overlay.hidden = false;
  setTimeout(() => {
    window.open(waLink(linhas.join('\n')), '_blank');
    overlay.hidden = true;
  }, 900);
});

form.querySelectorAll('[required]').forEach((f) => {
  f.addEventListener('input', () => f.classList.remove('invalid'));
});
