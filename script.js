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
