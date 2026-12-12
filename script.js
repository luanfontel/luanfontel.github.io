// ===== Projetos (Behance) =====
// Para adicionar um projeto: copie uma linha e troque título, categoria, link e imagem.
const CDN = "https://mir-s3-cdn-cf.behance.net/projects/808/";
const projetos = [
  { t: "Grêmio FBPA — Projeto Consciência Negra", c: "Campanha", u: "236773163/Gremio-FBPA-Projeto-Conciencia-Negra", i: "e50268236773163.Y3JvcCw0NTQ5LDM1NTgsMjQ3LDQ5NQ.png" },
  { t: "11 Anos Blackdog", c: "Campanha", u: "230067141/11-Anos-BLACKDOG", i: "ffd9fd230067141.Y3JvcCw2NDIsNTAyLDg5NSw0NzUx.png" },
  { t: "Mahta.bio", c: "Digital & impressos", u: "195004159/MAHTABIO-MATERIAIS-DIGITAIS-E-IMPRESSOS", i: "a47bec195004159.Y3JvcCwxMDA2LDc4NywxOTYsMA.png" },
  { t: "Valley International School", c: "Brand redesign", u: "167274867/VALLEY-INTERNATIONAL-SCHOOL-Brand-redesign-Design", i: "01bb79167274867.Y3JvcCw4MTAsNjMzLDAsMA.jpg" },
  { t: "Garibaldi — Etiquetas Fazendas", c: "Rótulos", u: "161530471/Garibaldi-Etiquetas-Fazendas", i: "6eb5c0161530471.Y3JvcCwxMzgwLDEwODAsMCww.jpg" },
  { t: "Dasa Antiga Taquaras — Verão 2023", c: "Campanha", u: "161225873/Dasa-Antiga-Taquaras-Verao-2023", i: "ee605d161225873.Y3JvcCwxMDA3LDc4OCw1OSww.jpg" },
  { t: "Junta Médica CAC Floripa", c: "Rebranding", u: "154785031/Junta-Mdica-CAC-FLORIPA-Rebranding", i: "771b1e154785031.Y3JvcCw4NDMsNjU5LDk5OCw1MDg0.png" },
  { t: "Midea · Tramontina", c: "E-mail marketing", u: "133866939/EMKT-Midea-Tramontina", i: "2ccc96133866939.Y3JvcCw5NzksNzY1LDAsMg.png" },
  { t: "Netmak Campanhas", c: "Campanhas", u: "154107951/Netmak-Campanhas", i: "cc8b60154107951.Y3JvcCwxMDMwLDgwNiw0NjEsNTM1MQ.png" },
  { t: "Netmak Campanhas Menores", c: "Campanhas", u: "154108583/Netmak-Campanhas-Menores", i: "7675b3154108583.Y3JvcCw0OTgsMzg5LDEzMiw5MzE.png" },
  { t: "Arpina Digital", c: "Social media · 2020", u: "97541179/Social-Media-2020-Arpina-Digital", i: "ac4cf597541179.Y3JvcCw4OTQsNzAwLDc1LDA.gif" },
  { t: "Agricenter", c: "Social media · 2018/19", u: "78007117/Social-Media-20182019-Agricenter", i: "3c270078007117.Y3JvcCwxMjE5LDk1Myw5MywxNTk.png" },
];

const grid = document.getElementById("projects-grid");
grid.innerHTML = projetos.map((p, n) => `
  <a class="project reveal${n === 0 ? " project--big" : ""}" href="https://www.behance.net/gallery/${p.u}" target="_blank" rel="noopener">
    <img src="${CDN}${p.i}" alt="Capa do projeto ${p.t}" loading="lazy">
    <div class="project__info">
      <div><span class="project__tag">${p.c}</span><h3>${p.t}</h3></div>
      <span class="project__arrow" aria-hidden="true">↗</span>
    </div>
  </a>`).join("");

