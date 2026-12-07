/* =========================================================
   PORTFÓLIO — edite esta lista para adicionar projetos.
   - titulo:     nome do projeto
   - local:      cidade / estado (opcional)
   - categorias: usadas nos filtros (ex.: ["Hidrossanitário", "PPCI"])
   - descricao:  texto exibido ao abrir o projeto
   - imagens:    fotos/pranchas; a primeira é a capa do card
   ========================================================= */
const IMG = "assets/portfolio/";
const PROJETOS = [
  {
    titulo: "Ginásio Padrão SESI",
    categorias: ["Hidrossanitário", "BIM"],
    descricao: "Água fria, água quente com boiler de alta pressão, reaproveitamento pluvial, drenos dos ares-condicionados e esgoto do ginásio de uma escola. Desenvolvido em BIM, em conjunto com as disciplinas de HVAC, elétrica de baixa e média tensão e estruturas.",
    imagens: [IMG + "ginasio-sesi.jpg"],
  },
  {
    titulo: "IPL MEDTEC",
    local: "Lauro de Freitas, BA",
    categorias: ["Hidrossanitário", "PPCI"],
    descricao: "Projeto de água fria, esgoto e drenos dos ares-condicionados, e projeto de prevenção e combate a incêndio aprovado no Corpo de Bombeiros, para empreendimento em fase de implantação.",
    imagens: [IMG + "ipl-medtec-1.jpg", IMG + "ipl-medtec-2.jpg"],
  },
  {
    titulo: "Residência Unifamiliar",
    local: "Ribeirão Preto, SP",
    categorias: ["Hidrossanitário"],
    descricao: "Projeto de água fria, esgoto, águas pluviais e piscina com aquecimento solar.",
    imagens: [IMG + "residencia-ribeirao.jpg"],
  },
  {
    titulo: "Escola Padrão SESI",
    categorias: ["Hidrossanitário", "BIM"],
    descricao: "Água fria, reaproveitamento pluvial, drenos dos ares-condicionados e esgoto de uma escola. Desenvolvido em BIM, em conjunto com as disciplinas de HVAC, elétrica de baixa e média tensão e estruturas.",
    imagens: [IMG + "escola-sesi.jpg"],
  },
  {
    titulo: "Clínica Sorriso Odontomax",
    local: "Vitória da Conquista, BA",
    categorias: ["PPCI"],
    descricao: "Projeto de prevenção e combate a incêndio aprovado no Corpo de Bombeiros.",
    imagens: [IMG + "odontomax.jpg"],
  },
  {
    titulo: "Residência Unifamiliar",
    local: "Ilha dos Frades, BA",
    categorias: ["Hidrossanitário"],
    descricao: "Projeto de água fria e esgoto de uma residência unifamiliar.",
    imagens: [IMG + "residencia-ilha-frades-1.jpg", IMG + "residencia-ilha-frades-2.jpg"],
  },
  {
    titulo: "Praça Pública",
    local: "Interior da Bahia",
    categorias: ["Hidrossanitário"],
    descricao: "Projeto de água fria e esgoto dos quiosques e banheiros coletivos de uma praça.",
    imagens: [IMG + "praca-1.jpg", IMG + "praca-2.jpg"],
  },
];

const WHATSAPP = "5571987936355";

/* Miniatura leve para o card (assets/portfolio/thumbs/) */
const thumb = (src) => src.replace("portfolio/", "portfolio/thumbs/");

/* Render do portfólio */
const grid = document.getElementById("portfolio-grid");
const filtros = document.querySelector(".filters");

grid.innerHTML = PROJETOS.map((p, i) => `
  <button class="project reveal" data-cats="${p.categorias.join("|")}" data-i="${i}" aria-label="Ver projeto ${p.titulo}">
    <div class="project-media">
      <img src="${thumb(p.imagens[0])}" alt="" width="900" height="675" loading="lazy" decoding="async">
      ${p.imagens.length > 1 ? `<span class="project-count">${p.imagens.length} pranchas</span>` : ""}
    </div>
    <div class="project-info">
      <small>${p.categorias.join(" · ")}</small>
      <span class="project-title">${p.titulo}</span>
      ${p.local ? `<p>${p.local}</p>` : ""}
    </div>
  </button>`).join("");

