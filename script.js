// ===== Configuração =====
// Troque pelo número real (código do país + DDD + número, só dígitos)
const WHATSAPP_NUMBER = '5511900000000';
const EMPRESA = 'Prime Staff Eventos';

// Serviços que aparecem no "Monte sua equipe"
const SERVICOS = ['Carregadores', 'Limpeza', 'Segurança', 'Garçons', 'Recepção', 'Bartenders', 'Produção', 'Copeiras'];

const waLink = (msg) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// Ano no rodapé
$('#year').textContent = new Date().getFullYear();

// Fotos que não carregarem ficam com o fundo colorido
$$('.photo img').forEach((img) => {
  const fail = () => img.classList.add('broken');
  if (img.complete && img.naturalWidth === 0 && img.src) fail();
  img.addEventListener('error', fail);
});

// Links de WhatsApp
$$('.js-whatsapp').forEach((el) => {
  el.href = waLink(el.dataset.msg || `Olá! Vim pelo site da ${EMPRESA} e gostaria de um orçamento.`);
  el.target = '_blank';
  el.rel = 'noopener';
});

// Header, barra do celular e link ativo no menu
const header = $('#header');
const mobileBar = $('.mobile-bar');
const sections = $$('main section[id]');
const navLinks = $$('.nav a:not(.btn)');
const onScroll = () => {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 20);
  const nearQuote = $('#orcamento').getBoundingClientRect().top < window.innerHeight * 0.6;
  mobileBar.classList.toggle('show', y > 500 && !nearQuote);
  let current = '';
  sections.forEach((s) => { if (s.getBoundingClientRect().top < 140) current = s.id; });
  navLinks.forEach((a) => a.classList.toggle('current', a.getAttribute('href') === `#${current}`));
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Menu mobile
const toggle = $('#menuToggle');
const nav = $('#nav');
const setMenu = (open) => {
  nav.classList.toggle('open', open);
  toggle.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
};
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
$$('a', nav).forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// Animação ao rolar
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach((el) => io.observe(el));

// Contadores
const countIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const end = Number(el.dataset.count);
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min((t - start) / 1400, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    countIO.unobserve(el);
  });
}, { threshold: 0.6 });
$$('[data-count]').forEach((c) => countIO.observe(c));

// Abas de tipos de evento
const tabs = $$('.tab');
const selectTab = (tab) => {
  tabs.forEach((t) => {
    const on = t === tab;
    t.classList.toggle('active', on);
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    $(`#${t.getAttribute('aria-controls')}`).hidden = !on;
  });
};
tabs.forEach((t, i) => {
  t.addEventListener('click', () => selectTab(t));
  t.addEventListener('keydown', (e) => {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!dir) return;
    const next = tabs[(i + dir + tabs.length) % tabs.length];
    next.focus();
    selectTab(next);
  });
});

// Depoimentos (slider)
const slider = $('#slider');
const track = $('.slider__track', slider);
const slides = $$('.slide', slider);
const dotsWrap = $('.slider__dots', slider);
let index = 0;
let timer;
const goTo = (i) => {
  index = (i + slides.length) % slides.length;
  track.style.transform = `translateX(-${index * 100}%)`;
  $$('button', dotsWrap).forEach((d, j) => d.classList.toggle('active', j === index));
};
slides.forEach((_, i) => {
  const b = document.createElement('button');
  b.setAttribute('aria-label', `Depoimento ${i + 1}`);
  b.addEventListener('click', () => { goTo(i); restart(); });
  dotsWrap.appendChild(b);
});
$$('.slider__btn', slider).forEach((b) => b.addEventListener('click', () => { goTo(index + Number(b.dataset.dir)); restart(); }));
const restart = () => { clearInterval(timer); timer = setInterval(() => goTo(index + 1), 6000); };
goTo(0);
restart();

// ===== Monte sua equipe =====
const picker = $('#picker');
const totalEl = $('#totalPros');
const qtd = Object.fromEntries(SERVICOS.map((s) => [s, 0]));

picker.innerHTML = SERVICOS.map((s) => `
  <div class="picker__item" data-servico="${s}">
    <span class="picker__name">${s}</span>
    <div class="stepper">
      <button type="button" data-step="-1" aria-label="Menos ${s}">−</button>
      <output aria-live="polite">0</output>
      <button type="button" data-step="1" aria-label="Mais ${s}">+</button>
    </div>
  </div>`).join('');

const render = () => {
  let total = 0;
  $$('.picker__item', picker).forEach((item) => {
    const n = qtd[item.dataset.servico];
    total += n;
    $('output', item).textContent = n;
    item.classList.toggle('on', n > 0);
  });
  totalEl.textContent = total;
  if (total > 0) picker.classList.remove('invalid-group');
};

picker.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-step]');
  if (!btn) return;
  const s = btn.closest('.picker__item').dataset.servico;
  qtd[s] = Math.max(0, Math.min(99, qtd[s] + Number(btn.dataset.step)));
  render();
});

const form = $('#quoteForm');

// Atalhos: "Usar esta equipe" e pacotes preenchem o formulário
$$('[data-preset]').forEach((a) => a.addEventListener('click', () => {
  SERVICOS.forEach((s) => { qtd[s] = 0; });
  a.dataset.preset.split(',').forEach((s) => { qtd[s] = 2; });
  form.tipo.value = a.dataset.tipo || '';
  render();
}));
$$('[data-plan]').forEach((a) => a.addEventListener('click', () => {
  form.detalhes.value = `Tenho interesse no pacote ${a.dataset.plan}.`;
}));

// Máscara simples de telefone
form.whatsapp.addEventListener('input', (e) => {
  const d = e.target.value.replace(/\D/g, '').slice(0, 11);
  e.target.value = d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
    : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d;
});

// Envio -> WhatsApp
const errorMsg = $('#formError');
const overlay = $('#overlay');

form.addEventListener('submit', (ev) => {
  ev.preventDefault();
  let ok = true;
  $$('[required]', form).forEach((f) => {
    const bad = !f.value.trim();
    f.classList.toggle('invalid', bad);
    if (bad) ok = false;
  });
  const equipe = SERVICOS.filter((s) => qtd[s] > 0);
  if (!equipe.length) { ok = false; picker.classList.add('invalid-group'); }
  errorMsg.hidden = ok;
  if (!ok) {
    ($('.invalid', form) || picker).scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  const d = new FormData(form);
  const data = d.get('data').split('-').reverse().join('/');
  const total = equipe.reduce((n, s) => n + qtd[s], 0);
  const linhas = [
    `*Pedido de orçamento - ${EMPRESA}*`,
    '',
    '*Equipe:*',
    ...equipe.map((s) => `• ${qtd[s]}x ${s}`),
    `Total: ${total} profissionais`,
    '',
    `*Evento:* ${d.get('tipo')}`,
    `*Data:* ${data}`,
    `*Cidade:* ${d.get('cidade')}`,
  ];
  if (d.get('convidados')) linhas.push(`*Convidados:* ${d.get('convidados')}`);
  linhas.push('', `*Nome:* ${d.get('nome')}`, `*WhatsApp:* ${d.get('whatsapp')}`);
  if (d.get('detalhes').trim()) linhas.push(`*Detalhes:* ${d.get('detalhes').trim()}`);

  overlay.hidden = false;
  setTimeout(() => {
    window.open(waLink(linhas.join('\n')), '_blank');
    overlay.hidden = true;
  }, 900);
});

$$('[required]', form).forEach((f) => f.addEventListener('input', () => f.classList.remove('invalid')));
render();
