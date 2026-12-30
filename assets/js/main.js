// állan vieira. — interações do site
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // header + menu mobile
  var header = document.querySelector("[data-header]");
  var menuButton = document.querySelector("[data-menu-button]");
  var mobileMenu = document.querySelector("[data-mobile-menu]");
  window.addEventListener("scroll", function () {
    if (header) header.classList.toggle("scrolled", window.scrollY > 20);
  }, { passive: true });
  if (menuButton && mobileMenu) {
    menuButton.addEventListener("click", function () {
      var open = mobileMenu.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });
    mobileMenu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        mobileMenu.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Abrir menu");
      });
    });
  }

  // revelação suave das seções
  var revealEls = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visible"); observer.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });
  }

  // cena do hero: mascote monta a logo (uma vez, quando entra na tela)
  var scene = document.querySelector(".hero-panel .scene");
  if (scene && !reduced) {
    var play = function () { scene.classList.add("play-scene"); };
    if ("IntersectionObserver" in window) {
      var sceneObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { play(); sceneObserver.disconnect(); }
        });
      }, { threshold: 0.35 });
      sceneObserver.observe(scene);
    } else {
      play();
    }
  }

  // mascote em queda livre no scroll + paraquedas perto do fim
  // clareia sobre fundos escuros (contato/rodapé ameixa) e pousa na cena 404
  var mascot = document.querySelector("[data-scroll-mascot]");
  if (mascot && !reduced) {
    document.body.classList.add("falling-active");
    var darkZones = document.querySelectorAll(".contact-card, .footer");
    var pad = document.querySelector("[data-landing-pad]");
    var ticking = false;
    var update = function () {
      ticking = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      var track = window.innerHeight - 190; // distância de queda disponível
      var y = -140 + progress * (track + 140);
      var x = 0;
      // pouso guiado: nos últimos 14% ele desliza até a área de pouso da cena 404
      if (pad && progress > 0.86) {
        var blend = Math.min(1, (progress - 0.86) / 0.14);
        blend = blend * blend * (3 - 2 * blend); // smoothstep
        var padRect = pad.getBoundingClientRect();
        var baseCenterX = window.innerWidth - 14 - mascot.offsetWidth / 2;
        var targetX = (padRect.left + padRect.width / 2) - baseCenterX;
        var targetY = (padRect.bottom - mascot.offsetHeight) - 0;
        x = targetX * blend;
        y = y + (targetY - y) * blend;
      }
      var wobble = Math.sin(progress * Math.PI * 10) * (progress > 0.82 ? 3 : 9);
      mascot.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) rotate(" + wobble.toFixed(2) + "deg)";
      mascot.classList.toggle("chute-open", progress > 0.82);
      mascot.classList.toggle("landed", progress > 0.985);
      // contraste: corpo do mascote sobre área escura -> traço claro
      var bodyCenterY = y + mascot.offsetHeight * 0.72;
      var bodyCenterX = window.innerWidth - 14 - mascot.offsetWidth / 2 + x;
      var onDark = false;
      darkZones.forEach(function (zone) {
        var r = zone.getBoundingClientRect();
        if (bodyCenterY >= r.top && bodyCenterY <= r.bottom &&
            bodyCenterX >= r.left && bodyCenterX <= r.right) onDark = true;
      });
      mascot.classList.toggle("on-dark", onDark);
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  // botão "Vamos conversar com o Mr. Bug" abre o chat do widget
  document.querySelectorAll("[data-open-mr-bug]").forEach(function (el) {
    el.addEventListener("click", function () {
      var painel = document.querySelector(".mascote-painel");
      var botao = document.querySelector(".mascote-botao");
      if (botao && !(painel && painel.classList.contains("aberto"))) botao.click();
    });
  });

  // ano automático no rodapé
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
