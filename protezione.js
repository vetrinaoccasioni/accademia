// Protezione dei contenuti dei corsi — Accademia Bisesi Gianluca.
// Decisione di Gianluca (25/12/2026): le lezioni si fruiscono SOLO online,
// nell'area del corso. Questo modulo applica DETERRENTI anti-copia alle aree
// marcate con la classe «area-protetta» (oggi: la scheda del corso in
// corso.html, cioè descrizione e programma con i titoli delle lezioni —
// le lezioni vere sono guide sui nostri altri siti, qui non c'è una vista
// lezione interna da proteggere).
//
// Cosa fa:
// 1. Niente selezione del testo nelle aree protette (user-select:none).
// 2. Tasto destro, copia/taglia e Ctrl+C/X/P/S bloccati nelle aree protette.
// 3. Stampa: le aree protette spariscono e resta solo un avviso
//    («Le lezioni si fruiscono solo online»).
// 4. Filigrana diagonale semitrasparente con nome ed email dell'utente
//    loggato (o scritta generica se non è loggato): chi fotografa o fa
//    uno screenshot delle pagine si «firma» da solo.
//
// Cosa NON fa (detto chiaro): non può impedire screenshot, foto dello
// schermo o la riscrittura a mano dei testi. È un deterrente, non un muro.
// Navigazione, moduli, pulsanti e link restano pienamente utilizzabili:
// gli handler non bloccano mai click, invii di moduli né i campi di testo.
(function () {
  "use strict";

  var TESTO_GENERICO = "Accademia Bisesi Gianluca";

  /* ---------- Stili iniettati dal modulo (autonomo e riusabile) ---------- */
  var css = [
    ".area-protetta{-webkit-user-select:none !important;user-select:none !important;}",
    ".area-protetta input,.area-protetta textarea,.area-protetta select{-webkit-user-select:text !important;user-select:text !important;}",
    ".avviso-solo-stampa{display:none;}",
    "#filigrana-acc{position:fixed;inset:0;z-index:9990;pointer-events:none;overflow:hidden;}",
    "#filigrana-acc .fil-interno{position:absolute;top:-30%;left:-30%;width:160%;height:160%;transform:rotate(-24deg);display:flex;flex-wrap:wrap;align-content:flex-start;}",
    "#filigrana-acc .fil-voce{padding:36px 46px;font-family:Sora,Arial,sans-serif;font-weight:700;font-size:15px;color:rgba(31,78,121,.10);white-space:nowrap;}",
    "html.in-stampa .area-protetta{display:none !important;}",
    "@media print{",
    "  body>*{display:none !important;}",
    "  body>.avviso-solo-stampa{display:block !important;font-family:Sora,Arial,sans-serif;font-size:16px;color:#1c2b39;text-align:center;padding:48px 24px;}",
    "  #filigrana-acc{display:none !important;}",
    "}"
  ].join("\n");
  var stile = document.createElement("style");
  stile.id = "protezione-stili";
  stile.textContent = css;
  (document.head || document.documentElement).appendChild(stile);

  /* ---------- Avviso per la stampa ---------- */
  var avviso = document.createElement("div");
  avviso.className = "avviso-solo-stampa";
  avviso.textContent = "Le lezioni si fruiscono solo online — Accademia Bisesi Gianluca. " +
    "I contenuti dei corsi non sono stampabili né scaricabili: si seguono online, " +
    "nell'area del corso, dopo la registrazione gratuita con email verificata.";
  document.body.appendChild(avviso);

  /* ---------- Filigrana ---------- */
  var filigrana = document.createElement("div");
  filigrana.id = "filigrana-acc";
  filigrana.setAttribute("aria-hidden", "true");
  var interno = document.createElement("div");
  interno.className = "fil-interno";
  filigrana.appendChild(interno);
  document.body.appendChild(filigrana);

  function riempiFiligrana(testo) {
    interno.textContent = "";
    for (var i = 0; i < 72; i++) {
      var s = document.createElement("span");
      s.className = "fil-voce";
      s.textContent = testo;
      interno.appendChild(s);
    }
    filigrana.setAttribute("data-testo", testo);
  }
  riempiFiligrana(TESTO_GENERICO);

  function testoDaUtente(u) {
    if (!u) return TESTO_GENERICO;
    var parti = [];
    if (u.displayName) parti.push(u.displayName);
    if (u.email) parti.push(u.email);
    return parti.length ? parti.join("  ·  ") : TESTO_GENERICO;
  }
  function aggiornaFiligrana(u) { riempiFiligrana(testoDaUtente(u)); }

  // gate.js espone l'utente abilitato in window.ACC_UTENTE e lo annuncia
  // con l'evento «acc-gate»: la filigrana si aggiorna appena arriva.
  document.addEventListener("acc-gate", function (ev) {
    aggiornaFiligrana(ev.detail && ev.detail.user ? ev.detail.user : null);
  });
  document.addEventListener("auth-pronto", function (ev) {
    aggiornaFiligrana(ev.detail && ev.detail.user ? ev.detail.user : null);
  });
  if (window.ACC_UTENTE) aggiornaFiligrana(window.ACC_UTENTE);

  /* ---------- Helpers ---------- */
  function elementoDi(nodo) {
    if (!nodo) return null;
    return nodo.nodeType === 1 ? nodo : nodo.parentElement;
  }
  function dentroProtetta(nodo) {
    var el = elementoDi(nodo);
    return !!(el && el.closest && el.closest(".area-protetta"));
  }
  function eModificabile(nodo) {
    var el = elementoDi(nodo);
    if (!el) return false;
    var tag = el.tagName;
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable === true;
  }
  function selezioneProtetta() {
    var sel = window.getSelection ? window.getSelection() : null;
    if (!sel || sel.isCollapsed || !sel.anchorNode) return false;
    return dentroProtetta(sel.anchorNode);
  }
  function eventoSuProtetta(ev) {
    if (eModificabile(ev.target)) return false;
    return dentroProtetta(ev.target) || selezioneProtetta();
  }

  /* ---------- Deterrenti ---------- */
  document.addEventListener("contextmenu", function (ev) {
    if (dentroProtetta(ev.target) && !eModificabile(ev.target)) ev.preventDefault();
  });
  document.addEventListener("copy", function (ev) { if (eventoSuProtetta(ev)) ev.preventDefault(); });
  document.addEventListener("cut", function (ev) { if (eventoSuProtetta(ev)) ev.preventDefault(); });
  document.addEventListener("keydown", function (ev) {
    if (!(ev.ctrlKey || ev.metaKey) || ev.altKey) return;
    var tasto = (ev.key || "").toLowerCase();
    if (tasto !== "c" && tasto !== "x" && tasto !== "p" && tasto !== "s") return;
    if (eventoSuProtetta(ev)) ev.preventDefault();
  });
  window.addEventListener("beforeprint", function () {
    document.documentElement.classList.add("in-stampa");
  });
  window.addEventListener("afterprint", function () {
    document.documentElement.classList.remove("in-stampa");
  });
})();
