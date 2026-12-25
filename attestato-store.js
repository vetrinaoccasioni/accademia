// Registro online degli attestati e dei codici di rilascio —
// Accademia Bisesi Gianluca.
//
// ATTESTATI: quando un attestato viene rilasciato, questo modulo scrive
// un record su Firestore, progetto «vetrina-occasioni», collezione
// «attestati», usando il CODICE DI VERIFICA come ID documento: campi
// nome, corso, data. La pagina pubblica verifica.html legge quel
// documento (solo get del singolo documento) e conferma l'autenticità.
//
// CODICI MONOUSO: regola tassativa di Gianluca (25/12/2026) — un
// pagamento vale per UN SOLO attestato, nominativo. Prima del rilascio,
// quiz-corsi.js controlla nella collezione «codici-usati» (documento con
// ID = codice di rilascio) che il codice non sia già stato usato; se è
// libero, scrive il marcatore (nome, corso, data, codice di verifica
// dell'attestato) e solo dopo genera l'attestato. Se controllo o
// scrittura falliscono (rete, regole Firestore non ancora pronte),
// l'attestato NON viene generato: meglio un rilascio rimandato che un
// codice riutilizzabile.
import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const cfg = window.FIREBASE_CONFIG || {};
if (cfg.apiKey && cfg.apiKey !== "DA_INSERIRE") {
  const app = getApps().length ? getApp() : initializeApp(cfg);
  const db = getFirestore(app);
  window.ACC_SALVA_ATTESTATO = async function (rec) {
    await setDoc(doc(db, "attestati", rec.codice), {
      nome: rec.nome,
      corso: rec.corso,
      data: rec.data
    });
    return true;
  };
  // true = il codice risulta già usato; false = libero. Lancia in caso
  // di errore di rete/permessi: chi chiama deve NON rilasciare.
  window.ACC_CODICE_GIA_USATO = async function (codice) {
    const snap = await getDoc(doc(db, "codici-usati", codice));
    return snap.exists();
  };
  // Scrive il marcatore «codice bruciato». Lancia in caso di errore:
  // chi chiama deve NON generare l'attestato.
  window.ACC_SEGNA_CODICE_USATO = async function (dati) {
    await setDoc(doc(db, "codici-usati", dati.codice), {
      nome: dati.nome,
      corso: dati.corso,
      data: dati.data,
      codiceVerifica: dati.codiceVerifica
    });
    return true;
  };
  document.dispatchEvent(new CustomEvent("acc-store-pronto"));
}