// ===== Animação de entrada =====
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// ===== Nav =====
const nav = document.querySelector(".nav");
const toggle = document.querySelector(".nav__toggle");
addEventListener("scroll", () => nav.classList.toggle("is-scrolled", scrollY > 10), { passive: true });
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open);
});
document.querySelectorAll(".nav__links a").forEach((a) => a.addEventListener("click", () => {
  nav.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("ano").textContent = new Date().getFullYear();

// ===== Vídeos do YouTube: carrega o player só ao clicar =====
document.querySelectorAll(".video__play").forEach((btn) => btn.addEventListener("click", () => {
  const f = document.createElement("iframe");
  f.src = `https://www.youtube-nocookie.com/embed/${btn.dataset.yt}?autoplay=1&rel=0`;
  f.title = btn.getAttribute("aria-label");
  f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  f.allowFullscreen = true;
  btn.replaceWith(f);
}));

/* ---------- Quiz de prospecção ---------- */
(function () {
  const form = document.getElementById('quiz');
  if (!form) return;

  const NEEDS = {
    impresso: {
      label: 'Material impresso',
      q: 'Que tipo de material impresso?',
      opts: ['Folder / panfleto', 'Cardápio', 'Embalagem / rótulo', 'PDV e sinalização de loja', 'Papelaria / cartão de visita', 'Outro']
    },
    online: {
      label: 'Material online',
      q: 'O que você precisa no online?',
      opts: ['Gestão de redes sociais', 'Anúncios pagos (Meta / Google)', 'Campanha de lançamento', 'Vídeos e reels', 'E-mail marketing', 'Outro']
    },
    estrategia: {
      label: 'Estratégia',
      q: 'Onde a estratégia está pegando?',
      opts: ['Posicionamento e identidade da marca', 'Plano de marketing e campanhas', 'Vendas não acompanham o investimento', 'Lançamento de produto ou loja', 'Não sei por onde começar']
    },
    mediakit: {
      label: 'Media kit',
      q: 'Para que você vai usar o media kit?',
      opts: ['Fechar patrocínios', 'Apresentar a empresa a parceiros', 'Vender espaço publicitário', 'Perfil de influenciador / creator', 'Outro']
    },
    site: {
      label: 'Site',
      q: 'Que tipo de site você precisa?',
      opts: ['Site institucional', 'Loja virtual (e-commerce)', 'Landing page de campanha', 'Refazer o site atual', 'Outro']
    }
  };

  const steps = [...form.querySelectorAll('.quiz__step')];
  const stepNum = document.getElementById('quiz-step');
  const bar = document.getElementById('quiz-bar');
  const back = document.getElementById('quiz-back');
  const q2 = document.getElementById('quiz-q2');
  const opts2 = document.getElementById('quiz-opts2');
  const sum = document.getElementById('quiz-sum');
  const state = { need: null, detail: null, step: 1 };

  function go(n, init) {
    state.step = n;
    if (!init) form.classList.add('is-started');
    if (!init && form.getBoundingClientRect().top < 0) {
      window.scrollTo({ top: form.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    }
    steps.forEach(s => s.classList.toggle('is-on', +s.dataset.step === n));
    stepNum.textContent = n;
    bar.style.width = (n / steps.length * 100) + '%';
    back.hidden = n === 1;
    const first = steps[n - 1].querySelector('button, input');
    if (first && n > 1) first.focus({ preventScroll: true });
  }

  function mark(container, btn) {
    container.querySelectorAll('.quiz__opt').forEach(b => b.classList.toggle('is-picked', b === btn));
  }

  form.querySelectorAll('[data-need]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.need = btn.dataset.need;
      mark(steps[0], btn);
      const n = NEEDS[state.need];
      q2.textContent = n.q;
      opts2.innerHTML = '';
      n.opts.forEach(o => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'quiz__opt quiz__opt--text';
        b.textContent = o;
        b.addEventListener('click', () => {
          state.detail = o;
          mark(opts2, b);
          sum.innerHTML = '';
          [n.label, o].forEach(t => { const c = document.createElement('span'); c.textContent = t; sum.appendChild(c); });
          renderAbout(n, o);
          setTimeout(() => go(3), 180);
        });
        opts2.appendChild(b);
      });
      setTimeout(() => go(2), 180);
    });
  });

  back.addEventListener('click', () => go(Math.max(1, state.step - 1)));
  document.getElementById('quiz-next').addEventListener('click', () => go(4));

  /* Passo 3: quem é o Luan, com cases na ordem que mais conversa com a necessidade */
  const BH = 'https://mir-s3-cdn-cf.behance.net/projects/808/';
  const CASES = {
    camisa: { img: BH + 'e50268236773163.Y3JvcCw0NTQ5LDM1NTgsMjQ3LDQ5NQ.png', tag: 'Esporte · Grêmio', t: 'Criei uma camisa do Grêmio para o Projeto Consciência Negra', href: 'https://www.behance.net/gallery/236773163/Gremio-FBPA-Projeto-Conciencia-Negra' },
    gremio: { img: 'https://gremio.net/assets_site/img/conexaoconsular/header-img.png', tag: 'Esporte · Grêmio', t: 'Trabalhei no Grêmio: Portal do Grêmio e Conexão Consular', href: 'segmentos/esporte/' },
    netmak: { img: BH + 'cc8b60154107951.Y3JvcCwxMDMwLDgwNiw0NjEsNTM1MQ.png', tag: 'Indústria · Netmak', t: 'Marketing de uma das maiores empresas de empilhadeiras do país', href: 'segmentos/industria/' },
    sicredi: { img: 'https://www.sicredi.com.br/media/coop/filer_public/2025/07/01/dsc_7029.jpg', tag: 'Cooperativismo · Sicredi Confiança', t: 'Finalista do Top de Marketing ADVB/RS 2025 com o case do novo nome', href: 'https://www.sicredi.com.br/coop/confianca/noticias/noticias/sicredi-confianca-e-finalista-do-top-de-marketing-advbrs-2025-com-case-sobre-o-novo-nome/' },
    via: { img: 'https://i.ytimg.com/vi/ArCfg8DJbcU/hqdefault.jpg', tag: 'Varejo · Via Atacadista', t: 'Lançamento de atacarejo em Chapecó (SC)', href: 'segmentos/varejo/' }
  };
  const ORDER = {
    impresso: ['camisa', 'netmak', 'via', 'sicredi', 'gremio'],
    online: ['via', 'gremio', 'sicredi', 'camisa', 'netmak'],
    estrategia: ['sicredi', 'netmak', 'via', 'gremio', 'camisa'],
    mediakit: ['gremio', 'netmak', 'sicredi', 'camisa', 'via'],
    site: ['gremio', 'sicredi', 'netmak', 'camisa', 'via']
  };
  const intro = document.getElementById('quiz-intro');
  const casesBox = document.getElementById('quiz-cases');

  function renderAbout(n, detail) {
    intro.innerHTML = '';
    intro.append('Você precisa de ');
    const b = document.createElement('b'); b.textContent = n.label.toLowerCase() + ' · ' + detail.toLowerCase(); intro.append(b);
    intro.append('. Antes de seguir, veja quem vai cuidar disso:');
    casesBox.innerHTML = '';
    ORDER[state.need].forEach(k => {
      const c = CASES[k];
      const a = document.createElement('a');
      a.className = 'quiz__case'; a.href = c.href; a.target = '_blank'; a.rel = 'noopener';
      a.innerHTML = '<span class="quiz__caseimg"><img alt="" loading="lazy"></span><span class="quiz__casetag"></span><strong></strong>';
      a.querySelector('img').src = c.img;
      a.querySelector('.quiz__casetag').textContent = c.tag;
      a.querySelector('strong').textContent = c.t;
      casesBox.appendChild(a);
    });
    casesBox.scrollLeft = 0;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const nome = form.nome.value.trim();
    const empresa = form.empresa.value.trim();
    if (!nome) { form.nome.focus(); form.nome.classList.add('is-err'); return; }
    form.nome.classList.remove('is-err');
    const msg = [
      'Olá, Luan! Fiz o diagnóstico no seu site.',
      '',
      '• O que falta no meu marketing: ' + NEEDS[state.need].label,
      '• Mais especificamente: ' + state.detail,
      '• Nome: ' + nome,
      empresa ? '• Empresa: ' + empresa : null,
      '',
      'Quero conversar sobre isso!'
    ].filter(l => l !== null).join('\n');
    window.open('https://wa.me/5591985548357?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });

  go(1, true);
})();
