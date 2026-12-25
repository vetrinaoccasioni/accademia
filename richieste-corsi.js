/* Richieste corsi — «Di che corso hai bisogno?» · Accademia Bisesi Gianluca
   Form autonomo: salva la richiesta su Firestore (progetto vetrina-occasioni,
   collezione richieste-corsi) via REST e conferma subito in pagina.
   Falco crea il corso nei suoi giri giornalieri e avvisa via email. */
(function () {
  var API = "https://firestore.googleapis.com/v1/projects/vetrina-occasioni/databases/(default)/documents/richieste-corsi";
  function $(s, r) { return (r || document).querySelector(s); }
  function box() {
    var b = document.createElement("section");
    b.id = "richiedi-corso";
    b.setAttribute("style", "max-width:900px;margin:26px auto;padding:26px 22px;background:#fdf3f4;border:2px solid #9f1239;border-radius:18px;text-align:center;font-family:inherit");
    b.innerHTML =
      '<h2 style="color:#9f1239;margin:0 0 8px">Di che corso hai bisogno?</h2>' +
      '<p style="margin:0 auto 16px;max-width:640px;line-height:1.55">Non trovi il corso che cercavi? <strong>Chiedilo qui</strong>: lo creiamo noi. Di solito è pronto <strong>entro un paio di giorni</strong> e ti avvisiamo via email appena è disponibile, anche nell\u2019app.</p>' +
      '<form id="rc-form" style="max-width:560px;margin:0 auto;text-align:left">' +
      '<label style="display:block;font-weight:700;margin-bottom:6px">Il corso che vorresti</label>' +
      '<input id="rc-corso" type="text" required maxlength="120" placeholder="Es. Corso di tedesco per principianti" style="width:100%;box-sizing:border-box;padding:12px;border:1.5px solid #9f1239;border-radius:10px;margin-bottom:12px;font-size:1rem">' +
      '<label style="display:block;font-weight:700;margin-bottom:6px">Il tuo nome</label>' +
      '<input id="rc-nome" type="text" required maxlength="60" style="width:100%;box-sizing:border-box;padding:12px;border:1.5px solid #9f1239;border-radius:10px;margin-bottom:12px;font-size:1rem">' +
      '<label style="display:block;font-weight:700;margin-bottom:6px">La tua email</label>' +
      '<input id="rc-email" type="email" required maxlength="80" placeholder="nome@esempio.it" style="width:100%;box-sizing:border-box;padding:12px;border:1.5px solid #9f1239;border-radius:10px;margin-bottom:12px;font-size:1rem">' +
      '<label style="display:flex;gap:8px;align-items:flex-start;font-size:.95rem;line-height:1.45;margin-bottom:14px"><input id="rc-cons" type="checkbox" required style="margin-top:3px"> Autorizzo Accademia Bisesi Gianluca a ricontattarmi via email per l\u2019avviso di disponibilit\u00e0 del corso e per proposte e offerte sui corsi e sui servizi dell\u2019attivit\u00e0.</label>' +
      '<button type="submit" style="display:block;width:100%;background:#9f1239;color:#fff;font-weight:800;font-size:1.08rem;padding:14px;border:0;border-radius:999px;cursor:pointer">Richiedi il corso</button>' +
      '<p id="rc-esito" style="text-align:center;font-weight:700;margin:14px 0 0"></p>' +
      "</form>";
    return b;
  }
  function mount() {
    if (document.getElementById("richiedi-corso")) return;
    var target = document.querySelector("main") || document.body;
    var chat = document.getElementById("cf-box");
    var b = box();
    if (chat && chat.parentNode === target) target.insertBefore(b, chat);
    else target.appendChild(b);
    $("#rc-form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var corso = $("#rc-corso").value.trim(), nome = $("#rc-nome").value.trim(), email = $("#rc-email").value.trim();
      var esito = $("#rc-esito");
      if (!corso || !nome || !email || !$("#rc-cons").checked) { esito.textContent = "Compila tutti i campi e spunta l\u2019autorizzazione."; return; }
      esito.textContent = "Invio in corso\u2026";
      var body = { fields: {
        corso: { stringValue: corso }, nome: { stringValue: nome }, email: { stringValue: email },
        consenso: { booleanValue: true }, stato: { stringValue: "nuova" },
        creato: { timestampValue: new Date().toISOString() } } };
      fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
        .then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
        .then(function () {
          esito.innerHTML = "Grazie " + nome.split(" ")[0] + "! Richiesta segnata: \u00ab" + corso + "\u00bb. Sar\u00e0 disponibile entro un paio di giorni: ti avviseremo via email appena \u00e8 pronto, e lo troverai anche nell\u2019app.";
          $("#rc-form").reset();
        })
        .catch(function () {
          esito.innerHTML = "Non sono riuscito a salvare la richiesta. Riprova tra poco, oppure scrivici dal modulo contatti del sito principale.";
        });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
