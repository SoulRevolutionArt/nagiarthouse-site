/* =====================================================================
   SITE_CONFIG — é só preencher aqui. Vazio ("") = escondido ou "Em breve".
   ===================================================================== */
const SITE_CONFIG = {
  // Cole o endereço da página quando a Steam aprovar. O selo "Em breve" vira botão sozinho.
  steamUrl: "",

  // Cole o endereço da página do itch.io. Vazio = o botão não aparece.
  itchUrl: "",

  // Trailer: caminho de um arquivo .mp4 dentro de assets/ (ex.: "assets/trailer.mp4").
  trailer: "",

  // Prints oficiais. A seção de imagens só aparece quando houver trailer ou pelo menos um print.
  // Exemplo:
  // { src: "assets/prints/01.webp", pt: "A vila no modo canto", en: "The village in corner mode" },
  screenshots: [],
};

/* ------------------------------ idioma ------------------------------ */
(function () {
  const raiz = document.documentElement;
  const meta = document.querySelector('meta[name="description"]');

  function aplicar(lang, guardar) {
    const pt = lang === "pt";
    raiz.dataset.lang = pt ? "pt" : "en";
    raiz.lang = pt ? "pt-BR" : "en";
    const d = document.body.dataset;
    document.title = pt ? d.tituloPt : d.tituloEn;
    if (meta) meta.content = pt ? d.descPt : d.descEn;
    document.querySelectorAll("[data-idioma]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.idioma === raiz.dataset.lang)));
    document.querySelectorAll("[data-aria-pt]").forEach((e) =>
      e.setAttribute("aria-label", pt ? e.dataset.ariaPt : e.dataset.ariaEn));
    document.querySelectorAll("img[data-alt-pt]").forEach((i) => {
      i.alt = pt ? i.dataset.altPt : i.dataset.altEn;
    });
    if (guardar) { try { localStorage.setItem("idioma", raiz.dataset.lang); } catch (e) {} }
  }

  document.querySelectorAll("[data-idioma]").forEach((b) =>
    b.addEventListener("click", () => aplicar(b.dataset.idioma, true)));

  /* ------------------------------ lojas ------------------------------ */
  const seguro = (u) => typeof u === "string" && /^https:\/\//.test(u);
  document.querySelectorAll("[data-loja]").forEach((selo) => {
    const url = SITE_CONFIG[selo.dataset.loja + "Url"];
    if (!seguro(url)) return;
    selo.querySelector("[data-em-breve]")?.setAttribute("hidden", "");
    const link = selo.querySelector("a");
    link.href = url;
    link.hidden = false;
    selo.hidden = false;
  });

  /* ------------------------ trailer e prints ------------------------- */
  const midia = document.getElementById("imagens");
  if (midia && (SITE_CONFIG.trailer || SITE_CONFIG.screenshots.length)) {
    const alvo = midia.querySelector(".galeria");
    if (SITE_CONFIG.trailer) {
      const v = document.createElement("video");
      v.src = SITE_CONFIG.trailer;
      v.controls = true;
      v.preload = "metadata";
      v.playsInline = true;
      alvo.append(v);
    }
    SITE_CONFIG.screenshots.forEach((s) => {
      const a = document.createElement("a");
      const i = document.createElement("img");
      a.href = i.src = s.src;
      i.loading = "lazy";
      i.dataset.altPt = s.pt || "";
      i.dataset.altEn = s.en || "";
      a.append(i);
      alvo.append(a);
    });
    midia.hidden = false;
  }

  aplicar(raiz.dataset.lang, false);

  /* ------------ a vila encaixa no rodapé da janela (F2) -------------- */
  const vila = document.getElementById("vila");
  if (vila) {
    const alternar = () => {
      const on = raiz.classList.toggle("modo-canto");
      document.querySelectorAll("[data-f2]").forEach((b) => b.setAttribute("aria-pressed", String(on)));
    };
    document.querySelectorAll("[data-f2]").forEach((b) => b.addEventListener("click", alternar));
    addEventListener("keydown", (e) => {
      if (e.key === "F2" && !e.repeat) { e.preventDefault(); alternar(); }
    });
  }
})();
