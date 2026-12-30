/*
 * Widget do Mr. Bug — o auxiliar do Állan (site állan vieira.).
 * "Um bug. Estranhamente, a solução." (antes: Sticker — nota histórica)
 * Uso na página de teste (e, no futuro, no site):
 *   <link rel="stylesheet" href="widget.css">
 *   <script>window.MASCOTE_CONFIG = { apiBase: "" };</script>
 *   <script src="widget.js" defer></script>
 * apiBase vazio = mesma origem. No site real, aponte para o endereço
 * do servidor (ex.: "https://mascote.allanvieira.com").
 */
(function () {
  var config = window.MASCOTE_CONFIG || {};
  var apiBase = config.apiBase || "";

  // Identidade do visitante: fica no navegador dele. É assim que o
  // Mr. Bug reconhece quem voltou (complementado pelo contato, se dado).
  var clientId = null;
  try { clientId = localStorage.getItem("mascote_client_id"); } catch (e) {}
  if (!clientId) {
    clientId = (crypto.randomUUID ? crypto.randomUUID()
      : "c-" + Date.now() + "-" + Math.random().toString(36).slice(2));
    // Se o navegador bloquear o armazenamento, o chat funciona igual,
    // só não lembra do visitante na próxima visita.
    try { localStorage.setItem("mascote_client_id", clientId); } catch (e) {}
  }

  // Mr. Bug de frente: mesmo desenho da página principal (cabeça
  // vazada, traço redondo, sem rosto nem mãos), bracinho levantado
  // acenando. Traço off-white sobre o botão violeta — a mesma inversão
  // que o site usa no card escuro. Nas animações do site ele segue de
  // perfil; no chat, de frente, olhando para o visitante.
  function mrBugSVG(acenando) {
    return '<svg viewBox="0 0 100 100" fill="none" stroke="#F5F3FF" ' +
      'stroke-width="6" stroke-linecap="round" stroke-linejoin="round" ' +
      'aria-hidden="true">' +
      '<circle cx="50" cy="22" r="12"/>' +                    // cabeça vazada
      '<path d="M50 34 L50 60"/>' +                           // tronco
      '<path class="' + (acenando ? "mr-bug-braco-acenando" : "") +
        '" d="M50 42 L72 24"/>' +                             // braço levantado
      '<path d="M50 42 L30 54"/>' +                           // outro braço
      '<path d="M50 60 L38 84"/>' +                           // perna
      '<path d="M50 60 L62 84"/>' +                           // perna
      "</svg>";
  }
  var mascoteSVG = mrBugSVG(true);        // fechado: acenando
  var mascoteParadoSVG = mrBugSVG(false); // aberto: pose parada

  var chamada = document.createElement("div");
  chamada.className = "mascote-balao-chamada";
  chamada.textContent = "Qual problema seu eu posso resolver hoje? 👋";

  var botao = document.createElement("button");
  botao.className = "mascote-botao";
  botao.setAttribute("aria-label", "Conversar com o Mr. Bug, o auxiliar do Állan");
  botao.innerHTML = mascoteSVG;

  var painel = document.createElement("section");
  painel.className = "mascote-painel";
  painel.setAttribute("aria-label", "Chat com o Mr. Bug, o auxiliar do Állan");
  painel.innerHTML =
    '<header class="mascote-cabecalho">' + mascoteParadoSVG +
    "<div><strong>Mr. Bug - o auxiliar do Állan</strong>" +
    "<small>tecnologia que entende o negócio</small></div>" +
    '<button class="mascote-fechar" aria-label="Fechar">×</button></header>' +
    '<div class="mascote-mensagens" role="log" aria-live="polite"></div>' +
    '<form class="mascote-rodape">' +
    '<input class="mascote-entrada" type="text" autocomplete="off" ' +
    'placeholder="escreva sua mensagem…" aria-label="Sua mensagem">' +
    '<button class="mascote-enviar" type="submit">enviar</button></form>' +
    '<p class="mascote-privacidade">suas mensagens ficam guardadas para o ' +
    'Állan continuar a conversa com você</p>';

  document.body.append(chamada, botao, painel);
  var mensagens = painel.querySelector(".mascote-mensagens");
  var entrada = painel.querySelector(".mascote-entrada");
  var enviar = painel.querySelector(".mascote-enviar");
  var iniciado = false;

  function bolha(texto, minha) {
    var div = document.createElement("div");
    div.className = "mascote-msg " + (minha ? "minha" : "dele");
    div.textContent = texto;
    mensagens.appendChild(div);
    mensagens.scrollTop = mensagens.scrollHeight;
    return div;
  }

  var botaoWhatsAppMostrado = false;
  function botaoWhatsApp(url) {
    // Só aceita link de WhatsApp vindo do servidor, nada além disso,
    // e mostra o botão uma única vez por conversa.
    if (!url || url.indexOf("https://wa.me/") !== 0) return;
    if (botaoWhatsAppMostrado) return;
    botaoWhatsAppMostrado = true;
    var a = document.createElement("a");
    a.className = "mascote-whatsapp";
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = "Chamar o Állan no WhatsApp";
    mensagens.appendChild(a);
    mensagens.scrollTop = mensagens.scrollHeight;
  }

  function digitando() {
    var div = document.createElement("div");
    div.className = "mascote-msg dele mascote-digitando";
    div.innerHTML = "<span></span><span></span><span></span>";
    mensagens.appendChild(div);
    mensagens.scrollTop = mensagens.scrollHeight;
    return div;
  }

  function abrir() {
    painel.classList.add("aberto");
    chamada.remove();
    entrada.focus();
    if (iniciado) return;
    iniciado = true;
    var espera = digitando();
    fetch(apiBase + "/api/inicio?client_id=" + encodeURIComponent(clientId))
      .then(function (r) { return r.json(); })
      .then(function (d) { espera.remove(); bolha(d.saudacao, false); })
      .catch(function () {
        espera.remove();
        bolha("Ops, não consegui falar com meu servidor. O Állan já foi " +
              "avisado (mentira, mas ele vai olhar). Tenta de novo já já?", false);
      });
  }

  botao.addEventListener("click", function () {
    painel.classList.contains("aberto")
      ? painel.classList.remove("aberto") : abrir();
  });
  painel.querySelector(".mascote-fechar").addEventListener("click", function () {
    painel.classList.remove("aberto");
  });

  painel.querySelector("form").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var texto = entrada.value.trim();
    if (!texto) return;
    entrada.value = "";
    bolha(texto, true);
    enviar.disabled = true;
    var espera = digitando();
    fetch(apiBase + "/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ client_id: clientId, message: texto }),
    })
      .then(function (r) { return r.json(); })
      .then(function (d) { espera.remove(); bolha(d.reply, false); botaoWhatsApp(d.whatsappUrl); })
      .catch(function () {
        espera.remove();
        bolha("Deu ruim na conexão comigo. Tenta de novo em instantes?", false);
      })
      .finally(function () { enviar.disabled = false; entrada.focus(); });
  });
})();
