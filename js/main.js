/* =========================================================
   É SÓ CRIART — Interações
   ========================================================= */

(function () {
  "use strict";

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  ready(function () {

    /* ---------- Menu mobile ---------- */
    var toggle = document.querySelector(".nav-toggle");
    var menu = document.getElementById("menu-mobile");

    if (toggle && menu) {
      var defineMenu = function (aberto) {
        toggle.setAttribute("aria-expanded", String(aberto));
        toggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
        menu.classList.toggle("is-collapsed", !aberto);
        menu.setAttribute("aria-hidden", String(!aberto));
        document.body.classList.toggle("menu-aberto", aberto);
      };

      toggle.addEventListener("click", function () {
        defineMenu(toggle.getAttribute("aria-expanded") !== "true");
      });

      // fecha ao escolher um item
      menu.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () { defineMenu(false); });
      });

      // CORRECAO 11: fecha com a tecla Esc e ao clicar fora do menu
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
          defineMenu(false);
          toggle.focus();
        }
      });

      document.addEventListener("click", function (e) {
        if (toggle.getAttribute("aria-expanded") !== "true") return;
        if (menu.contains(e.target) || toggle.contains(e.target)) return;
        defineMenu(false);
      });

      // se a tela crescer, o menu mobile nao pode continuar travando a rolagem
      window.addEventListener("resize", function () {
        if (window.innerWidth > 1020) defineMenu(false);
      });
    }

    /* ---------- Header fixo ---------- */
    var header = document.querySelector(".site-header");

    // CORRECAO 1 (parte 2): publica a altura real do cabecalho para o CSS.
    // Sem isso, cada secao interrompida pela rolagem ficava colada no topo,
    // com o titulo escondido atras do cabecalho fixo.
    var medirHeader = function () {
      if (!header) return;
      var h = Math.round(header.getBoundingClientRect().height);
      if (h > 0) document.documentElement.style.setProperty("--header-h", h + "px");
    };

    medirHeader();
    window.addEventListener("resize", medirHeader, { passive: true });
    window.addEventListener("orientationchange", medirHeader, { passive: true });

    // estado recolhido do cabecalho (a sombra mora no CSS, nao no JS)
    var ultimoY = -1;
    window.addEventListener("scroll", function () {
      if (!header) return;
      var y = window.scrollY;
      if ((y > 12) !== (ultimoY > 12)) header.classList.toggle("is-scrolled", y > 12);
      ultimoY = y;
    }, { passive: true });

    /* ---------- Animação de entrada ---------- */
    var animated = document.querySelectorAll(
      ".card, .tip, .store, .steps li, .quotes blockquote"
    );

    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      animated.forEach(function (el) {
        el.style.opacity = "0";
        el.style.transform = "translateY(22px)";
        el.style.transition = "opacity .6s ease, transform .6s ease";
      });

      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry, i) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          setTimeout(function () {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
          }, i * 70);
          io.unobserve(el);
        });
      }, { threshold: 0.05, rootMargin: "-90px 0px -40px 0px" });

      animated.forEach(function (el) { io.observe(el); });

      // CORRECAO 12: rede de seguranca. Se algo falhar no observador, nenhum
      // item pode ficar preso invisivel.
      setTimeout(function () {
        animated.forEach(function (el) {
          if (el.style.opacity === "0") {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
          }
        });
      }, 4000);
    }

    /* ---------- Formulário → WhatsApp ---------- */
    var form = document.getElementById("quote-form");
    var note = document.getElementById("form-note");

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();

        var nome = (form.nome.value || "").trim();
        var produto = form.produto.value;
        var qtd = (form.quantidade.value || "1").trim();
        var quantidade = Number(qtd);
        var detalhes = (form.detalhes.value || "").trim();

        if (!nome) {
          if (note) note.textContent = "Informe seu nome para continuar.";
          form.nome.focus();
          return;
        }

        if (!Number.isInteger(quantidade) || quantidade < 1) {
          if (note) note.textContent = "Informe uma quantidade inteira maior que zero.";
          form.quantidade.focus();
          return;
        }

        var texto =
          "Olá! Meu nome é " + nome + ".\n" +
          "Produto: " + produto + "\n" +
          "Quantidade: " + quantidade + "\n" +
          (detalhes ? "Detalhes: " + detalhes + "\n" : "") +
          "\nVim pelo site esocriart.com.br";

        if (note) note.textContent = "Abrindo o WhatsApp com a sua mensagem...";

        var link = window.esocriartWaLink
          ? window.esocriartWaLink(texto)
          : "https://wa.me/?text=" + encodeURIComponent(texto);

        window.open(link, "_blank", "noopener");
      });
    }

    /* ---------- Rolagem de ancoras ---------- */
    // CORRECAO 13: o deslocamento fixo de 92px nao servia para a versao
    // compacta do cabecalho no celular. Agora a altura vem de --header-h,
    // que o proprio site mede, e o CSS ainda mantem scroll-margin-top.
    function alturaHeader() {
      return parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue("--header-h")
      ) || 82;
    }

    function rolarPara(alvo) {
      var semAnimacao = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var topo = alvo.getBoundingClientRect().top + window.scrollY - alturaHeader() - 14;

      window.scrollTo({
        top: Math.max(0, topo),
        behavior: semAnimacao ? "auto" : "smooth"
      });
    }

    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var id = a.getAttribute("href");
        if (!id || id === "#") return;

        var alvo;
        try {
          alvo = document.querySelector(id);
        } catch (erro) {
          return; // href com seletor invalido: deixa o navegador resolver
        }
        if (!alvo) return;

        e.preventDefault();
        rolarPara(alvo);

        if (id !== "#topo" && history.replaceState) {
          history.replaceState(null, "", id);
        }
      });
    });

    // CORRECAO 14: quem chega pelo link direto (esocriart.com.br/#dicas)
    // tambem precisa parar abaixo do cabecalho.
    window.addEventListener("load", function () {
      if (!window.location.hash || window.location.hash.length < 2) return;

      var alvo;
      try {
        alvo = document.querySelector(window.location.hash);
      } catch (erro) {
        return;
      }
      if (!alvo) return;

      setTimeout(function () { rolarPara(alvo); }, 120);
    });

  });
})();
