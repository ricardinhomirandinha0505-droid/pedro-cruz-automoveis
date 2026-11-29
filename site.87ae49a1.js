(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const H = document.documentElement, B = document.body, PC = window.PC || { carros: [], wa: '351913520990', base: './' };
  const calmo = () => H.classList.contains('calmo');
  const tel = () => matchMedia('(max-width:700px)').matches;
  const toque = () => matchMedia('(pointer:coarse)').matches;
  window.dataLayer = window.dataLayer || [];
  let origem = 'site';
  const evento = (nome, extra = {}) => window.dataLayer.push({ event: nome, origem, ...extra });
  const waLink = (t) => `https://wa.me/${PC.wa}?text=${encodeURIComponent(t)}`;
  const carro = (id) => PC.carros.find(c => c.id === String(id));
  const IMG = (c, i, w) => `${PC.base}img/c/${c.id}/${i}-${w}.webp`;
  const ICO = {
    x: '<svg viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    ant: '<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>', seg: '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.3-.5 0-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.8-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>',
    tel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 007.5.5l3-3a5 5 0 00-7-7l-1.7 1.7M14 11a5 5 0 00-7.5-.5l-3 3a5 5 0 007 7l1.7-1.7"/></svg>'
  };

  /* ---------- reduzir movimento (interruptor do rodapé, guardado) ---------- */
  function interruptor() {
    $$('.calmo-bt').forEach(b => {
      b.setAttribute('aria-pressed', calmo() ? 'true' : 'false');
      b.addEventListener('click', () => {
        const on = !calmo(); H.classList.toggle('calmo', on); dispatchEvent(new Event('calmo')); b.setAttribute('aria-pressed', on ? 'true' : 'false');
        try { localStorage.setItem('pc-calmo', on ? '1' : '0'); } catch (e) {}
        $$('video').forEach(v => { if (on) v.pause(); });
      });
    });
  }

  /* ---------- abertura: o logótipo forma-se e voa para a barra ---------- */
  function abertura(depois) {
    const ab = $('#abertura');
    if (!ab || H.classList.contains('sem-ab')) { B.classList.add('pronto'); ab && ab.remove(); depois(); return; }
    const lgx = $('.ab-logo', ab);
    if (lgx && !lgx.firstElementChild && lgx.dataset.src) {
      fetch(lgx.dataset.src).then(r => r.text()).then(t => { lgx.innerHTML = t; abertura(depois); }).catch(() => { B.classList.add('pronto'); ab.remove(); depois(); });
      return;
    }
    let feito = false;
    const fim = () => { if (feito) return; feito = true; B.classList.add('pronto'); ab.remove(); depois(); };
    const voa = () => {
      if (feito) return;
      const lg = $('.ab-logo', ab), alvo = $('.barra .marca');
      const a = lg.getBoundingClientRect(), b = alvo.getBoundingClientRect();
      const s = b.width / a.width, dx = (b.left + b.width / 2) - (a.left + a.width / 2), dy = (b.top + b.height / 2) - (a.top + a.height / 2);
      ab.classList.add('sai');
      const an = lg.animate([{ transform: 'none' }, { transform: `translate(${dx}px,${dy}px) scale(${s})` }], { duration: 820, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' });
      an.onfinish = fim;
    };
    setTimeout(voa, 1950);
    setTimeout(fim, 4200);
    const salta = () => { voa(); };
    ab.addEventListener('pointerdown', salta, { once: true });
    addEventListener('keydown', salta, { once: true });
  }

  /* ---------- hero: os carros trocam no estúdio, o nome e o preço acompanham ---------- */
  function hero() {
    const pl = $$('.h-plano'), bt = $('.h-agora'), riscos = $$('.h-contagem button');
    if (!pl.length) return;
    const hv = $('.h-video video');
    if (hv) {
      const px = innerWidth * Math.min(2, devicePixelRatio || 1);
      hv.src = hv.dataset.v + (px > 2200 ? '-2560' : px > 1400 ? '-1920' : '-1280') + '.mp4';
      const toca = () => { if (calmo()) hv.pause(); else hv.play().catch(() => {}); };
      toca(); addEventListener('calmo', toca);
      new IntersectionObserver(es => { if (es[0].isIntersecting) toca(); else hv.pause(); }).observe(hv);
    }
    let i = 0, tempo = null;
    const acorda = (f) => { $$('[data-srcset]', f).forEach(x => { x.srcset = x.dataset.srcset; delete x.dataset.srcset; }); $$('[data-src]', f).forEach(x => { x.src = x.dataset.src; delete x.dataset.src; }); };
    const mostra = (n) => {
      const ant = pl[i]; i = (n + pl.length) % pl.length; const nov = pl[i];
      acorda(nov);
      ant.classList.remove('ativo'); ant.classList.add('sai'); nov.classList.add('ativo');
      setTimeout(() => ant.classList.remove('sai'), 1500);
      const c = carro(nov.dataset.id);
      if (c && bt) { bt.dataset.id = c.id; $('.h-nome', bt).textContent = `${c.marca} ${c.modelo}`; $('.h-preco', bt).textContent = c.preco; bt.classList.remove('troca'); void bt.offsetWidth; bt.classList.add('troca'); }
      riscos.forEach((r, k) => { r.classList.toggle('ativo', k === i); r.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
    };
    const corre = () => { clearInterval(tempo); if (!calmo()) tempo = setInterval(() => { if (!document.hidden && visivel) mostra(i + 1); }, 6000); };
    let visivel = true;
    new IntersectionObserver(es => { visivel = es[0].isIntersecting; }).observe($('.hero'));
    addEventListener('load', () => setTimeout(() => pl.slice(1).forEach(acorda), 1200));
    if (pl.length > 1) corre();
    riscos.forEach((r, k) => r.addEventListener('click', () => { if (k !== i) mostra(k); corre(); }));
    $$('.h-seta').forEach(b => b.addEventListener('click', () => { mostra(i + Number(b.dataset.d)); corre(); }));
    let hx = 0; const hz = $('.h-palco');
    hz.addEventListener('touchstart', e => { hx = e.touches[0].clientX; }, { passive: true });
    hz.addEventListener('touchend', e => { if (pl.length < 2) return; const d = e.changedTouches[0].clientX - hx; if (Math.abs(d) > 45) { mostra(i + (d < 0 ? 1 : -1)); corre(); } }, { passive: true });
    bt && bt.dataset.id && bt.addEventListener('click', () => { origem = 'hero-carro'; abreCarro(bt.dataset.id); });
    // ao descer: a imagem aproxima-se devagar e escurece, o título sobe; tudo amortecido, sem molduras
    const zoom = $('.h-zoom'), escuro = $('.h-escuro'), txt = $('.h-txt');
    if (zoom && !tel()) {
      let atual = 0, corre = false;
      const alvo = () => Math.min(1, Math.max(0, scrollY / innerHeight));
      const passo = () => {
        if (calmo()) { zoom.style.transform = ''; escuro.style.opacity = '0'; txt.style.transform = ''; txt.style.opacity = ''; corre = false; return; }
        const a = alvo(); atual += (a - atual) * .14;
        if (Math.abs(a - atual) < .0005) atual = a;
        zoom.style.transform = `scale(${(1 + atual * .12).toFixed(4)})`;
        escuro.style.opacity = (atual * .85).toFixed(3);
        txt.style.transform = `translate3d(0,${(-atual * 90).toFixed(1)}px,0)`;
        txt.style.opacity = String(Math.max(0, 1 - atual * 1.6).toFixed(3));
        if (atual !== a) requestAnimationFrame(passo); else corre = false;
      };
      addEventListener('scroll', () => { if (!corre) { corre = true; requestAnimationFrame(passo); } }, { passive: true });
    }
  }

  /* ---------- títulos e cenas presas ao scroll ---------- */
  function revela() {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('ver'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
    $$('.t2').forEach(el => io.observe(el));
  }
  const progresso = (el, ini = .85, fim = .25) => {   // 0 quando o topo entra a ini*altura, 1 quando chega a fim*altura
    const r = el.getBoundingClientRect(), a = innerHeight * ini, b = innerHeight * fim;
    return Math.min(1, Math.max(0, (a - r.top) / (a - b)));
  };
  function cenas() {
    const mapa = null, rotas = mapa ? $$('.rota', mapa) : [], pontos = mapa ? $$('.ponto', mapa) : [];
    const tec = $('.tecnico'), notas = $$('.nota'), zona = $('.zona'), ret = $('.ret-foto');
    let pedido = false;
    const passo = () => {
      pedido = false; if (calmo()) return;
      if (mapa) {
        const p = progresso(mapa, .9, .35);
        rotas.forEach((r, k) => { const q = Math.min(1, Math.max(0, p * rotas.length - k * .55)); r.style.setProperty('--traco', String(1 - q)); pontos[k].style.setProperty('--pt', q > .96 ? '1' : '0'); });
      }
      if (tec) {
        const p = progresso(tec, .95, .4); tec.style.setProperty('--traco', String(1 - p));
        notas.forEach((n, k) => n.classList.toggle('on', p > .35 + k * .15)); $$('.tecnico .pn').forEach((m, k) => m.classList.toggle('on', p > .35 + k * .15));
      }
      if (zona) { const p = progresso(zona.closest('.onde'), .9, .2); zona.style.setProperty('--traco', String(1 - p)); }
      if (ret) { const p = progresso(ret, 1, .35); notas.forEach((n, k) => n.classList.toggle('on', p > .55 + k * .1 || (tel() && progresso(n, .95, .7) > .5))); ret.style.setProperty('--rz', (1.16 - p * .1).toFixed(3)); }
    };
    addEventListener('scroll', () => { if (!pedido) { pedido = true; requestAnimationFrame(passo); } }, { passive: true });
    passo();
  }

  /* ---------- stock: o carril anda com o scroll; arrastar e deslizar também funcionam ---------- */
  function stock() {
    const sec = $('.stock'), pin = $('.stock-pin'), car = $('.carril'), inn = $('.carril-in'), barra = $('.stock-prog');
    $$('.carro-abre').forEach(b => b.addEventListener('click', (e) => { if (car && car.dataset.moveu === '1') { e.preventDefault(); return; } evento('ver_carro', { carro: b.closest('.carro').dataset.id }); }));
    $('.bt-todos') && $('.bt-todos').addEventListener('click', () => evento('ver_stock_todo'));
    const mais = $('.bt-mais');
    if (mais) { const txt = mais.textContent; const troca = (abrir) => { $('.grelha').classList.toggle('aberta', abrir); mais.setAttribute('aria-expanded', abrir ? 'true' : 'false'); mais.textContent = abrir ? 'Mostrar menos' : txt; if (!abrir) $('#stock').scrollIntoView({ behavior: calmo() ? 'auto' : 'smooth' }); };
      mais.addEventListener('click', () => troca(mais.getAttribute('aria-expanded') !== 'true'));
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && mais.getAttribute('aria-expanded') === 'true' && !document.querySelector('.janela')) troca(false); }); }
    if (!sec || !car) return;
    // carril livre: desliza com o rato, o dedo, o trackpad e as setas; nunca prende o scroll da página
    let max = 0;
    const ant = $('.carril-seta.ant'), seg = $('.carril-seta.seg');
    const passo = () => ($('.carro', inn).offsetWidth + 18) * (tel() ? 1 : 2);
    const mede = () => { max = Math.max(0, car.scrollWidth - car.clientWidth); estado(); };
    const estado = () => {
      if (barra) { const q = max ? car.scrollLeft / max : 0; barra.style.setProperty('--p', q.toFixed(4)); { const nb = barra.querySelector('.sp-n b'), tot = $$('.carril .carro').length; if (nb) nb.textContent = String(Math.min(tot, Math.round(q * (tot - 1)) + 1)).padStart(2, '0'); } barra.classList.toggle('chegou', q > .985); barra.classList.add('anda'); clearTimeout(barra._t); barra._t = setTimeout(() => barra.classList.remove('anda'), 220); }
      if (ant) ant.disabled = car.scrollLeft < 8; if (seg) seg.disabled = car.scrollLeft > max - 8;
    };
    car.addEventListener('scroll', estado, { passive: true });
    addEventListener('resize', mede);
    ant && ant.addEventListener('click', () => { ultimo = Date.now(); car.scrollBy({ left: -passo(), behavior: 'smooth' }); });
    seg && seg.addEventListener('click', () => { ultimo = Date.now(); car.scrollBy({ left: passo(), behavior: 'smooth' }); });
    let x0 = null, s0 = 0;
    car.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button !== 0) return; x0 = e.clientX; s0 = car.scrollLeft; car.dataset.moveu = '0'; ultimo = Date.now(); });
    addEventListener('pointermove', e => { if (x0 === null) return; const d = x0 - e.clientX; if (Math.abs(d) > 6) { car.dataset.moveu = '1'; car.classList.add('arrasta'); } car.scrollLeft = s0 + d; });
    addEventListener('pointerup', () => { if (x0 === null) return; x0 = null; car.classList.remove('arrasta'); setTimeout(() => { car.dataset.moveu = '0'; }, 50); });
    car.addEventListener('dragstart', e => e.preventDefault());
    car.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { car.scrollBy({ left: e.key === 'ArrowRight' ? passo() : -passo(), behavior: 'smooth' }); e.preventDefault(); } });
    // anda sozinho devagar; pára com o rato por cima ou 4 s depois de um toque
    let ultimo = 0, vis = false, por_cima = false;
    car.addEventListener('touchstart', () => { ultimo = Date.now(); }, { passive: true });
    car.addEventListener('wheel', () => { ultimo = Date.now(); }, { passive: true });
    car.parentElement.addEventListener('mouseenter', () => { por_cima = true; });
    car.parentElement.addEventListener('mouseleave', () => { por_cima = false; });
    new IntersectionObserver(es => { vis = es[0].isIntersecting; }, { threshold: .5 }).observe(car);
    setInterval(() => {
      if (calmo() || !vis || por_cima || document.hidden || Date.now() - ultimo < 4000 || B.classList.contains('com-janela')) return;
      const w = $('.carro', inn).offsetWidth + 18;
      car.scrollTo({ left: car.scrollLeft + w > max + 4 ? 0 : car.scrollLeft + w, behavior: 'smooth' });
    }, 3600);
    mede();
    addEventListener('load', mede);
  }

  /* ---------- janelas sobrepostas ---------- */
  const pilha = [];
  function abreJanela(titulo, html, cls = '') {
    const zona = $('#janelas');
    if (!zona.querySelector('.j-veu')) { const v = document.createElement('div'); v.className = 'j-veu'; v.addEventListener('click', () => fechaJanela()); zona.appendChild(v); }
    pilha.forEach(j => j.classList.add('atras'));
    const j = document.createElement('section');
    j.className = 'janela ' + cls; j.setAttribute('role', 'dialog'); j.setAttribute('aria-modal', 'true'); j.setAttribute('aria-label', titulo);
    j.innerHTML = `<div class="j-topo"><h2>${titulo}</h2><button class="j-fechar" type="button" aria-label="Fechar">${ICO.x}</button></div><div class="j-corpo">${html}</div>`;
    zona.appendChild(j); pilha.push(j); zona.classList.add('tem'); B.classList.add('com-janela'); B.style.overflow = 'hidden';
    j._volta = document.activeElement;
    $('.j-fechar', j).addEventListener('click', () => fechaJanela());
    requestAnimationFrame(() => requestAnimationFrame(() => j.classList.add('aberta')));
    setTimeout(() => $('.j-fechar', j).focus({ preventScroll: true }), 60);
    return j;
  }
  function fechaJanela() {
    const j = pilha.pop(); if (!j) return;
    j.classList.remove('aberta'); setTimeout(() => j.remove(), 450);
    const ant = pilha[pilha.length - 1]; if (ant) ant.classList.remove('atras');
    if (!pilha.length) { const z = $('#janelas'); z.classList.remove('tem'); B.classList.remove('com-janela'); B.style.overflow = ''; setTimeout(() => { if (!pilha.length) z.innerHTML = ''; }, 460); if (location.search.includes('carro=')) history.replaceState(null, '', location.pathname + location.hash); }
    j._volta && j._volta.focus && j._volta.focus({ preventScroll: true });
  }
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && pilha.length) { fechaJanela(); return; }
    if (e.key === 'Tab' && pilha.length) {
      const j = pilha[pilha.length - 1], f = $$('a[href],button:not([disabled]),input,select,textarea', j).filter(x => x.offsetParent !== null);
      if (!f.length) return; const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { z.focus(); e.preventDefault(); } else if (!e.shiftKey && document.activeElement === z) { a.focus(); e.preventDefault(); }
    }
  });

  function abreCarro(id) {
    const c = carro(id); if (!c) return;
    evento('ver_carro', { carro: c.id });
    const url = new URL(`${PC.base}carros/${c.slug}/`, location.href).href;
    const txt = `Olá Pedro! Tenho interesse no ${c.nome} (${c.preco}). Ainda está disponível? ${url}`;
    const dados = [['Ano', c.registo], ['Quilómetros', c.km], ['Combustível', c.comb], ['Caixa', c.caixa], ['Potência', c.pot], ['Cor', c.cor], ['Segmento', c.seg], ['Estado', c.estado]].filter(d => d[1]);
    const j = abreJanela(`${c.marca} ${c.modelo}`, `<div class="jc"><div><div class="jc-galeria">${c.fotos.map((f, k) => `<img src="${IMG(c, f, 1600)}" alt="${c.nome}, fotografia ${k + 1}" class="${k ? '' : 'ativo'}" ${k > 1 ? 'loading="lazy"' : ''} width="1600" height="1200">`).join('')}
      <button class="jc-seta ant" type="button" aria-label="Fotografia anterior">${ICO.ant}</button><button class="jc-seta seg" type="button" aria-label="Fotografia seguinte">${ICO.seg}</button><span class="jc-n">1 / ${c.fotos.length}</span></div>
      <div class="jc-mini">${c.fotos.map((f, k) => `<button type="button" class="${k ? '' : 'ativo'}" aria-label="Ver a fotografia ${k + 1}"><img src="${IMG(c, f, 800)}" alt="" loading="lazy" width="800" height="600"></button>`).join('')}</div></div>
      <div class="jc-info"><h3>${c.marca} ${c.modelo}</h3><p class="v">${c.versao.split(' ').slice(1).join(' ')}</p><div class="jc-preco">${c.preco}</div><p class="jc-incl">Garantia, IUC e transferência incluídos</p>
      <dl class="jc-dados">${dados.map(d => `<div><dt>${d[0]}</dt><dd>${d[1]}</dd></div>`).join('')}</dl>
      <div class="jc-acoes"><a class="bt bt-wa" href="${waLink(txt)}" target="_blank" rel="noopener" data-cta="janela-wa">${ICO.wa}Perguntar ao Pedro</a>
      <div class="linha2"><button class="bt bt-linha" type="button" data-cta="janela-pedido">Pedir proposta</button><a class="bt bt-linha" href="tel:+351913520990" data-cta="janela-tel">${ICO.tel}Ligar</a></div>
      <a class="bt bt-linha" href="${url}" data-cta="janela-pagina">${ICO.link}Página deste carro</a></div></div></div>`);
    const ims = $$('.jc-galeria img', j), minis = $$('.jc-mini button', j), n = $('.jc-n', j); let k = 0;
    const vai = (m) => { k = (m + ims.length) % ims.length; ims.forEach((im, q) => im.classList.toggle('ativo', q === k)); minis.forEach((b, q) => b.classList.toggle('ativo', q === k)); n.textContent = `${k + 1} / ${ims.length}`; minis[k].scrollIntoView({ block: 'nearest', inline: 'nearest' }); };
    $('.jc-seta.ant', j).addEventListener('click', () => vai(k - 1)); $('.jc-seta.seg', j).addEventListener('click', () => vai(k + 1));
    minis.forEach((b, q) => b.addEventListener('click', () => vai(q)));
    let sx = 0; const g = $('.jc-galeria', j);
    g.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    g.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 40) vai(k + (d < 0 ? 1 : -1)); }, { passive: true });
    $$('[data-cta]', j).forEach(a => a.addEventListener('click', () => { origem = a.dataset.cta; evento('lead_contacto', { cta: a.dataset.cta, carro: c.id }); }));
    $('[data-cta="janela-pedido"]', j).addEventListener('click', () => janelaForm('comprar', c));
  }

  /* ---------- página do stock: filtrar por marca e ordenar ---------- */
  function stockPag() {
    const g = $('.stock-todo .todos-grelha'); if (!g) return;
    const cards = $$('.carro', g); let marca = '';
    const desenha = () => {
      const ord = $('#ordem').value;
      const l = cards.filter(c => !marca || c.dataset.marca === marca).sort((a, b) => ord === 'pa' ? a.dataset.pn - b.dataset.pn : ord === 'pd' ? b.dataset.pn - a.dataset.pn : (b.dataset.ano || 0) - (a.dataset.ano || 0));
      cards.forEach(c => { c.hidden = !l.includes(c); }); l.forEach(c => g.appendChild(c));
      $('.todos-n').textContent = `${l.length} ${l.length === 1 ? 'carro' : 'carros'}`;
    };
    $$('.todos-filtros button').forEach(b => b.addEventListener('click', () => { marca = b.dataset.m; $$('.todos-filtros button').forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false')); desenha(); }));
    $('#ordem').addEventListener('change', desenha);
  }

  /* ---------- página do carro: as miniaturas trocam a fotografia principal ---------- */
  function fichaGaleria() {
    const pt = $('.f-partilhar');
    if (pt) pt.addEventListener('click', async () => {
      const url = location.href.split('#')[0];
      try { if (navigator.share) { await navigator.share({ title: pt.dataset.titulo, url }); return; } await navigator.clipboard.writeText(url); pt.textContent = 'Link copiado'; setTimeout(() => { pt.textContent = 'Partilhar'; }, 2000); } catch (e) {}
      evento('partilhar_carro');
    });
    const img = $('.f-principal img'); if (!img) return;
    $$('.f-mini').forEach(b => b.addEventListener('click', () => { img.srcset = ''; img.src = b.dataset.src; $$('.f-mini').forEach(x => x.classList.toggle('ativo', x === b)); }));
  }

  function abreTodos() {
    evento('ver_stock_todo');
    const marcas = [...new Set(PC.carros.map(c => c.marca))];
    const j = abreJanela(`Stock · ${PC.carros.length} carros`, `<div class="todos-filtros"><button type="button" aria-pressed="true" data-m="">Todos</button>${marcas.map(m => `<button type="button" aria-pressed="false" data-m="${m}">${m}</button>`).join('')}
      <label class="sr" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)" for="ordem">Ordenar</label><select id="ordem"><option value="pa">Preço mais baixo</option><option value="pd">Preço mais alto</option><option value="an">Mais recentes</option></select></div>
      <p class="todos-n"></p><div class="todos-grelha"></div>`);
    let marca = '';
    const desenha = () => {
      const ord = $('#ordem', j).value;
      const l = PC.carros.filter(c => !marca || c.marca === marca).sort((a, b) => ord === 'pa' ? a.pn - b.pn : ord === 'pd' ? b.pn - a.pn : (b.ano || 0) - (a.ano || 0));
      $('.todos-n', j).textContent = `${l.length} ${l.length === 1 ? 'carro' : 'carros'}`;
      $('.todos-grelha', j).innerHTML = l.map(c => `<article class="carro" data-id="${c.id}"><button class="carro-abre" type="button" aria-label="Ver o ${c.nome}"><span class="carro-foto"><img src="${IMG(c, c.fotos[0], 800)}" alt="${c.nome}" loading="lazy" width="800" height="600"></span>
        <span class="carro-txt"><b>${c.marca} ${c.modelo}</b><span class="carro-ver">${c.versao.split(' ').slice(1).join(' ')}</span><span class="carro-dados">${c.ano} · ${c.km} · ${c.comb}</span><span class="carro-preco">${c.preco}</span></span></button></article>`).join('');
      $$('.carro-abre', j).forEach(b => b.addEventListener('click', () => { origem = 'stock-todo-cartao'; abreCarro(b.closest('.carro').dataset.id); }));
    };
    $$('.todos-filtros button', j).forEach(b => b.addEventListener('click', () => { marca = b.dataset.m; $$('.todos-filtros button', j).forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false')); desenha(); }));
    $('#ordem', j).addEventListener('change', desenha);
    desenha();
  }

  /* ---------- formulário em 3 passos: acaba no WhatsApp do Pedro, já escrito ---------- */
  function montaForm(alvo, tipo = 'comprar', c = null) {
    const id = Math.random().toString(36).slice(2, 7);
    alvo.innerHTML = `<form novalidate data-tipo="${tipo}"><div class="f-passos" aria-hidden="true"><i class="feito"></i><i></i><i></i></div>
      <fieldset class="passo ativo" data-p="1"><legend class="passo-t"><h3>Em que podemos ajudar?</h3></legend><div class="opcoes">
      <label class="opcao"><input type="radio" name="tipo-${id}" value="comprar" ${tipo === 'comprar' ? 'checked' : ''}><b>Comprar um carro</b><span>Do nosso stock ou um que procura</span></label>
      <label class="opcao"><input type="radio" name="tipo-${id}" value="retoma" ${tipo === 'retoma' ? 'checked' : ''}><b>Retomar o meu</b><span>Avaliamos o seu carro</span></label>
      <label class="opcao"><input type="radio" name="tipo-${id}" value="entrega" ${tipo === 'entrega' ? 'checked' : ''}><b>Entrega em casa</b><span>Para qualquer ponto do país</span></label></div></fieldset>
      <fieldset class="passo" data-p="2"><legend class="passo-t"><h3>Conte-nos mais</h3></legend><div class="campos">
      <div class="campo largo q-comprar"><label for="modelo-${id}">Que carro procura?</label><input id="modelo-${id}" name="modelo" placeholder="Ex.: Peugeot 2008 a gasóleo" value="${c ? c.nome.replace(/"/g, '') : ''}"></div>
      <div class="campo q-comprar"><label for="orc-${id}">Orçamento</label><select id="orc-${id}" name="orcamento"><option value="">Sem preferência</option><option>Até 15 000 €</option><option>15 000 € a 20 000 €</option><option>Mais de 20 000 €</option></select></div>
      <div class="campo q-retoma"><label for="rmod-${id}">Marca e modelo do seu carro</label><input id="rmod-${id}" name="retoma_modelo" placeholder="Ex.: Renault Clio 1.5 dCi"></div>
      <div class="campo q-retoma"><label for="rkm-${id}">Quilómetros e ano</label><input id="rkm-${id}" name="retoma_km" placeholder="Ex.: 120 000 km, 2017"></div>
      <div class="campo q-entrega"><label for="loc-${id}">Onde quer receber o carro?</label><input id="loc-${id}" name="local" placeholder="Localidade"></div>
      <div class="campo largo"><label for="msg-${id}">Mais alguma coisa? (opcional)</label><textarea id="msg-${id}" name="mensagem"></textarea></div></div></fieldset>
      <fieldset class="passo" data-p="3"><legend class="passo-t"><h3>Como falamos consigo?</h3></legend><div class="campos">
      <div class="campo"><label for="nome-${id}">Nome</label><input id="nome-${id}" name="nome" autocomplete="name" required></div>
      <div class="campo"><label for="tel-${id}">Telemóvel</label><input id="tel-${id}" name="telefone" type="tel" autocomplete="tel" inputmode="tel" required pattern="[+0-9 ]{9,16}"></div></div></fieldset>
      <p class="f-erro" role="alert"></p>
      <div class="f-nav"><button class="bt bt-linha f-voltar" type="button" hidden>Voltar</button><button class="bt bt-claro f-seguinte" type="button" data-seguinte>Continuar</button><button class="bt bt-wa f-enviar" type="submit" hidden>${ICO.wa}Enviar pelo WhatsApp</button></div></form>`;
    const f = $('form', alvo); let p = 1;
    const tipoAtual = () => ($(`input[name="tipo-${id}"]:checked`, f) || {}).value || 'comprar';
    const mostra = () => {
      $$('.passo', f).forEach(x => x.classList.toggle('ativo', +x.dataset.p === p));
      $$('.f-passos i', f).forEach((x, k) => x.classList.toggle('feito', k < p));
      $('.f-voltar', f).hidden = p === 1; $('.f-seguinte', f).hidden = p === 3; $('.f-enviar', f).hidden = p !== 3;
      const t = tipoAtual(); ['comprar', 'retoma', 'entrega'].forEach(q => $$(`.q-${q}`, f).forEach(x => { x.style.display = q === t ? '' : 'none'; }));
      $('.f-erro', f).textContent = '';
    };
    $('.f-seguinte', f).addEventListener('click', () => { p = Math.min(3, p + 1); mostra(); const el = $('.passo.ativo input:not([type=radio]), .passo.ativo select', f); el && el.focus({ preventScroll: true }); });
    $('.f-voltar', f).addEventListener('click', () => { p = Math.max(1, p - 1); mostra(); });
    $$(`input[name="tipo-${id}"]`, f).forEach(r => r.addEventListener('change', () => { if (p === 1) { p = 2; mostra(); } }));
    f.addEventListener('submit', e => {
      e.preventDefault();
      const nome = f.nome, telf = f.telefone; let erro = '';
      [nome, telf].forEach(x => x.setAttribute('aria-invalid', 'false'));
      if (!nome.value.trim()) { erro = 'Escreva o seu nome.'; nome.setAttribute('aria-invalid', 'true'); }
      else if (!/^[+0-9 ]{9,16}$/.test(telf.value.trim())) { erro = 'Escreva um telemóvel válido, com 9 algarismos.'; telf.setAttribute('aria-invalid', 'true'); }
      if (erro) { $('.f-erro', f).textContent = erro; return; }
      const t = tipoAtual(), v = (n) => (f[n] && f[n].value.trim()) || '';
      let m = `Olá Pedro! Sou ${v('nome')} (${v('telefone')}).`;
      if (t === 'comprar') m += ` Procuro: ${v('modelo') || 'um carro'}${v('orcamento') ? `, orçamento ${v('orcamento')}` : ''}.`;
      if (t === 'retoma') m += ` Queria avaliar o meu carro para retoma: ${v('retoma_modelo')}${v('retoma_km') ? `, ${v('retoma_km')}` : ''}.`;
      if (t === 'entrega') m += ` Queria receber um carro em casa, em ${v('local') || '(localidade)'}.`;
      if (v('mensagem')) m += ` ${v('mensagem')}`;
      if (c) m += ` (Carro: ${c.nome}, ${c.preco})`;
      evento('lead', { tipo: t, carro: c ? c.id : '', canal: 'whatsapp', cta: origem });
      window.open(waLink(m), '_blank', 'noopener');
      alvo.innerHTML = `<div class="f-fim" role="status"><h3>Obrigado, ${v('nome').split(' ')[0]}.</h3><p>Abrimos o WhatsApp com a sua mensagem já escrita. É só carregar em enviar.</p><a class="bt bt-wa" href="${waLink(m)}" target="_blank" rel="noopener">${ICO.wa}Abrir o WhatsApp outra vez</a></div>`;
    });
    mostra();
  }
  function janelaForm(tipo, c) {
    evento('abrir_formulario', { tipo });
    const t = { retoma: 'Avaliar o meu carro', entrega: 'Pedir entrega em casa', comprar: c ? `Pedir proposta · ${c.marca} ${c.modelo}` : 'Pedir proposta' }[tipo];
    const j = abreJanela(t, '<div data-form-j></div>', 'estreita');
    montaForm($('[data-form-j]', j), tipo, c);
  }

  /* ---------- reels: baralho 3D, só a carta da frente toca ---------- */
  function reels() {
    const cartas = $$('.carta'); if (!cartas.length) return;
    let i = 0, som = false, ativo = false;
    const n = $('.b-n b'), bsom = $('.b-som');
    const arruma = () => {
      cartas.forEach((c, k) => {
        const d = ((k - i) % cartas.length + cartas.length) % cartas.length;
        const lado = d === 0 ? 0 : (d === cartas.length - 1 ? -1 : (d === 1 ? 1 : 2));
        const s = matchMedia('(max-width:640px)').matches ? 34 : 46;
        c.style.transform = lado === 0 ? 'none' : lado === 2 ? 'scale(.78)' : `translateX(${lado * s}%) scale(.86)`;
        c.style.filter = lado === 0 ? 'none' : 'brightness(.42)'; c.style.zIndex = String(10 - (lado === 0 ? 0 : lado === 2 ? 3 : 1));
        c.style.opacity = lado === 2 ? '0' : '1';
        const v = $('video', c);
        if (lado === 0 && ativo && !calmo()) { const s2 = $('source', v); if (!v.src && s2.dataset.src) { s2.src = s2.dataset.src; v.load(); } v.muted = !som; v.play().catch(() => { v.muted = true; v.play().catch(() => {}); }); }
        else v.pause();
      });
      if (n) n.textContent = String(i + 1).padStart(2, '0');
    };
    const vai = (d) => { i = (i + d + cartas.length) % cartas.length; ativo = true; arruma(); };
    $('.b-ant').addEventListener('click', () => vai(-1)); $('.b-seg').addEventListener('click', () => vai(1));
    cartas.forEach((c, k) => c.addEventListener('click', () => { if (k !== i) { i = k; ativo = true; arruma(); } else { const v = $('video', c); ativo = true; if (v.paused) arruma(); else v.pause(); } }));
    bsom.addEventListener('click', () => { som = !som; ativo = true; bsom.setAttribute('aria-pressed', som ? 'true' : 'false'); bsom.setAttribute('aria-label', som ? 'Desligar o som' : 'Ligar o som'); arruma(); });
    let sx = 0; const z = $('.cartas');
    z.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    z.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 40) vai(d < 0 ? 1 : -1); }, { passive: true });
    // começa a tocar (mudo) quando o baralho fica à vista e a pessoa já mexeu na página
    let gesto = false; ['pointerdown', 'touchstart', 'keydown', 'wheel'].forEach(ev => addEventListener(ev, () => { gesto = true; }, { once: true, passive: true }));
    new IntersectionObserver(es => { const vis = es[0].isIntersecting; if (vis && (gesto || scrollY > 200)) { ativo = true; arruma(); } else if (!vis) { cartas.forEach(c => $('video', c).pause()); ativo = false; } }, { threshold: .45 }).observe(z);
    arruma();
  }

  /* ---------- o laço: toca só à vista ---------- */
  function laco() {
    const v = $('.laco video'); if (!v) return;
    new IntersectionObserver(es => { if (es[0].isIntersecting && !calmo()) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); }, { threshold: .3 }).observe(v);
  }

  /* ---------- contacto fixo sai quando o formulário está à vista ---------- */
  function fixo() {
    const fx = $('#fixo'), ped = $('#pedido'); if (!fx || !ped) return;
    new IntersectionObserver(es => fx.classList.toggle('esconde', es[0].isIntersecting && es[0].intersectionRatio > .15), { threshold: [0, .15, .4] }).observe(ped);
  }

  /* ---------- menu do telemóvel ---------- */
  function menu() {
    const b = $('.menu-bt'), m = $('#menu-tel'); if (!b || !m) return;
    const poe = (on) => { b.setAttribute('aria-expanded', on ? 'true' : 'false'); m.classList.toggle('aberto', on); b.setAttribute('aria-label', on ? 'Fechar o menu' : 'Abrir o menu'); };
    b.addEventListener('click', () => poe(b.getAttribute('aria-expanded') !== 'true'));
    $$('a', m).forEach(a => a.addEventListener('click', () => poe(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape') poe(false); });
    document.addEventListener('click', e => { if (!e.target.closest('.barra')) poe(false); });
  }

  /* ---------- medição de cada CTA ---------- */
  document.addEventListener('click', e => {
    const cta = e.target.closest('[data-cta]'); if (!cta || cta.closest('.janela')) return;
    origem = cta.dataset.cta; evento('lead_contacto', { cta: cta.dataset.cta });
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-form]'); if (!b) return;
    janelaForm(b.dataset.form, null);
  });

  /* ---------- entregas: o vídeo toca, a rota acende e o carrinho vai do Montijo até lá ---------- */
  function entregas() {
    const bts = $$('.ent-bt'), fig = $('.ent-clip'); if (!bts.length || !fig) return;
    const v = $('video', fig), leg = $('.ent-leg', fig), rotas = $$('.mapa-pt .rota'), pontos = $$('.mapa-pt .ponto'), mc = $('.map-carro');
    let k = 0, vis = false, raf = 0;
    const rota = (n) => rotas.find(r => r.dataset.i === String(n));
    const desenha = () => {
      const q = v.duration ? Math.min(1, v.currentTime / v.duration) : 0, r = rota(k);
      bts[k].style.setProperty('--q', q.toFixed(3));
      if (r) {
        r.style.setProperty('--traco', String(1 - Math.min(1, q * 1.35)));
        const L = r.getTotalLength(), pt = r.getPointAtLength(L * Math.min(1, q * 1.35));
        mc.setAttribute('transform', `translate(${pt.x.toFixed(1)},${pt.y.toFixed(1)})`); mc.classList.add('on');
      }
      pontos.forEach(pn => pn.style.setProperty('--pt', pn.dataset.i === String(k) && q > .72 ? '1' : '0'));
      if (!v.paused) raf = requestAnimationFrame(desenha);
    };
    const vai = (n, tocar = true) => {
      k = (n + bts.length) % bts.length; const b = bts[k];
      bts.forEach((x, m) => { x.classList.toggle('ativo', m === k); x.setAttribute('aria-pressed', m === k ? 'true' : 'false'); x.style.setProperty('--q', '0'); });
      rotas.forEach(r => r.style.setProperty('--traco', '1'));
      fig.classList.add('troca');
      setTimeout(() => {
        v.poster = b.dataset.p; v.src = b.dataset.v; $('b', leg).textContent = b.dataset.t; $('span', leg).textContent = b.dataset.d;
        fig.classList.remove('troca');
        if (tocar && !calmo()) v.play().then(() => { cancelAnimationFrame(raf); desenha(); }).catch(() => {});
        else { const r = rota(k); r && r.style.setProperty('--traco', '0'); pontos.forEach(pn => pn.style.setProperty('--pt', pn.dataset.i === String(k) ? '1' : '0')); }
      }, 320);
    };
    v.addEventListener('ended', () => { if (vis) vai(k + 1); });
    v.addEventListener('play', () => { cancelAnimationFrame(raf); desenha(); });
    bts.forEach((b, n) => b.addEventListener('click', () => vai(n)));
    let arrancou = false;
    new IntersectionObserver(es => {
      vis = es[0].isIntersecting;
      if (vis && !arrancou) { arrancou = true; vai(0); }
      else if (vis && v.paused && !calmo() && v.src) v.play().catch(() => {});
      else if (!vis) v.pause();
    }, { threshold: .35 }).observe(fig);
  }

  /* ---------- capas dos vídeos só quando se aproximam ---------- */
  function capas() {
    const vs = $$('video[data-poster]'); if (!vs.length) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.poster = e.target.dataset.poster; io.unobserve(e.target); } }), { rootMargin: '900px 0px' });
    vs.forEach(v => io.observe(v));
  }

  /* ---------- fundos em vídeo: só carregam perto do ecrã, tocam só quando se vêem ---------- */
  function fundos() {
    $$('video[data-fundo]').forEach(v => {
      let carregado = false;
      new IntersectionObserver(es => {
        const e = es[0];
        if (e.isIntersecting && !carregado) {
          carregado = true;
          const largo = innerWidth * Math.min(2, devicePixelRatio || 1) > 1500;
          v.src = v.dataset.fundo + (largo ? '-1920' : '-1280') + '.mp4';
          v.addEventListener('playing', () => v.classList.add('on'), { once: true });
        }
        if (e.isIntersecting && !calmo()) v.play().catch(() => {}); else v.pause();
        if (calmo() && carregado) { v.poster = v.dataset.poster; v.classList.add('on'); }
      }, { rootMargin: '300px 0px' }).observe(v);
    });
  }

  /* ---------- arranque ---------- */
  interruptor(); menu();
  const alvo = $('[data-form-alvo]'); if (alvo) montaForm(alvo, 'comprar');
  if (B.classList.contains('casa')) {
    abertura(() => { hero(); });
    capas(); stock(); revela(); cenas(); entregas(); reels(); fundos(); fixo();
    const q = new URLSearchParams(location.search).get('carro');
    if (q) { const c = PC.carros.find(x => x.slug === q || x.id === q); c && setTimeout(() => abreCarro(c.id), 300); }
  } else { B.classList.add("pronto"); revela(); stockPag(); fichaGaleria(); }
})();
