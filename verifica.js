// Verifica pubblica degli attestati — Accademia Bisesi Gianluca.
// Legge il parametro ?c=CODICE e cerca il documento con quel codice nella
// collezione «attestati» del progetto Firebase «vetrina-occasioni»
// (solo lettura del singolo documento, niente elenco).
// Esito: riquadro verde «ATTESTATO AUTENTICO» con nome, corso e data,
// oppure riquadro rosso «Attestato non trovato».
import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

const box = document.getElementById("verifica-esito");
const cfg = window.FIREBASE_CONFIG || {};
const codice = (new URLSearchParams(location.search).get("c") || "").trim().toUpperCase();

function mostra(html, classe) {
  if (!box) return;
  box.className = "esito-finale " + classe;
  box.innerHTML = html;
}

if (!codice) {
  mostra("<p class=\"grande\">Codice mancante</p><p>Inserisci il codice di verifica nel modulo qui sopra, oppure scansiona il QR code presente sull'attestato.</p>", "non-superato");
} else if (!cfg.apiKey || cfg.apiKey === "DA_INSERIRE") {
  mostra("<p class=\"grande\">Verifica non disponibile</p><p>Il registro online non è ancora attivo: riprova più tardi.</p>", "non-superato");
} else {
  const app = getApps().length ? getApp() : initializeApp(cfg);
  const db = getFirestore(app);
  mostra("<p class=\"grande\">Controllo in corso…</p><p>Sto cercando il codice <strong>" + esc(codice) + "</strong> nel registro degli attestati.</p>", "in-corso");
  getDoc(doc(db, "attestati", codice)).then(function (snap) {
    if (snap.exists()) {
      const d = snap.data();
      mostra("<p class=\"grande\">✔ ATTESTATO AUTENTICO</p>" +
        "<p>Questo attestato risulta rilasciato dall'Accademia Bisesi Gianluca:</p>" +
        "<p><strong>Nome:</strong> " + esc(d.nome) + "<br><strong>Corso:</strong> " + esc(d.corso) + "<br><strong>Data di rilascio:</strong> " + esc(d.data) + "<br><strong>Codice di verifica:</strong> " + esc(codice) + "</p>" +
        "<p class=\"nota\">È un attestato di frequenza e completamento: non è una certificazione ufficiale e non ha valore legale o riconosciuto da enti terzi.</p>", "superato");
    } else {
      mostra("<p class=\"grande\">✘ Attestato non trovato</p><p>Nessun attestato con il codice <strong>" + esc(codice) + "</strong> risulta nel nostro registro: potrebbe non essere autentico, oppure il codice è stato copiato male. Ricontrolla il codice e riprova; se il dubbio resta, contattaci dal sito principale.</p>", "non-superato");
    }
  }).catch(function () {
    mostra("<p class=\"grande\">Verifica non riuscita</p><p>Non sono riuscito a leggere il registro online (connessione o servizio non disponibile): riprova tra poco. Se il problema continua, contattaci dal sito principale.</p>", "non-superato");
  });
}

const form = document.getElementById("form-verifica");
if (form) form.addEventListener("submit", function (ev) {
  ev.preventDefault();
  const inp = document.getElementById("input-codice");
  const v = (inp && inp.value || "").trim().toUpperCase();
  if (v) location.href = "verifica.html?c=" + encodeURIComponent(v);
});
