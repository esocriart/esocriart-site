/* =========================================================
   É SÓ CRIART — Configuração central
   Troque os valores abaixo pelos seus links reais.
   Todo o site (cabeçalho, seções, rodapé, botão flutuante)
   lê daqui automaticamente.
   ========================================================= */

window.ESOCRIART_CONFIG = {

  // WhatsApp: código do país + DDD + número, só dígitos.
  whatsapp: "5519996142135",

  // Como o número aparece na tela
  whatsappLabel: "(19) 99614-2135",

  // Cole a URL completa da sua loja. Vazio mantém o botão desativado.
  shopee: "",

  // Cole a URL completa da sua loja. Vazio mantém o botão desativado.
  mercadolivre: "",

  // Redes sociais
  instagram: "https://www.instagram.com/esocriart",
  tiktok:    "https://www.tiktok.com/@esocriart",
  facebook:  "https://www.facebook.com/esocriart",

  // Ano do rodapé é automático
};

/* ---------- Motor de links (não precisa mexer) ---------- */
(function () {
  var cfg = window.ESOCRIART_CONFIG || {};

  function waLink(texto) {
    var num = String(cfg.whatsapp || "").replace(/\D/g, "");
    var msg = encodeURIComponent(texto || "Ola! Vim pelo site.");
    return num
      ? "https://wa.me/" + num + "?text=" + msg
      : "https://wa.me/?text=" + msg;
  }

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  ready(function () {
    // Botões de WhatsApp
    document.querySelectorAll("[data-wa]").forEach(function (el) {
      el.setAttribute("href", waLink(el.getAttribute("data-wa")));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    });

    function configurarLinkLoja(el, endereco) {
      var url = "";
      try {
        var candidata = new URL(String(endereco || ""));
        if (candidata.protocol === "https:" || candidata.protocol === "http:") {
          url = candidata.href;
        }
      } catch (erro) {}

      if (!url) {
        el.setAttribute("href", "#");
        el.setAttribute("aria-disabled", "true");
        el.setAttribute("tabindex", "-1");
        el.classList.add("is-unconfigured");
        el.addEventListener("click", function (event) { event.preventDefault(); });
        return false;
      }

      el.setAttribute("href", url);
      el.removeAttribute("aria-disabled");
      el.removeAttribute("tabindex");
      el.classList.remove("is-unconfigured");
      return true;
    }

    var lojasConfiguradas = true;
    document.querySelectorAll("[data-shopee]").forEach(function (el) {
      if (!configurarLinkLoja(el, cfg.shopee)) lojasConfiguradas = false;
    });
    document.querySelectorAll("[data-ml]").forEach(function (el) {
      if (!configurarLinkLoja(el, cfg.mercadolivre)) lojasConfiguradas = false;
    });
    var avisoLojas = document.querySelector(".stores-note");
    if (avisoLojas) avisoLojas.hidden = lojasConfiguradas;

    // Redes sociais
    var redes = [
      ["[data-instagram]", cfg.instagram],
      ["[data-tiktok]", cfg.tiktok],
      ["[data-facebook]", cfg.facebook]
    ];
    redes.forEach(function (par) {
      document.querySelectorAll(par[0]).forEach(function (el) {
        if (par[1]) el.setAttribute("href", par[1]);
      });
    });

    // Texto do rodapé
    var fw = document.getElementById("footer-wa");
    if (fw && cfg.whatsappLabel) fw.textContent = "WhatsApp: " + cfg.whatsappLabel;

    // Ano automático
    var ano = document.getElementById("ano");
    if (ano) ano.textContent = new Date().getFullYear();
  });

  // Exposto para o formulário
  window.esocriartWaLink = waLink;
})();
