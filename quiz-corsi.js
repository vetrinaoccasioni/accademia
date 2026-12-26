// Motore dell'Accademia Bisesi Gianluca: home (catalogo), pagina corso,
// esame finale e attestato. Progressi e attestati rilasciati restano sul
// dispositivo (localStorage), come negli altri nostri siti.
//
// Chiavi localStorage:
// - acc_progressi: { corsoId: { lezioniViste: [indici], esame: {punti, tot, superato, data} } }
// - acc_attestati: { corsoId: { nome, corso, data, codiceVerifica, verificabile, codiceRilascio } }
(function () {
  "use strict";
  function $(id) { return document.getElementById(id); }
  function leggi(k, def) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
  function salva(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function param(nome) { return new URLSearchParams(location.search).get(nome); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function dataOggi() {
    var d = new Date();
    function p(n) { return (n < 10 ? "0" : "") + n; }
    return p(d.getDate()) + "/" + p(d.getMonth() + 1) + "/" + d.getFullYear();
  }
  function prezzo() { return window.ATTESTATO_PREZZO || "9,99 €"; }
  function nomeArea(id) { var a = window.ACC_AREA_PER_ID[id]; return a ? a.nome : ""; }

  /* ============ HOME: catalogo ============ */
  var contCatalogo = $("catalogo-aree");
  if (contCatalogo && window.ACC_CORSI) {
    var attivi = window.ACC_CORSI.filter(function (c) { return c.stato === "attivo"; });
    var tot = $("conteggio-corsi");
    if (tot) tot.textContent = "Oltre " + (Math.floor(window.ACC_CORSI.length / 10) * 10) + " corsi in catalogo: " + attivi.length + " già attivi e iniziabili subito, gli altri in arrivo a lotti nei prossimi giorni.";
    var prog = leggi("acc_progressi", {});
    window.ACC_AREE.forEach(function (area) {
      var corsi = window.ACC_CORSI.filter(function (c) { return c.area === area.id; });
      if (!corsi.length) return;
      var sec = document.createElement("section");
      sec.className = "area-catalogo";
      var html = "<h2>" + esc(area.nome) + "</h2><p class=\"area-desc\">" + esc(area.desc) + "</p><div class=\"griglia-corsi\">";
      corsi.forEach(function (c) {
        html += "<div class=\"carta-corso" + (c.stato === "arrivo" ? " arrivo" : "") + "\">";
        html += "<h3>" + esc(c.titolo) + "</h3>";
        html += "<p class=\"meta-corso\">Livello: " + esc(c.livello) + "</p>";
        if (c.stato === "attivo") {
          var p = prog[c.id] || {};
          var nv = (p.lezioniViste || []).length;
          html += "<p>" + esc(c.descrizione) + "</p>";
          html += "<p class=\"meta-corso\">" + c.lezioni.length + " lezioni · Esame finale con " + c.domande.length + " domande</p>";
          if (p.esame && p.esame.superato) html += "<p class=\"stato-corso fatto\">✔ Esame superato — attestato di frequenza disponibile a " + esc(prezzo()) + "</p>";
          else if (nv) html += "<p class=\"stato-corso\">Hai visto " + nv + " lezioni su " + c.lezioni.length + "</p>";
          html += "<p><a class=\"pulsante\" href=\"corso.html?c=" + encodeURIComponent(c.id) + "\">Vai al corso</a></p>";
        } else {
          html += "<span class=\"etichetta-arrivo\">IN ARRIVO</span>";
          html += "<p class=\"nota\">Questo corso è in preparazione: lo stiamo costruendo con lezioni ed esame veri, come quelli già attivi.</p>";
          html += "<p><a class=\"pulsante pulsante-secondario\" href=\"account.html\">Avvisami: registrati gratis</a> <a class=\"pulsante pulsante-secondario\" href=\"corso.html?c=" + encodeURIComponent(c.id) + "\">Scheda corso</a></p>";
        }
        html += "</div>";
      });
      html += "</div>";
      sec.innerHTML = html;
      contCatalogo.appendChild(sec);
    });
  }

  /* ============ PAGINA CORSO ============ */
  var boxCorso = $("dettaglio-corso");
  if (boxCorso && window.ACC_CORSI) {
    var corso = window.ACC_CORSO_PER_ID[param("c") || ""];
    if (!corso) {
      boxCorso.innerHTML = "<h1>Corso non trovato</h1><p>Il corso che cercavi non è nel catalogo. Torna alla <a href=\"index.html\">home dell'Accademia</a> e scegline un altro.</p>";
      var ba = $("blocco-registrazione"); if (ba) ba.style.display = "none";
    } else if (corso.stato === "arrivo") {
      document.title = corso.titolo + " — Accademia Bisesi Gianluca (in preparazione)";
      boxCorso.innerHTML =
        "<p class=\"meta-corso\">Area: " + esc(nomeArea(corso.area)) + " · Livello: " + esc(corso.livello) + "</p>" +
        "<h1>" + esc(corso.titolo) + "</h1>" +
        "<span class=\"etichetta-arrivo\">IN ARRIVO</span>" +
        "<div class=\"riquadro-onesto\"><p><strong>Questo corso è in preparazione.</strong> Lo stiamo costruendo con lezioni ed esame veri, come i corsi già attivi: niente programmi inventati e niente date promesse a vuoto. Quando sarà pronto, comparirà qui con le sue lezioni.</p>" +
        "<p>Vuoi essere avvisato? <strong>Registrati gratis</strong>: i corsi sono gratuiti per i registrati con email verificata, e agli iscritti segnaliamo le nuove attivazioni.</p></div>" +
        "<p><a class=\"pulsante\" href=\"account.html\">Registrati gratis</a> <a class=\"pulsante pulsante-secondario\" href=\"index.html\">Torna al catalogo</a></p>";
      var b2 = $("blocco-registrazione"); if (b2) b2.style.display = "none";
      var a2 = $("area-lavoro"); if (a2) a2.style.display = "none";
    } else {
      document.title = corso.titolo + " — Accademia Bisesi Gianluca";
      var pr = leggi("acc_progressi", {});
      var pc = pr[corso.id] || { lezioniViste: [] };
      var viste = pc.lezioniViste || [];
      var htmlC = "<p class=\"meta-corso\">Area: " + esc(nomeArea(corso.area)) + " · Livello: " + esc(corso.livello) + " · Corso gratuito</p>" +
        "<h1>" + esc(corso.titolo) + "</h1><p>" + esc(corso.descrizione) + "</p>" +
        "<h2>Programma del corso</h2><ol class=\"elenco-lezioni\">";
      corso.lezioni.forEach(function (l, i) {
        var vista = viste.indexOf(i) !== -1;
        var intestazione = "<span class=\"lez-testo\"><strong>Lezione " + (i + 1) + ".</strong> " + esc(l.t) + (vista ? " <span class=\"vista\">✔ vista</span>" : "") + "</span>";
        var registrazione = "<span class=\"lez-azioni area-locked\"><a class=\"pulsante pulsante-piccolo pulsante-secondario\" href=\"account.html\">Registrati gratis per iniziare</a></span>";
        if (l.testo) {
          // Lezione potenziata: il testo originale si legge dentro la pagina
          // del corso; la guida collegata resta come approfondimento in fondo.
          htmlC += "<li class=\"lezione lezione-con-testo\"><div class=\"lez-riga\">" + intestazione +
            "<span class=\"lez-azioni area-gated\" style=\"display:none\"><button type=\"button\" class=\"pulsante pulsante-piccolo lez-toggle\" data-lezione-toggle=\"" + i + "\" aria-expanded=\"false\" aria-controls=\"lez-corpo-" + i + "\">Leggi la lezione</button></span>" +
            registrazione + "</div>" +
            "<div class=\"lez-corpo area-gated\" id=\"lez-corpo-" + i + "\" hidden>" + l.testo +
            (l.video ? "<p class=\"lez-video\"><strong>Video-lezione di questa lezione</strong> (immagini a tema e voce narrante, creata da noi):</p><video controls preload=\"metadata\" style=\"width:100%;max-width:760px;border-radius:12px;background:#000\" src=\"" + esc(l.video) + "\"></video>" : "") +
            (l.pdf ? "<p class=\"lez-slide\"><a class=\"pulsante pulsante-piccolo pulsante-bordeaux\" href=\"" + esc(l.pdf) + "\" download>Scarica le slide (PDF protetto)</a> <span class=\"nota\">Le slide di questa lezione in un PDF con filigrana, riservato agli iscritti: si scarica solo da qui, dall’area privata.</span></p>" : "") +
            "<p class=\"lez-approfondimento\"><a class=\"pulsante pulsante-piccolo pulsante-secondario\" href=\"" + esc(l.u) + "\" target=\"_blank\" rel=\"noopener\" data-lezione=\"" + i + "\">Guida illustrata completa</a> <span class=\"nota\">Si apre in una nuova scheda: è l’approfondimento illustrato di questa lezione.</span></p></div></li>";
        } else {
          htmlC += "<li class=\"lezione\">" + intestazione +
            "<span class=\"lez-azioni area-gated\" style=\"display:none\"><a class=\"pulsante pulsante-piccolo\" href=\"" + esc(l.u) + "\" target=\"_blank\" rel=\"noopener\" data-lezione=\"" + i + "\">Apri la lezione</a></span>" +
            registrazione + "</li>";
        }
      });
      htmlC += "</ol>" +
        "<div class=\"riquadro-onesto\"><p><strong>Esame finale e attestato.</strong> Quando hai seguito le lezioni puoi sostenere l'<strong>esame finale gratuito</strong>: " + corso.domande.length + " domande, si supera con almeno l'" + corso.soglia + "% di risposte giuste. Se vuoi, dopo l'esame puoi richiedere l'<strong>attestato di frequenza</strong> dell'Accademia Bisesi Gianluca: è <strong>a pagamento (" + esc(prezzo()) + ")</strong> e viene rilasciato con codice di verifica. Il codice di rilascio è <strong>monouso e nominativo</strong>: un pagamento vale per un solo attestato, intestato al nome del tuo account. È un attestato di frequenza e completamento del corso: <strong>non è una certificazione ufficiale</strong> e non ha valore legale o riconosciuto da enti terzi.</p></div>" +
        "<p class=\"area-gated\" style=\"display:none\"><a class=\"pulsante pulsante-bordeaux\" href=\"esame.html?c=" + encodeURIComponent(corso.id) + "\">Vai all'esame finale</a></p>" +
        "<p class=\"area-locked\"><a class=\"pulsante pulsante-secondario\" href=\"account.html\">Registrati gratis per fare l'esame</a></p>";
      if (pc.esame && pc.esame.superato) {
        htmlC += "<p class=\"stato-corso fatto\">✔ Hai già superato l'esame finale di questo corso il " + esc(pc.esame.data || "") + " con " + pc.esame.punti + " risposte giuste su " + pc.esame.tot + ". Puoi rifarlo quando vuoi dalla pagina dell'esame.</p>";
      }
      boxCorso.innerHTML = htmlC;

      // Segna le lezioni come viste quando vengono aperte (solo da abilitati):
      // vale sia per il testo interno sia per la guida di approfondimento.
      function segnaVista(idx) {
        var p2 = leggi("acc_progressi", {});
        var c2 = p2[corso.id] || { lezioniViste: [] };
        c2.lezioniViste = c2.lezioniViste || [];
        if (c2.lezioniViste.indexOf(idx) === -1) { c2.lezioniViste.push(idx); }
        p2[corso.id] = c2; salva("acc_progressi", p2);
      }
      boxCorso.addEventListener("click", function (ev) {
        if (!window.ACC_ABILITATO || !ev.target.closest) return;
        var b = ev.target.closest("button[data-lezione-toggle]");
        if (b) {
          var idxB = parseInt(b.getAttribute("data-lezione-toggle"), 10);
          var corpo = document.getElementById("lez-corpo-" + idxB);
          if (!corpo) return;
          var apri = corpo.hidden;
          corpo.hidden = !apri;
          b.setAttribute("aria-expanded", apri ? "true" : "false");
          b.textContent = apri ? "Chiudi la lezione" : "Leggi la lezione";
          if (apri) segnaVista(idxB);
          return;
        }
        var a = ev.target.closest("a[data-lezione]");
        if (!a) return;
        segnaVista(parseInt(a.getAttribute("data-lezione"), 10));
      });
    }
  }

  // Mostra/nascondi le parti riservate in base al gate (corso.html).
  function applicaGateCorso() {
    var on = !!window.ACC_ABILITATO;
    document.querySelectorAll(".area-gated").forEach(function (el) { el.style.display = on ? "" : "none"; });
    document.querySelectorAll(".area-locked").forEach(function (el) { el.style.display = on ? "none" : ""; });
  }
  if (boxCorso) {
    document.addEventListener("acc-gate", applicaGateCorso);
    applicaGateCorso();
  }

  /* ============ ESAME + ATTESTATO ============ */
  var boxEsame = $("esame-box");
  if (boxEsame && window.ACC_CORSI) {
    var corsoE = window.ACC_CORSO_PER_ID[param("c") || ""];
    var titoloE = $("esame-titolo");
    if (!corsoE || corsoE.stato !== "attivo") {
      boxEsame.innerHTML = "<p>Esame non disponibile per questo corso. Torna al <a href=\"index.html\">catalogo dei corsi</a>.</p>";
    } else {
      if (titoloE) titoloE.textContent = "Esame finale — " + corsoE.titolo;
      var infoE = $("esame-info");
      if (infoE) infoE.innerHTML = "Corso: <strong>" + esc(corsoE.titolo) + "</strong> · " + corsoE.domande.length + " domande · Si supera con almeno l'" + corsoE.soglia + "% di risposte giuste (" + Math.ceil(corsoE.domande.length * corsoE.soglia / 100) + " su " + corsoE.domande.length + "). L'esame è gratuito e puoi ripeterlo.";

      var risposte = new Array(corsoE.domande.length).fill(null);
      var form = $("esame-form");
      var htmlD = "";
      corsoE.domande.forEach(function (d, i) {
        htmlD += "<fieldset class=\"domanda\"><legend>" + (i + 1) + ". " + esc(d.q) + "</legend>";
        d.opzioni.forEach(function (op, j) {
          htmlD += "<label class=\"opzione\"><input type=\"radio\" name=\"dom" + i + "\" value=\"" + j + "\"> " + esc(op) + "</label>";
        });
        htmlD += "<p class=\"perche\" id=\"perche-" + i + "\" style=\"display:none\"></p></fieldset>";
      });
      if (form) form.innerHTML = htmlD + "<p style=\"text-align:center\"><button type=\"submit\" class=\"pulsante pulsante-bordeaux\">Consegna e vedi il risultato</button></p>";

      if (form) form.addEventListener("change", function (ev) {
        var m = /^dom(\d+)$/.exec(ev.target.name || "");
        if (m) risposte[parseInt(m[1], 10)] = parseInt(ev.target.value, 10);
      });

      if (form) form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var mancanti = risposte.filter(function (r) { return r === null; }).length;
        var msg = $("esame-msg");
        if (mancanti) {
          if (msg) { msg.textContent = "Mancano ancora " + mancanti + " risposte: completa tutte le domande e poi consegna."; msg.className = "msg errore"; msg.style.display = "block"; }
          return;
        }
        if (msg) msg.style.display = "none";
        var punti = 0;
        corsoE.domande.forEach(function (d, i) {
          var giusta = risposte[i] === d.corretta;
          if (giusta) punti++;
          var per = $("perche-" + i);
          if (per) {
            per.style.display = "block";
            per.className = "perche " + (giusta ? "giusta" : "sbagliata");
            per.innerHTML = (giusta ? "✔ Giusto. " : "✘ Sbagliato: la risposta giusta è «" + esc(d.opzioni[d.corretta]) + "». ") + esc(d.perche || "");
          }
        });
        var perc = Math.round(punti * 100 / corsoE.domande.length);
        var superato = perc >= corsoE.soglia;
        var pr2 = leggi("acc_progressi", {});
        var ce = pr2[corsoE.id] || { lezioniViste: [] };
        ce.esame = { punti: punti, tot: corsoE.domande.length, superato: superato, data: dataOggi() };
        pr2[corsoE.id] = ce; salva("acc_progressi", pr2);
        var esito = $("esame-esito");
        if (esito) {
          esito.style.display = "block";
          esito.className = "esito-finale " + (superato ? "superato" : "non-superato");
          esito.innerHTML = "<p class=\"grande\">" + (superato ? "🎓 ESAME SUPERATO" : "Esame non superato") + "</p>" +
            "<p>Hai risposto giusto a <strong>" + punti + " domande su " + corsoE.domande.length + "</strong> (" + perc + "%). " +
            (superato ? "Complimenti: hai completato il corso «" + esc(corsoE.titolo) + "»." : "La soglia è l'" + corsoE.soglia + "%: ripassa le lezioni e riprova, l'esame è gratuito.") + "</p>";
          if (esito.scrollIntoView) esito.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        var att = $("sezione-attestato");
        if (att) {
          if (superato) { att.style.display = "block"; preparaAttestato(corsoE); }
          else att.style.display = "none";
        }
      });
    }
  }

  /* ---- Attestato a pagamento: codice di rilascio MONOUSO e NOMINATIVO,
     QR di verifica. Regola tassativa di Gianluca (25/12/2026 03:11):
     un pagamento vale per UN SOLO attestato, intestato SOLO al nome
     dell'account. Il codice viene bruciato su Firestore (collezione
     «codici-usati») prima della generazione: se il controllo o la
     bruciatura falliscono, l'attestato NON viene generato. ---- */
  function codiceVerificaNuovo() {
    var alfabeto = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
    var s = "";
    var buf = new Uint32Array(6);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(buf);
    else for (var i = 0; i < 6; i++) buf[i] = Math.floor(Math.random() * 1e9);
    for (var j = 0; j < 6; j++) s += alfabeto[buf[j] % alfabeto.length];
    return "GB-ACC-2026-" + s;
  }

  function testoAnteprima(corso, nome) {
    return "<div class=\"attestato anteprima\" aria-hidden=\"true\">" +
      "<span class=\"filigrana\">ANTEPRIMA — non valido senza rilascio</span>" +
      "<a href=\"https://gianlucabisesisocialmediamanager.space/\" target=\"_blank\" rel=\"noopener\" title=\"Sito principale — Siti Web & Social Media Manager\"><img src=\"logo.webp\" alt=\"\" class=\"att-logo\"></a>" +
      "<p class=\"att-testa\">Accademia Bisesi Gianluca</p>" +
      "<p class=\"att-titolo\">ATTESTATO DI FREQUENZA</p>" +
      "<p>Si attesta che <strong>" + esc(nome || "Nome e Cognome") + "</strong></p>" +
      "<p>ha frequentato e completato con esame finale superato il corso online</p>" +
      "<p class=\"att-corso\">«" + esc(corso.titolo) + "»</p>" +
      "<p class=\"att-data\">Data: " + dataOggi() + "</p>" +
      "<p class=\"att-nota\">Attestato di frequenza e completamento rilasciato dall'Accademia Bisesi Gianluca. Non è una certificazione ufficiale e non ha valore legale o riconosciuto da enti terzi.</p>" +
      "<p class=\"att-firma\">Gianluca Bisesi — Siti Web &amp; Social Media Manager</p></div>";
  }

  function attestatoHTML(corso, rec) {
    var urlVerifica = "https://vetrinaoccasioni.site/accademia/verifica.html?c=" + encodeURIComponent(rec.codiceVerifica);
    var bloccoVerifica;
    if (rec.verificabile) {
      bloccoVerifica = "<div class=\"att-verifica\"><span id=\"att-qr\" class=\"att-qr\"></span>" +
        "<span class=\"att-verifica-testo\"><strong>Codice di verifica: " + esc(rec.codiceVerifica) + "</strong><br>" +
        "Scansiona il QR o vai alla pagina di verifica per controllare che questo attestato è autentico:<br>" + esc(urlVerifica) + "</span></div>";
    } else {
      bloccoVerifica = "<p class=\"att-nongaranzia\"><strong>Codice di verifica: " + esc(rec.codiceVerifica) + "</strong> — verifica non disponibile: il salvataggio nel registro online non è riuscito, conserva questo attestato insieme alla conferma di rilascio ricevuta da Gianluca Bisesi.</p>";
    }
    return "<div class=\"attestato\" id=\"attestato-stampa\">" +
      "<a href=\"https://gianlucabisesisocialmediamanager.space/\" target=\"_blank\" rel=\"noopener\" title=\"Sito principale — Siti Web & Social Media Manager\"><img src=\"logo.webp\" alt=\"Logo Accademia Bisesi Gianluca\" class=\"att-logo\"></a>" +
      "<p class=\"att-testa\">Accademia Bisesi Gianluca</p>" +
      "<p class=\"att-titolo\">ATTESTATO DI FREQUENZA</p>" +
      "<p>Si attesta che <strong>" + esc(rec.nome) + "</strong></p>" +
      "<p>ha frequentato e completato con esame finale superato il corso online</p>" +
      "<p class=\"att-corso\">«" + esc(corso.titolo) + "»</p>" +
      "<p class=\"att-data\">Rilasciato il " + esc(rec.data) + "</p>" +
      bloccoVerifica +
      "<p class=\"att-nota\">Attestato di frequenza e completamento rilasciato dall'Accademia Bisesi Gianluca (attività «Siti Web &amp; Social Media Manager»). Non è una certificazione ufficiale e non ha valore legale o riconosciuto da enti terzi.</p>" +
      "<p class=\"att-firma\">Gianluca Bisesi — Siti Web &amp; Social Media Manager</p></div>" +
      "<p class=\"no-print\" style=\"text-align:center\"><button type=\"button\" class=\"pulsante pulsante-bordeaux\" onclick=\"window.print()\">Stampa / Salva in PDF</button></p>";
  }

  function disegnaQR(rec) {
    var el = $("att-qr");
    if (!el || !rec.verificabile) return;
    var url = "https://vetrinaoccasioni.site/accademia/verifica.html?c=" + encodeURIComponent(rec.codiceVerifica);
    function fai() {
      try {
        var qr = window.qrcode(0, "M");
        qr.addData(url);
        qr.make();
        el.innerHTML = qr.createSvgTag({ cellSize: 3, margin: 2, scalable: true });
      } catch (e) { el.textContent = ""; }
    }
    if (window.qrcode) { fai(); return; }
    var s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js";
    s.onload = fai;
    s.onerror = function () { el.textContent = ""; };
    document.head.appendChild(s);
  }

  function attendiStore() {
    // Attende che il modulo attestato-store.js esponga le funzioni per i
    // codici monouso (evento «acc-store-pronto»). Senza store NON si può
    // bruciare il codice, quindi non si rilascia: resolve(false).
    return new Promise(function (resolve) {
      function pronto() {
        return typeof window.ACC_CODICE_GIA_USATO === "function" &&
          typeof window.ACC_SEGNA_CODICE_USATO === "function";
      }
      if (pronto()) { resolve(true); return; }
      var fine = false;
      var timer = setTimeout(function () { if (!fine) { fine = true; resolve(false); } }, 6000);
      document.addEventListener("acc-store-pronto", function h() {
        document.removeEventListener("acc-store-pronto", h);
        if (!fine) { fine = true; clearTimeout(timer); resolve(pronto()); }
      });
    });
  }

  function salvaRegistro(rec, corso) {
    // Chiede al modulo attestato-store.js di scrivere il record su
    // Firestore (collezione «attestati», ID = codice di verifica).
    // Se il modulo non risponde o il salvataggio fallisce, l'attestato
    // viene comunque generato ma senza QR (verifica non disponibile).
    return new Promise(function (resolve) {
      var fine = false;
      function chiudi(ok) { if (!fine) { fine = true; resolve(ok); } }
      function tenta() {
        if (typeof window.ACC_SALVA_ATTESTATO === "function") {
          window.ACC_SALVA_ATTESTATO({ codice: rec.codiceVerifica, nome: rec.nome, corso: corso.titolo, data: rec.data })
            .then(function () { chiudi(true); })
            .catch(function () { chiudi(false); });
        } else { setTimeout(function () { chiudi(false); }, 50); }
      }
      if (typeof window.ACC_SALVA_ATTESTATO === "function") tenta();
      else {
        var attesa = setTimeout(function () { chiudi(false); }, 6000);
        document.addEventListener("acc-store-pronto", function h() {
          document.removeEventListener("acc-store-pronto", h);
          clearTimeout(attesa); tenta();
        });
      }
    });
  }

  function preparaAttestato(corso) {
    var zona = $("attestato-zona");
    if (!zona) return;
    var attestati = leggi("acc_attestati", {});
    var rec = attestati[corso.id];
    var utente = window.ACC_UTENTE;
    // NOMINATIVO TASSATIVO: l'attestato si intesta SOLO al nome
    // dell'account (displayName). Niente campo nome libero e niente
    // ripiego sull'email: se il nome manca, va completato prima in
    // account.html («Il mio account»).
    var nomeAccount = ((utente && utente.displayName) || "").trim();
    if (rec) {
      // Attestato già rilasciato: si ristampa con lo stesso codice di
      // verifica. È lo stesso diploma, non un secondo attestato.
      zona.innerHTML = "<p class=\"msg ok\">Il tuo attestato per questo corso è già stato rilasciato a nome di <strong>" + esc(rec.nome) + "</strong>: puoi ristamparlo quando vuoi, con lo stesso codice di verifica. La ristampa è sempre dello stesso attestato, non è un secondo diploma.</p>" + attestatoHTML(corso, rec);
      disegnaQR(rec);
      return;
    }
    var waTesto = encodeURIComponent("Buongiorno, ho superato l'esame finale del corso «" + corso.titolo + "» dell'Accademia Bisesi Gianluca e vorrei richiedere l'attestato di frequenza (" + prezzo() + "). Grazie!");
    var bloccoRilascio;
    if (nomeAccount) {
      bloccoRilascio =
        "<h3>Hai già il codice di rilascio?</h3>" +
        "<p class=\"intestazione-attestato\">L'attestato sarà intestato a: <strong>" + esc(nomeAccount) + "</strong> — il nome non è modificabile: è quello del tuo account.</p>" +
        "<p>Dopo il pagamento Gianluca ti consegna un <strong>codice di rilascio</strong>: inseriscilo qui e l'attestato vero si genera subito, pronto da stampare o salvare in PDF.</p>" +
        "<p><label>Codice di rilascio <input type=\"text\" id=\"codice-rilascio\" autocomplete=\"off\" style=\"text-transform:uppercase\"></label> " +
        "<button type=\"button\" id=\"btn-rilascia\" class=\"pulsante pulsante-bordeaux\">Genera l'attestato</button></p>" +
        "<p id=\"att-msg\" class=\"msg\" style=\"display:none\"></p>";
    } else {
      bloccoRilascio =
        "<h3>Prima completa il tuo nome</h3>" +
        "<div class=\"msg errore\" style=\"display:block\">Per rilasciare l'attestato serve il tuo <strong>nome e cognome nell'account</strong>: l'attestato è nominativo e viene intestato solo a quel nome, senza possibilità di cambiarlo al momento del rilascio. <a href=\"account.html\">Completa il nome in «Il mio account»</a> e poi torna qui.</div>";
    }
    zona.innerHTML =
      testoAnteprima(corso, nomeAccount) +
      "<div class=\"riquadro-pagamento\">" +
      "<h3>Attestato di frequenza a pagamento — " + esc(prezzo()) + "</h3>" +
      "<p>Corso ed esame sono gratuiti; l'<strong>attestato di frequenza</strong> invece è <strong>a pagamento</strong> e viene rilasciato solo dopo il pagamento. Include: il tuo nome, il titolo del corso, la data di rilascio, il <strong>codice di verifica univoco</strong> e il <strong>QR di controllo</strong> per dimostrarne l'autenticità.</p>" +
      "<p><strong>Regola chiara: un codice vale per un solo attestato</strong>, intestato al nome del tuo account. Un pagamento = un attestato: il codice è personale e monouso, al primo rilascio viene consumato e non può generare nessun altro attestato — né per un altro corso, né per un altro nome. Per un altro attestato serve un nuovo codice.</p>" +
      "<p class=\"nota\">È un attestato di frequenza e completamento dell'Accademia Bisesi Gianluca: <strong>non è una certificazione ufficiale</strong> e non ha valore legale o riconosciuto da enti terzi.</p>" +
      "<p>Per ora il pagamento si concorda direttamente con Gianluca (i pagamenti online arrivano a gennaio 2027):</p>" +
      "<p><a class=\"pulsante pulsante-whatsapp\" href=\"https://wa.me/393791607767?text=" + waTesto + "\" target=\"_blank\" rel=\"noopener\">Richiedi l'attestato su WhatsApp</a> " +
      "<a class=\"pulsante pulsante-secondario\" href=\"https://gianlucabisesisocialmediamanager.space/#contatti\" target=\"_blank\" rel=\"noopener\">Richiedi l'attestato via email</a></p>" +
      bloccoRilascio +
      "</div>";

    var btn = $("btn-rilascia");
    if (btn) btn.addEventListener("click", async function () {
      var input = $("codice-rilascio");
      var msg = $("att-msg");
      var inserito = (input && input.value || "").trim().toUpperCase().replace(/\s+/g, "");
      function errore(t) { if (msg) { msg.textContent = t; msg.className = "msg errore"; msg.style.display = "block"; } }
      function avviso(t) { if (msg) { msg.textContent = t; msg.className = "msg info"; msg.style.display = "block"; } }
      if (!nomeAccount) { errore("Completa prima il tuo nome e cognome in «Il mio account»: l'attestato è nominativo e si intesta solo al nome dell'account."); return; }
      if (!inserito) { errore("Inserisci il codice di rilascio che ti ha consegnato Gianluca dopo il pagamento."); return; }
      var elenco = (window.CODICI_ATTESTATO || {})[corso.id];
      if (!Array.isArray(elenco) || !elenco.length) { errore("Il rilascio degli attestati per questo corso è in fase di attivazione: contatta Gianluca con i pulsanti qui sopra."); return; }
      var validi = elenco.map(function (c) { return String(c).trim().toUpperCase(); });
      if (validi.indexOf(inserito) === -1) { errore("Codice non corretto: controlla di averlo copiato bene e riprova."); return; }
      btn.disabled = true;
      avviso("Codice riconosciuto: controllo che non sia già stato usato…");
      // Senza lo store online non si può bruciare il codice: non si rilascia.
      var pronto = await attendiStore();
      if (!pronto) {
        btn.disabled = false;
        errore("Non riesco a verificare il codice in questo momento (connessione o registro non ancora pronto): riprova tra poco. Il codice NON è stato consumato e nessun attestato è stato generato.");
        return;
      }
      var giaUsato;
      try {
        giaUsato = await window.ACC_CODICE_GIA_USATO(inserito);
      } catch (e) {
        btn.disabled = false;
        errore("Non riesco a verificare il codice in questo momento (connessione): riprova tra poco. Il codice NON è stato consumato e nessun attestato è stato generato.");
        return;
      }
      if (giaUsato) {
        btn.disabled = false;
        errore("Questo codice è già stato utilizzato per un altro attestato: ogni codice vale per un solo attestato. Se hai pagato e non hai ricevuto il tuo attestato, contatta Gianluca con i pulsanti qui sopra.");
        return;
      }
      var nuovo = {
        nome: nomeAccount,
        corso: corso.titolo,
        data: dataOggi(),
        codiceVerifica: codiceVerificaNuovo(),
        codiceRilascio: inserito,
        verificabile: false
      };
      // BRUCIA il codice PRIMA di generare: se la scrittura fallisce,
      // nessun attestato (meglio un rilascio rimandato che un codice
      // riutilizzabile).
      try {
        await window.ACC_SEGNA_CODICE_USATO({
          codice: inserito, nome: nuovo.nome, corso: corso.titolo,
          data: nuovo.data, codiceVerifica: nuovo.codiceVerifica
        });
      } catch (e) {
        btn.disabled = false;
        errore("Non sono riuscito a registrare l'uso del codice (connessione): riprova tra poco. Il codice NON è stato consumato e nessun attestato è stato generato.");
        return;
      }
      avviso("Codice registrato: preparo l'attestato e registro la verifica…");
      nuovo.verificabile = await salvaRegistro(nuovo, corso);
      var at2 = leggi("acc_attestati", {});
      at2[corso.id] = nuovo; salva("acc_attestati", at2);
      zona.innerHTML = "<p class=\"msg ok\">Attestato rilasciato a nome di <strong>" + esc(nuovo.nome) + "</strong>! Il codice di rilascio è stato consumato: valeva per questo solo attestato. Puoi ristampare questo stesso attestato quando vuoi da questa pagina (dopo l'esame) o ritrovarlo in «I miei attestati».</p>" + attestatoHTML(corso, nuovo);
      disegnaQR(nuovo);
    });
  }

  /* ============ ACCOUNT: i miei attestati ============ */
  var miei = $("miei-attestati");
  if (miei && window.ACC_CORSI) {
    var at = leggi("acc_attestati", {});
    var ids = Object.keys(at);
    if (!ids.length) {
      miei.innerHTML = "<p>Non hai ancora attestati rilasciati. Quando superi un esame finale puoi richiedere l'attestato di frequenza del corso (" + esc(prezzo()) + ", a pagamento con codice di rilascio): lo ritroverai qui, pronto da ristampare. Ricorda la regola: <strong>ogni codice di rilascio vale per un solo attestato</strong>, intestato al nome del tuo account — un pagamento = un attestato.</p>";
    } else {
      var h = "<ul class=\"elenco-attestati\">";
      ids.forEach(function (id) {
        var c = window.ACC_CORSO_PER_ID[id];
        var r = at[id];
        h += "<li><strong>" + esc(r.corso) + "</strong> — rilasciato il " + esc(r.data) + " · Codice di verifica: " + esc(r.codiceVerifica) +
          (c ? " · <a href=\"esame.html?c=" + encodeURIComponent(id) + "\">Vai alla pagina del corso per ristamparlo</a>" : "") + "</li>";
      });
      h += "</ul><p class=\"nota\">Per ristampare un attestato apri la pagina dell'esame del corso e supera di nuovo l'esame (è gratuito): ricompare lo stesso attestato, con lo stesso codice di verifica. La ristampa è sempre dello stesso diploma: non è un secondo attestato e non serve un nuovo codice.</p>";
      miei.innerHTML = h;
    }
  }
})();

/* ===== DATI STRUTTURATI Schema.org (autorevolezza SEO, 25/12/2026) =====
   Genera da solo i dati che Google legge per capire chi siamo e cosa offriamo:
   organizzazione + elenco dei corsi ATTIVI sulla home, scheda Corso sulla
   pagina del corso. Si aggiorna da solo a ogni rotazione del catalogo. */
(function datiStrutturatiAccademia() {
  try {
    var BASE = "https://vetrinaoccasioni.site/accademia/";
    var org = {
      "@type": "EducationalOrganization",
      "@id": BASE + "#accademia",
      "name": "Accademia Bisesi Gianluca",
      "url": BASE,
      "description": "Corsi online gratuiti con lezioni complete, video-lezioni ed esame finale. Attestato di frequenza disponibile a pagamento.",
      "founder": { "@type": "Person", "name": "Gianluca Bisesi" },
      "parentOrganization": {
        "@type": "ProfessionalService",
        "name": "Siti Web & Social Media Manager di Bisesi Gianluca",
        "url": "https://gianlucabisesisocialmediamanager.space/"
      }
    };
    var nodi = [org];
    var attivi = (window.ACC_CORSI || []).filter(function (c) { return c.stato === "attivo"; });
    var idCorso = new URLSearchParams(location.search).get("c");
    var corso = null;
    if (idCorso && window.ACC_CORSI) {
      for (var i = 0; i < window.ACC_CORSI.length; i++) {
        if (window.ACC_CORSI[i].id === idCorso) { corso = window.ACC_CORSI[i]; break; }
      }
    }
    if (corso) {
      nodi.push({
        "@type": "Course",
        "name": corso.titolo,
        "description": corso.descrizione || "",
        "url": BASE + "corso.html?c=" + corso.id,
        "provider": { "@id": BASE + "#accademia" },
        "inLanguage": "it-IT",
        "isAccessibleForFree": true,
        "hasCourseInstance": { "@type": "CourseInstance", "courseMode": "online" },
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "EUR", "category": "Free" }
      });
    } else if (attivi.length) {
      nodi.push({
        "@type": "ItemList",
        "name": "Corsi attivi dell'Accademia Bisesi Gianluca",
        "numberOfItems": attivi.length,
        "itemListElement": attivi.map(function (c, i) {
          return {
            "@type": "ListItem", "position": i + 1, "name": c.titolo,
            "url": BASE + "corso.html?c=" + c.id
          };
        })
      });
    }
    var sc = document.createElement("script");
    sc.type = "application/ld+json";
    sc.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": nodi });
    document.head.appendChild(sc);
  } catch (e) { /* i dati strutturati non devono mai bloccare la pagina */ }
})();