const categorias = ["Todos", ...new Set(PROJETOS.flatMap((p) => p.categorias))];
filtros.innerHTML = categorias.map((c, i) =>
  `<button type="button" class="${i === 0 ? "active" : ""}" aria-pressed="${i === 0}" data-cat="${c}">${c}</button>`).join("");

filtros.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  filtros.querySelectorAll("button").forEach((b) => {
    b.classList.toggle("active", b === btn);
    b.setAttribute("aria-pressed", b === btn);
  });
  grid.querySelectorAll(".project").forEach((el) =>
    el.classList.toggle("hide", btn.dataset.cat !== "Todos" && !el.dataset.cats.split("|").includes(btn.dataset.cat)));
});

/* Lightbox com navegação entre pranchas */
const lightbox = document.getElementById("lightbox");
const lbMedia = lightbox.querySelector(".lightbox-media");
const lbCaption = lightbox.querySelector("figcaption");
const lbPrev = lightbox.querySelector(".lightbox-prev");
const lbNext = lightbox.querySelector(".lightbox-next");
let atual = null, idx = 0, origem = null;

const mostrar = () => {
  const p = PROJETOS[atual], n = p.imagens.length;
  lbMedia.innerHTML = `<img src="${p.imagens[idx]}" alt="${p.titulo} — prancha ${idx + 1}">`;
  lbCaption.innerHTML = `${p.titulo}${p.local ? ` <span>— ${p.local}</span>` : ""}
    <small>${p.descricao}</small>${n > 1 ? `<em>${idx + 1} / ${n}</em>` : ""}`;
  lbPrev.hidden = lbNext.hidden = n < 2;
};
grid.addEventListener("click", (e) => {
  const card = e.target.closest(".project");
  if (!card) return;
  atual = +card.dataset.i; idx = 0; origem = card;
  mostrar();
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  lightbox.querySelector(".lightbox-close").focus();
});
const passo = (d) => { const n = PROJETOS[atual].imagens.length; idx = (idx + d + n) % n; mostrar(); };
lbPrev.addEventListener("click", () => passo(-1));
lbNext.addEventListener("click", () => passo(1));
const fechar = () => {
  lightbox.hidden = true;
  document.body.style.overflow = "";
  if (origem) origem.focus();
};
lightbox.addEventListener("click", (e) => { if (e.target === lightbox || e.target.closest(".lightbox-close")) fechar(); });
document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;
  if (e.key === "Escape") fechar();
  if (e.key === "Tab") { // mantém o foco dentro da janela
    const focaveis = [...lightbox.querySelectorAll("button:not([hidden])")];
    const i = focaveis.indexOf(document.activeElement);
    e.preventDefault();
    focaveis[(i + (e.shiftKey ? -1 : 1) + focaveis.length) % focaveis.length].focus();
  }
  if (e.key === "ArrowLeft" && !lbPrev.hidden) passo(-1);
  if (e.key === "ArrowRight" && !lbNext.hidden) passo(1);
});

/* Navegação */
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const toggle = document.querySelector(".nav-toggle");
const menu = (abrir) => {
  nav.classList.toggle("open", abrir);
  toggle.setAttribute("aria-expanded", abrir);
  toggle.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
  document.body.style.overflow = abrir ? "hidden" : "";
};
toggle.addEventListener("click", () => menu(!nav.classList.contains("open")));
document.querySelectorAll(".nav-links a").forEach((a) => a.addEventListener("click", () => menu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { menu(false); toggle.focus(); } });
window.matchMedia("(min-width: 721px)").addEventListener("change", (m) => { if (m.matches) menu(false); });

/* Formulário → WhatsApp */
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  const texto = `Olá! Meu nome é ${d.get("nome").trim()}.\nTenho interesse em: ${d.get("servico")}.\n\n${d.get("mensagem").trim()}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
});

/* Animação ao rolar */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();
