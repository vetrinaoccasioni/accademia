// Catalogo corsi dell'Accademia Bisesi Gianluca.
// Tutti i testi sono ORIGINALI, scritti da noi per il nostro pubblico:
// persone comuni e piccole attività che vogliono imparare cose pratiche,
// con parole semplici. Le lezioni dei corsi ATTIVI sono le nostre guide
// già pubblicate sui nostri siti (collegamenti esterni); gli esami sono
// quiz scritti da noi. I corsi «arrivo» sono in preparazione: si
// attiveranno a lotti, con lezioni ed esame veri, come quelli di lancio.
//
// Modello onesto: corsi gratuiti con registrazione gratuita con email
// verificata. L'attestato di frequenza è a pagamento (9,99 € a corso,
// vedi codici-attestato.js) ed è un attestato di frequenza/completamento
// dell'Accademia Bisesi Gianluca: NON è una certificazione ufficiale e
// non ha valore legale o riconosciuto da enti terzi.

window.ACC_AREE = [
  { id: "informatica-pc", nome: "Informatica e PC", desc: "Computer, telefono e strumenti di tutti i giorni, spiegati senza parole difficili." },
  { id: "social-marketing", nome: "Social e Marketing per la tua attività", desc: "Facebook, Instagram, Google e WhatsApp usati bene per portare clienti veri." },
  { id: "patente", nome: "Patente B", desc: "La teoria della patente B con le nostre domande di allenamento e le spiegazioni." },
  { id: "sicurezza-online", nome: "Primi passi online e sicurezza", desc: "Truffe, password, SPID e servizi online: muoversi in rete con la testa tranquilla." },
  { id: "lingue", nome: "Lingue straniere", desc: "Inglese e altre lingue per viaggiare, lavorare e accogliere." },
  { id: "foto-video", nome: "Fotografia e video", desc: "Foto e video riusciti con il telefono, per la famiglia e per l'attività." },
  { id: "cucina", nome: "Cucina e alimentazione", desc: "La cucina di casa, dalle basi alle ricette della tradizione." },
  { id: "casa-faidate", nome: "Casa e fai da te", desc: "Piccoli lavori, ordine e risparmio in casa, in sicurezza." },
  { id: "lavoro-carriera", nome: "Lavoro e carriera", desc: "Cercare lavoro, farsi scegliere e crescere nel proprio mestiere." },
  { id: "soldi-documenti", nome: "Soldi e documenti", desc: "Bilancio di famiglia, pratiche e documenti spiegati in modo chiaro." },
  { id: "musica", nome: "Musica", desc: "Strumenti, canto e ascolto: la musica alla portata di tutti." },
  { id: "benessere-sport", nome: "Benessere e sport", desc: "Movimento dolce e buone abitudini per stare meglio ogni giorno." },
  { id: "scrittura-lettura", nome: "Scrittura e lettura", desc: "Scrivere meglio e leggere con piacere, per lavoro e per sé." },
  { id: "auto-motori", nome: "Auto e motori", desc: "Manutenzione, acquisti e viaggi: l'auto senza sorprese." },
  { id: "giardinaggio-animali", nome: "Giardinaggio e animali", desc: "Orto, giardino e amici a quattro zampe curati bene." }
];

window.ACC_CORSI = [

// ================= AREA: Informatica e PC =================
{
  id: "computer-senza-paura", area: "informatica-pc", stato: "attivo",
  titolo: "Computer senza paura",
  livello: "Base",
  descrizione: "Il corso per chi dice «io col computer non ci so fare»: si parte dalle cose di tutti i giorni — un PC che non sia più lento, la posta che non si blocchi, le foto al sicuro — con guide illustrate passo passo e parole semplici.",
  lezioni: [
    { t: "Come pulire e velocizzare un PC lento senza chiamare il tecnico", u: "https://gianlucabisesisocialmediamanager.space/pc-lento-negozio-pulire-velocizzare.html" },
    { t: "Email piena o bloccata: come liberarla e non perdere messaggi", u: "https://gianlucabisesisocialmediamanager.space/email-piena-bloccata-liberarla.html" },
    { t: "Stampare dal telefono: soluzioni semplici per etichette e avvisi", u: "https://gianlucabisesisocialmediamanager.space/stampare-da-telefono-negozio.html" },
    { t: "Come liberare spazio sul telefono senza perdere foto e video", u: "https://gianlucabisesisocialmediamanager.space/liberare-spazio-telefono.html" },
    { t: "Aggiornamenti del telefono e delle app: perché farli e quando rimandarli", u: "https://gianlucabisesisocialmediamanager.space/aggiornamenti-telefono-app-quando-farli.html" },
    { t: "Come fare backup automatico del telefono su cloud in sicurezza", u: "https://gianlucabisesisocialmediamanager.space/backup-automatico-telefono-cloud-sicurezza.html" }
  ],
  soglia: 80,
  domande: [
    { q: "Il computer è diventato lento. Qual è il primo controllo da fare?", opzioni: ["Comprare subito un computer nuovo", "Controllare spazio libero e programmi che partono da soli all'accensione", "Formattare tutto senza salvare niente"], corretta: 1, perche: "Quasi sempre il PC rallenta per il disco pieno o per troppi programmi in avvio automatico: si controlla prima quello." },
    { q: "Che cosa significa «fare il backup»?", opzioni: ["Spegnere il computer la sera", "Fare una copia di sicurezza di foto e documenti in un secondo posto", "Aggiornare l'antivirus"], corretta: 1, perche: "Il backup è una copia di riserva: se il dispositivo si rompe o si perde, i tuoi file sono salvi altrove." },
    { q: "La casella email è piena e non ricevi più messaggi. Cosa fai?", opzioni: ["Cancelli i messaggi più pesanti e quelli vecchi, partendo dagli allegati grandi", "Smetti di usare l'email", "Cambi indirizzo e non lo dici a nessuno"], corretta: 0, perche: "Liberare spazio dagli allegati vecchi e grandi rimette subito in funzione la casella." },
    { q: "Perché gli aggiornamenti del telefono e delle app sono importanti?", opzioni: ["Servono solo a cambiare i colori delle icone", "Correggono errori e chiudono le falle di sicurezza", "Consumano solo batteria"], corretta: 1, perche: "Gli aggiornamenti sistemano problemi e proteggono da truffe e intrusioni: rimandarli troppo a lungo è un rischio." },
    { q: "Il telefono segnala «spazio quasi esaurito». La mossa migliore è:", opzioni: ["Cancellare le foto a caso", "Salvare foto e video in un secondo posto e poi liberare spazio", "Comprare una scheda di memoria senza controllare"], corretta: 1, perche: "Prima si mette tutto al sicuro con una copia, poi si libera spazio senza perdere ricordi." },
    { q: "Per stampare dal telefono in modo semplice serve soprattutto:", opzioni: ["Una stampante collegata alla stessa rete Wi-Fi del telefono", "Un computer sempre acceso in un'altra stanza", "Inviare il file per posta e ritirarlo in copisteria"], corretta: 0, perche: "Telefono e stampante sulla stessa rete Wi-Fi: è il collegamento più semplice e diretto." },
    { q: "Un programma che si avvia da solo a ogni accensione del PC:", opzioni: ["È sempre un virus", "Si può disattivare dall'elenco dei programmi in avvio, se non serve", "Va lasciato sempre attivo"], corretta: 1, perche: "Molti programmi si mettono in avvio da soli: togliere quelli che non servono rende l'accensione molto più veloce." },
    { q: "Dove è più sicuro conservare la copia di backup delle foto?", opzioni: ["Solo sullo stesso telefono", "Su un servizio cloud oppure su un disco esterno tenuto separato", "In una cartella con nome strano"], corretta: 1, perche: "La copia deve stare in un posto diverso dal dispositivo originale: cloud o disco esterno vanno benissimo." },
    { q: "Il PC chiede di riavviarsi per completare un aggiornamento. Cosa conviene fare?", opzioni: ["Rimandare per mesi", "Salvare il lavoro aperto e riavviare", "Staccare la spina"], corretta: 1, perche: "Si salva quello che si sta facendo e si riavvia: l'aggiornamento si completa e il PC resta protetto." },
    { q: "Qual è l'abitudine che evita più problemi di tutti?", opzioni: ["Tenere una copia di sicurezza aggiornata di foto e documenti importanti", "Usare il computer solo la domenica", "Non collegarsi mai a Internet"], corretta: 0, perche: "Con una copia di sicurezza aggiornata, quasi ogni guasto o errore diventa un problema piccolo." }
  ]
},
{
  id: "windows-file-ordine", area: "informatica-pc", stato: "attivo",
  titolo: "Windows e file in ordine",
  livello: "Base",
  descrizione: "Cartelle, documenti e copie di sicurezza: il corso per non perdere più un file e ritrovarlo in dieci secondi. Backup, Google Drive, scansioni in PDF e un piccolo archivio ordinato, a casa o in negozio.",
  lezioni: [
    { t: "Backup delle foto e dei documenti dell'attività: la guida semplice", u: "https://gianlucabisesisocialmediamanager.space/backup-foto-documenti-attivita.html" },
    { t: "Come usare Google Drive per condividere listini e documenti con i clienti", u: "https://gianlucabisesisocialmediamanager.space/google-drive-condividere-listini-documenti-clienti.html" },
    { t: "Come scansionare documenti in PDF puliti con il telefono", u: "https://gianlucabisesisocialmediamanager.space/scansionare-documenti-pdf-telefono.html" },
    { t: "Come digitalizzare scontrini, fatture e documenti dell'attività", u: "https://gianlucabisesisocialmediamanager.space/digitalizzare-documenti-attivita.html" },
    { t: "Come creare un database clienti semplice con un foglio di calcolo", u: "https://gianlucabisesisocialmediamanager.space/database-clienti-semplice-foglio-calcolo.html" },
    { t: "Stampare locandine e avvisi dal PC: formati ed errori da evitare", u: "https://gianlucabisesisocialmediamanager.space/stampare-locandine-avvisi-formati.html" }
  ],
  soglia: 80,
  domande: [
    { q: "Qual è un buon nome per un file importante?", opzioni: ["documento1.docx", "Fattura_Fornitore_Rossi_2026-03.pdf: nome chiaro, con data", "asdf.pdf"], corretta: 1, perche: "Un nome che dice cosa contiene e di quando è fa ritrovare il file al volo, anche dopo anni." },
    { q: "A cosa serve organizzare i file in cartelle per anno e argomento?", opzioni: ["A occupare più spazio", "A ritrovarli subito e a non creare doppioni confusi", "A nasconderli agli altri"], corretta: 1, perche: "Un archivio con una logica semplice (anno → argomento) fa risparmiare tempo ogni giorno." },
    { q: "Con Google Drive puoi:", opzioni: ["Conservare file online e condividerli con un collegamento", "Stampare senza stampante", "Aumentare la memoria del telefono"], corretta: 0, perche: "Drive conserva i file in rete e li condivide con chi vuoi tu, tramite un semplice link." },
    { q: "Per scansionare bene un documento con il telefono conviene:", opzioni: ["Fotografarlo al buio e di traverso", "Appoggiarlo su un fondo in contrasto, con buona luce e telefono dritto sopra", "Usare sempre il flash da vicino"], corretta: 1, perche: "Luce buona, documento piatto e inquadratura dritta: il PDF esce pulito e leggibile." },
    { q: "Perché digitalizzare scontrini e fatture?", opzioni: ["Perché la carta sbiadisce e si perde: la copia digitale resta e si ritrova con una ricerca", "Perché è obbligatorio buttarli dopo un mese", "Perché occupano meno spazio in casa e basta"], corretta: 0, perche: "La carta si rovina e si smarrisce; la scansione resta leggibile e si cerca in un attimo." },
    { q: "Un foglio di calcolo per l'elenco clienti deve avere soprattutto:", opzioni: ["Colori diversi per ogni riga", "Colonne chiare (nome, telefono, note) e una riga per cliente", "Solo il totale finale"], corretta: 1, perche: "Colonne ordinate e una riga per cliente: così l'elenco si cerca, si filtra e si aggiorna senza errori." },
    { q: "La regola d'oro delle copie di sicurezza è:", opzioni: ["Una copia sola basta sempre", "Almeno due copie, in posti diversi", "Copiare i file una volta all'anno"], corretta: 1, perche: "Due copie in posti diversi (per esempio PC e cloud) proteggono da guasti, furti e cancellazioni per sbaglio." },
    { q: "Devi inviare un documento importante a un cliente. Il formato più comodo è:", opzioni: ["Una foto sfocata del foglio", "Il PDF: si legge uguale su ogni dispositivo", "Un file di testo senza formattazione"], corretta: 1, perche: "Il PDF mantiene aspetto e contenuti su telefono, computer e in stampa." },
    { q: "Se cancelli un file per sbaglio su Windows, prima di disperare controlli:", opzioni: ["Il Cestino: spesso il file è lì e si ripristina con un clic", "La stampante", "La cartella della posta indesiderata"], corretta: 0, perche: "I file cancellati finiscono nel Cestino e si possono ripristinare finché non viene svuotato." },
    { q: "Per stampare una locandina leggibile da lontano servono:", opzioni: ["Caratteri piccoli e tante informazioni", "Titolo grande, poche parole e contrasto forte", "Solo immagini senza testo"], corretta: 1, perche: "Da lontano si legge solo ciò che è grande e contrastato: poche parole, scelte bene." }
  ]
},
{
  id: "smartphone-facile", area: "informatica-pc", stato: "attivo",
  titolo: "Smartphone facile",
  livello: "Base",
  descrizione: "Il telefono senza segreti: spazio che non basta mai, aggiornamenti, firme sui documenti, protezione in caso di furto e le funzioni utili che quasi nessuno usa. Guide chiare, pensate anche per chi ha poca dimestichezza.",
  lezioni: [
    { t: "Come liberare spazio sul telefono senza perdere foto e video", u: "https://gianlucabisesisocialmediamanager.space/liberare-spazio-telefono.html" },
    { t: "Aggiornamenti del telefono e delle app: perché farli e quando rimandarli", u: "https://gianlucabisesisocialmediamanager.space/aggiornamenti-telefono-app-quando-farli.html" },
    { t: "Firmare i documenti dal telefono: le soluzioni gratuite", u: "https://gianlucabisesisocialmediamanager.space/firmare-documenti-da-telefono.html" },
    { t: "Come registrare lo schermo del telefono per spiegare un servizio ai clienti", u: "https://gianlucabisesisocialmediamanager.space/registrare-schermo-telefono-spiegare-servizio.html" },
    { t: "Come proteggere il telefono del negozio da furto e smarrimento dei dati", u: "https://gianlucabisesisocialmediamanager.space/proteggere-telefono-negozio-furto-dati.html" },
    { t: "Stampare dal telefono in negozio: soluzioni semplici per etichette e avvisi", u: "https://gianlucabisesisocialmediamanager.space/stampare-da-telefono-negozio.html" }
  ],
  soglia: 80,
  domande: [
    { q: "Cosa occupa di solito più spazio sul telefono?", opzioni: ["Le foto e i video", "La rubrica dei contatti", "L'orologio"], corretta: 0, perche: "Foto e video, soprattutto quelli ricevuti nelle chat, sono quasi sempre i più pesanti." },
    { q: "Prima di cancellare foto per liberare spazio devi:", opzioni: ["Scegliere quelle brutte a caso", "Averne una copia di sicurezza (cloud o computer)", "Chiedere il permesso al negozio dove hai comprato il telefono"], corretta: 1, perche: "Senza una copia di riserva, cancellare significa perdere i ricordi per sempre." },
    { q: "Il blocco schermo con impronta, volto o codice serve a:", opzioni: ["Far accendere il telefono più in fretta", "Proteggere foto, messaggi e conti se il telefono finisce in mani sbagliate", "Risparmiare batteria"], corretta: 1, perche: "È la prima difesa: senza blocco, chi trova il telefono entra in tutto." },
    { q: "Firmare un documento dal telefono è possibile?", opzioni: ["No, serve sempre carta e penna", "Sì, con le funzioni gratuite di firma sui documenti digitali", "Solo con un telefono costoso"], corretta: 1, perche: "Molte app gratuite permettono di firmare PDF direttamente sullo schermo." },
    { q: "Registrare lo schermo del telefono è utile per:", opzioni: ["Mostrare a qualcuno, passo passo, come si fa una cosa", "Ascoltare musica senza cuffie", "Aumentare la memoria"], corretta: 0, perche: "Il video dello schermo spiega meglio di mille parole: perfetto per aiutare clienti e familiari." },
    { q: "Se il telefono viene rubato, la prima cosa da fare è:", opzioni: ["Aspettare che lo riportino", "Bloccarlo e localizzarlo con le funzioni dell'account, poi fare denuncia", "Cambiare numero e dimenticarsene"], corretta: 1, perche: "Blocco e localizzazione da remoto proteggono i dati; la denuncia serve per ogni pratica successiva." },
    { q: "Gli aggiornamenti delle app conviene farli:", opzioni: ["Mai, funzionano meglio vecchie", "Regolarmente: correggono errori e problemi di sicurezza", "Solo quando cambia il telefono"], corretta: 1, perche: "App aggiornate = meno blocchi e meno rischi di sicurezza." },
    { q: "Per stampare una foto dal telefono a casa serve:", opzioni: ["Una stampante Wi-Fi o un servizio di stampa online", "Un fax", "Un computer con Windows 95"], corretta: 0, perche: "Con una stampante sulla stessa rete Wi-Fi stampi dal telefono in pochi tocchi." },
    { q: "La luminosità automatica dello schermo:", opzioni: ["Non esiste", "Adatta la luce dello schermo all'ambiente e aiuta occhi e batteria", "Serve solo di notte"], corretta: 1, perche: "Regola la luminosità da sola: meno affaticamento e consumi più bassi." },
    { q: "Un'app che non usi da un anno conviene:", opzioni: ["Tenerla per ricordo", "Disinstallarla: libera spazio e riduce i rischi", "Aprirla ogni tanto senza motivo"], corretta: 1, perche: "Le app inutilizzate occupano spazio e possono raccogliere dati: meglio toglierle." }
  ]
},

// ================= AREA: Social e Marketing =================
{
  id: "facebook-attivita", area: "social-marketing", stato: "attivo",
  titolo: "Facebook per la tua attività",
  livello: "Base",
  descrizione: "La Pagina Facebook fatta come si deve: apertura, impostazioni, inviti, contenuti e soprattutto sicurezza, per non perdere mai il controllo dello strumento che porta clienti ogni giorno.",
  lezioni: [
    { t: "Come aprire una Pagina Facebook aziendale e impostarla bene", u: "https://gianlucabisesisocialmediamanager.space/aprire-pagina-facebook-aziendale.html" },
    { t: "Pagina Facebook o profilo personale: cosa usare per l'attività", u: "https://gianlucabisesisocialmediamanager.space/pagina-facebook-o-profilo.html" },
    { t: "Invitare gli amici a seguire la Pagina Facebook dell'attività", u: "https://gianlucabisesisocialmediamanager.space/invitare-amici-pagina-facebook.html" },
    { t: "Come riconoscere le truffe via email e i finti messaggi di Facebook", u: "https://gianlucabisesisocialmediamanager.space/truffe-email-finti-messaggi-facebook.html" },
    { t: "Pagina Facebook hackerata o amministratore perso: cosa fare subito", u: "https://gianlucabisesisocialmediamanager.space/pagina-facebook-hackerata.html" },
    { t: "Ho dimenticato la password di Facebook: come recuperarla in sicurezza", u: "https://gianlucabisesisocialmediamanager.space/password-facebook-dimenticata.html" }
  ],
  soglia: 80,
  domande: [
    { q: "Per un'attività, su Facebook è meglio usare:", opzioni: ["Il profilo personale di un parente", "Una Pagina aziendale: ha statistiche, pulsanti di contatto e gestione in più persone", "Un gruppo chiuso senza nome"], corretta: 1, perche: "La Pagina è lo strumento pensato per le attività: contatti, statistiche, recensioni e collaboratori." },
    { q: "Appena aperta la Pagina, le prime cose da completare sono:", opzioni: ["Foto profilo e copertina, descrizione, orari e pulsanti di contatto", "Solo il primo post", "L'elenco dei concorrenti"], corretta: 0, perche: "Una Pagina completa e riconoscibile dà fiducia a chi la visita per la prima volta." },
    { q: "Invitare gli amici a seguire la Pagina serve a:", opzioni: ["Niente, è vietato", "Far crescere le prime persone che vedono e condividono i contenuti", "Avere più amici sul profilo"], corretta: 1, perche: "I primi follower sono la base: vedono i post e li fanno girare tra i loro contatti." },
    { q: "Arriva un messaggio: «La tua Pagina sarà chiusa, clicca qui e inserisci la password». È:", opzioni: ["Un avviso vero di Facebook", "Una truffa: Facebook non chiede la password dai messaggi", "Un messaggio da inoltrare a tutti"], corretta: 1, perche: "È il phishing più diffuso: mai inserire password da collegamenti ricevuti nei messaggi." },
    { q: "Se perdi l'accesso da amministratore alla Pagina, la cosa più importante è:", opzioni: ["Aprire subito dieci profili nuovi", "Agire in fretta con i documenti dell'attività e non cedere mai le credenziali a sconosciuti", "Pagare chiunque prometta di recuperarla in un'ora"], corretta: 1, perche: "Servono prove e canali ufficiali; chi chiede soldi o password promettendo miracoli è quasi sempre una truffa." },
    { q: "Hai dimenticato la password di Facebook. La strada giusta è:", opzioni: ["Chiederla in un gruppo", "Usare il recupero ufficiale con email o telefono collegati all'account", "Creare un account con lo stesso nome"], corretta: 1, perche: "Il recupero ufficiale verifica che sei tu e ti fa impostare una password nuova in sicurezza." },
    { q: "Sulla Pagina è buona abitudine pubblicare:", opzioni: ["Solo quando capita, una volta ogni tanto", "Con regolarità: servizi, lavori fatti, offerte e vita dell'attività", "Solo gli auguri di Natale"], corretta: 1, perche: "La costanza tiene la Pagina viva e ricorda ai clienti che esisti." },
    { q: "I pulsanti di contatto della Pagina (chiamata, WhatsApp, indicazioni) servono a:", opzioni: ["Decorazione", "Far contattare l'attività in un tocco, senza cercare il numero in giro", "Nascondere l'indirizzo"], corretta: 1, perche: "Meno passaggi tra il cliente e il contatto = più richieste vere." },
    { q: "Chi deve essere amministratore della Pagina?", opzioni: ["Un cliente fidato", "Solo persone dell'attività di cui ti fidi, con account protetti", "Chiunque chieda di aiutare"], corretta: 1, perche: "L'amministratore controlla tutto: va dato solo a persone fidate e con account protetti da verifica in due passaggi." },
    { q: "Un post con la foto di un lavoro appena finito funziona perché:", opzioni: ["È una prova concreta di quello che sai fare", "Le foto portano sempre fortuna", "Facebook lo mostra a tutto il mondo gratis"], corretta: 0, perche: "I lavori veri, fotografati bene, convincono più di qualsiasi slogan." }
  ]
},
{
  id: "instagram-clienti", area: "social-marketing", stato: "attivo",
  titolo: "Instagram che porta clienti",
  livello: "Base",
  descrizione: "Profilo aziendale, bio che si capisce, feed ordinato e storie in evidenza: il percorso per trasformare Instagram da vetrina trascurata a strumento che fa squillare il telefono.",
  lezioni: [
    { t: "Come creare un profilo Instagram aziendale da zero", u: "https://gianlucabisesisocialmediamanager.space/creare-profilo-instagram-aziendale-da-zero.html" },
    { t: "Bio Instagram per attività locali: cosa scrivere in quattro righe", u: "https://gianlucabisesisocialmediamanager.space/bio-instagram-attivita-locali.html" },
    { t: "Passare al profilo professionale Instagram: cosa cambia davvero", u: "https://gianlucabisesisocialmediamanager.space/passare-profilo-professionale-instagram.html" },
    { t: "Come organizzare le foto di Instagram in un feed coerente per negozi", u: "https://gianlucabisesisocialmediamanager.space/feed-instagram-coerente-negozi.html" },
    { t: "Storie in evidenza Instagram: servizi e prezzi sempre visibili", u: "https://gianlucabisesisocialmediamanager.space/storie-in-evidenza-instagram-servizi-prezzi.html" },
    { t: "Recuperare un account Instagram bloccato: i passaggi che funzionano", u: "https://gianlucabisesisocialmediamanager.space/recuperare-account-instagram-bloccato.html" }
  ],
  soglia: 80,
  domande: [
    { q: "Nella bio di Instagram di un'attività devono stare, in poche righe:", opzioni: ["Citazioni famose", "Cosa fai, per chi, dove sei e come contattarti", "Solo emoticon"], corretta: 1, perche: "Chi arriva sul profilo deve capire in tre secondi se sei la persona giusta per lui." },
    { q: "Il profilo professionale (azienda o creator) rispetto a quello personale offre:", opzioni: ["Statistiche, pulsanti di contatto e strumenti per le inserzioni", "Più filtri per le foto", "La spunta blu automatica"], corretta: 0, perche: "È la modalità pensata per chi lavora: dati, contatti e pubblicità." },
    { q: "Un feed «coerente» significa:", opzioni: ["Pubblicare solo foto in bianco e nero", "Foto con uno stile riconoscibile e colori che si richiamano", "Caricare dieci foto al giorno"], corretta: 1, perche: "Uno stile costante rende il profilo riconoscibile e più professionale a colpo d'occhio." },
    { q: "Le storie in evidenza servono a:", opzioni: ["Nascondere le storie vecchie", "Tenere sempre visibili servizi, prezzi e informazioni utili, divisi per argomento", "Aumentare i follower da sole"], corretta: 1, perche: "Sono le «cartelle» del profilo: chi arriva trova subito quello che cerca." },
    { q: "Se Instagram blocca l'account, la prima cosa da fare è:", opzioni: ["Creare subito un profilo con un nome strano", "Seguire la procedura ufficiale di ricorso e mettere in sicurezza email e password", "Pagare un sedicente esperto trovato nei commenti"], corretta: 1, perche: "Ricorso ufficiale e account messi in sicurezza: il resto sono quasi sempre truffe." },
    { q: "Le foto dei prodotti e dei lavori funzionano meglio se:", opzioni: ["Scattate con buona luce e inquadratura pulita", "Scattate al buio con il flash", "Sempre con lo stesso filtro pesante"], corretta: 0, perche: "Luce naturale e sfondo pulito: la qualità si vede e dà fiducia." },
    { q: "Nei post di un'attività locale è importante indicare:", opzioni: ["Solo il prezzo più basso", "Il luogo e i servizi offerti, con parole che i clienti cercano", "Il nome dei concorrenti"], corretta: 1, perche: "Chi cerca un servizio nella tua zona deve capire subito dove sei e cosa fai." },
    { q: "Rispondere ai messaggi e ai commenti su Instagram:", opzioni: ["È tempo perso", "Fa parte del lavoro: risposte rapide e gentili portano richieste e clienti", "Va fatto solo una volta al mese"], corretta: 1, perche: "Molte richieste nascono proprio dai messaggi: rispondere bene e in fretta fa la differenza." },
    { q: "Gli hashtag nei post servono a:", opzioni: ["Rendere il testo più lungo", "Aiutare chi cerca argomenti e luoghi a trovare i tuoi contenuti, senza esagerare", "Sostituire la descrizione"], corretta: 1, perche: "Pochi hashtag mirati su tema e territorio aiutano la scoperta del profilo." },
    { q: "La foto profilo di un'attività dovrebbe essere:", opzioni: ["Il logo o una foto chiara e riconoscibile anche in piccolo", "Una foto di gruppo sfocata", "Un paesaggio qualsiasi"], corretta: 0, perche: "Si vede in formato minuscolo: deve riconoscersi al primo sguardo." }
  ]
},
{
  id: "scheda-google-recensioni", area: "social-marketing", stato: "attivo",
  titolo: "La tua scheda Google e le recensioni",
  livello: "Intermedio",
  descrizione: "La scheda Google è la vetrina che i clienti guardano per prima: crearla, compilarla bene, riempirla di foto e far crescere recensioni vere, rispondendo nel modo giusto anche a quelle negative.",
  lezioni: [
    { t: "Google Business Profile: come crearlo e compilarlo bene, passo passo", u: "https://gianlucabisesisocialmediamanager.space/google-business-profile-guida.html" },
    { t: "Come aggiungere servizi e prodotti alla scheda Google Business Profile", u: "https://gianlucabisesisocialmediamanager.space/aggiungere-servizi-prodotti-scheda-google.html" },
    { t: "Foto sulla scheda Google: quante caricarne e quali funzionano di più", u: "https://gianlucabisesisocialmediamanager.space/foto-scheda-google-quante-quali.html" },
    { t: "Chiedere recensioni Google ai clienti: il momento e le parole giuste", u: "https://gianlucabisesisocialmediamanager.space/chiedere-recensioni-google.html" },
    { t: "Rispondere alle recensioni negative senza rovinare l'immagine", u: "https://gianlucabisesisocialmediamanager.space/rispondere-recensioni-negative.html" },
    { t: "Come segnalare una recensione falsa o offensiva su Google", u: "https://gianlucabisesisocialmediamanager.space/segnalare-recensione-falsa-google.html" }
  ],
  soglia: 80,
  domande: [
    { q: "La scheda Google (Business Profile) serve soprattutto a:", opzioni: ["Avere un sito in più", "Comparire su Google e sulle Mappe con orari, foto, contatti e recensioni quando i clienti cercano", "Sostituire la Pagina Facebook"], corretta: 1, perche: "È la prima cosa che vedono i clienti che cercano un'attività nella zona." },
    { q: "Nome, indirizzo e orari sulla scheda devono essere:", opzioni: ["Inventati ma accattivanti", "Esatti e uguali a quelli di sito e social", "Aggiornati solo a Natale"], corretta: 1, perche: "Dati diversi in giro confondono clienti e Google, e costano telefonate e visite." },
    { q: "Aggiungere servizi e prodotti alla scheda aiuta perché:", opzioni: ["I clienti vedono subito cosa offri, anche con i prezzi dove ha senso", "Google regala pubblicità", "La scheda diventa più colorata"], corretta: 0, perche: "Chi cerca un servizio specifico trova subito la risposta nella tua scheda." },
    { q: "Le foto sulla scheda Google:", opzioni: ["Non servono, basta il nome", "Aumentano fiducia e contatti: locali, lavori e squadra, aggiornate nel tempo", "Devono essere solo foto di repertorio"], corretta: 1, perche: "Le foto vere e recenti fanno capire com'è l'attività prima ancora di entrarci." },
    { q: "Il momento migliore per chiedere una recensione è:", opzioni: ["A freddo, mesi dopo", "Subito dopo un lavoro ben riuscito, con un messaggio gentile e il collegamento diretto", "Mai: è vietato chiederle"], corretta: 1, perche: "Chiederle è lecito: conta il momento giusto e rendere tutto facilissimo per il cliente." },
    { q: "È consentito comprare recensioni positive o farle scrivere a chi non è cliente?", opzioni: ["Sì, lo fanno tutti", "No: sono false, violano le regole e se scoperte danneggiano l'attività", "Solo se sono a 5 stelle"], corretta: 1, perche: "Le recensioni devono essere vere: quelle false si riconoscono e costano care." },
    { q: "Davanti a una recensione negativa vera, la risposta migliore è:", opzioni: ["Ignorarla per sempre", "Rispondere con calma, ringraziare, spiegare e invitare a parlarne in privato", "Rispondere con insulti e accuse"], corretta: 1, perche: "Una risposta serena e professionale convince chi legge più della recensione stessa." },
    { q: "Una recensione è chiaramente falsa o offensiva. Cosa puoi fare?", opzioni: ["Segnalarla a Google con la procedura apposita, spiegando perché viola le regole", "Scrivere dieci recensioni false per compensare", "Chiudere la scheda"], corretta: 0, perche: "La segnalazione è lo strumento ufficiale: Google valuta e, se viola le regole, la rimuove." },
    { q: "Gli orari speciali per feste e chiusure straordinarie vanno:", opzioni: ["Comunicati solo a voce", "Aggiornati sulla scheda, sul sito e sui social", "Lasciati com'erano l'anno scorso"], corretta: 1, perche: "Orari sbagliati = clienti che trovano chiuso e non tornano: aggiornare ovunque è fondamentale." },
    { q: "Le statistiche della scheda Google ti dicono:", opzioni: ["I pensieri dei clienti", "Quante persone ti hanno visto, cercato e contattato da lì", "I guadagni dei concorrenti"], corretta: 1, perche: "Sono numeri veri sull'interesse dei clienti: utili per capire cosa funziona." }
  ]
}
,

// ================= AREA: Patente B =================
{
  id: "teoria-patente-b", area: "patente", stato: "attivo",
  titolo: "Teoria Patente B: il percorso completo",
  livello: "Base",
  descrizione: "Tutti e dodici gli argomenti della teoria della patente B, con le nostre domande di allenamento Vero/Falso e le spiegazioni: le lezioni ti portano sul sito Quiz Patente B, argomento per argomento, e l'esame finale qui sotto pesca quindici domande dalla stessa banca. Sono domande di allenamento scritte da noi sul Codice della Strada: non sono i quiz ministeriali ufficiali.",
  lezioni: [
    { t: "Argomento 1 — Definizioni e strada: allenamento Vero/Falso", u: "https://vetrinaoccasioni.site/quiz-patente/" },
    { t: "Argomento 2 — Segnali di pericolo: allenamento Vero/Falso", u: "https://vetrinaoccasioni.site/quiz-patente/" },
    { t: "Argomento 3 — Segnali di divieto: allenamento Vero/Falso", u: "https://vetrinaoccasioni.site/quiz-patente/" },
    { t: "Argomento 4 — Segnali di obbligo: allenamento Vero/Falso", u: "https://vetrinaoccasioni.site/quiz-patente/" },
    { t: "Argomento 5 — Precedenza: allenamento Vero/Falso", u: "https://vetrinaoccasioni.site/quiz-patente/" },
    { t: "Argomento 6 — Velocità e distanza di sicurezza: allenamento Vero/Falso", u: "https://vetrinaoccasioni.site/quiz-patente/" },
    { t: "Argomento 7 — Sorpasso, svolta e cambio corsia: allenamento Vero/Falso", u: "https://vetrinaoccasioni.site/quiz-patente/" },
    { t: "Argomento 8 — Fermata, sosta e parcheggio: allenamento Vero/Falso", u: "https://vetrinaoccasioni.site/quiz-patente/" },
    { t: "Argomento 9 — Patente, documenti e revisione: allenamento Vero/Falso", u: "https://vetrinaoccasioni.site/quiz-patente/" },
    { t: "Argomento 10 — Sicurezza, cinture e primo soccorso: allenamento Vero/Falso", u: "https://vetrinaoccasioni.site/quiz-patente/" },
    { t: "Argomento 11 — Ambiente e guida ecologica: allenamento Vero/Falso", u: "https://vetrinaoccasioni.site/quiz-patente/" },
    { t: "Argomento 12 — Comportamenti, alcol e sanzioni: allenamento Vero/Falso", u: "https://vetrinaoccasioni.site/quiz-patente/" },
    { t: "Le affermazioni vere: l'elenco di studio da ripassare e stampare", u: "https://vetrinaoccasioni.site/quiz-patente/affermazioni.html" }
  ],
  soglia: 80,
  domande: [
    { q: "La strada è l'area aperta alla circolazione di pedoni, veicoli e animali", opzioni: ["Vero", "Falso"], corretta: 0, perche: "È la definizione base del Codice: la strada serve alla circolazione di tutti e tre." },
    { q: "I segnali di pericolo sono quadrati e hanno il fondo blu", opzioni: ["Vero", "Falso"], corretta: 1, perche: "Quelli quadrati con fondo blu sono segnali di indicazione; il pericolo è triangolare con bordo rosso." },
    { q: "I segnali di divieto hanno, in genere, forma circolare", opzioni: ["Vero", "Falso"], corretta: 0, perche: "Quasi tutti i divieti sono segnali rotondi, spesso con bordo rosso." },
    { q: "I segnali di obbligo hanno forma circolare e fondo blu, con simboli bianchi", opzioni: ["Vero", "Falso"], corretta: 0, perche: "Il fondo blu con pittogramma bianco è il tratto distintivo degli obblighi." },
    { q: "In un incrocio senza segnali, ha la precedenza chi proviene da destra", opzioni: ["Vero", "Falso"], corretta: 0, perche: "È la regola generale della precedenza a destra." },
    { q: "Il veicolo che ha già impegnato l'incrocio può sempre pretendere di passare per primo", opzioni: ["Vero", "Falso"], corretta: 1, perche: "Non esiste un diritto del più veloce o del primo arrivato: valgono segnali, semaforo e precedenza a destra." },
    { q: "Nei centri abitati il limite generale di velocità è di 50 km/h", opzioni: ["Vero", "Falso"], corretta: 0, perche: "Salvo segnali diversi, in città non si superano i 50 km/h." },
    { q: "In autostrada il limite generale è di 130 km/h", opzioni: ["Vero", "Falso"], corretta: 0, perche: "Su alcuni tratti segnalati può essere elevato, ma la regola generale è 130 km/h." },
    { q: "Di norma il sorpasso si esegue a sinistra del veicolo che si vuole superare", opzioni: ["Vero", "Falso"], corretta: 0, perche: "La regola generale è sorpassare a sinistra, salvo eccezioni precise." },
    { q: "La sosta in seconda fila è consentita se si accendono le quattro frecce", opzioni: ["Vero", "Falso"], corretta: 1, perche: "La seconda fila è vietata: le luci di emergenza non rendono lecita una sosta vietata." },
    { q: "Con la patente B si possono guidare autoveicoli fino a 3,5 tonnellate e fino a 9 posti compreso il conducente", opzioni: ["Vero", "Falso"], corretta: 0, perche: "Sono i limiti di massa e di posti della categoria B." },
    { q: "Le cinture di sicurezza sono obbligatorie anche per chi viaggia sui sedili posteriori", opzioni: ["Vero", "Falso"], corretta: 0, perche: "L'obbligo vale per tutti i posti dotati di cinture, davanti e dietro." },
    { q: "L'airbag rende inutile la cintura di sicurezza", opzioni: ["Vero", "Falso"], corretta: 1, perche: "L'airbag funziona bene solo insieme alla cintura: senza, può perfino fare danni." },
    { q: "In discesa conviene mettere il cambio in folle per risparmiare carburante", opzioni: ["Vero", "Falso"], corretta: 1, perche: "In folle si perde il freno motore e il controllo del veicolo: è pericoloso e vietato." },
    { q: "Il limite generale del tasso alcolemico per chi guida è di 0,5 grammi per litro di sangue", opzioni: ["Vero", "Falso"], corretta: 0, perche: "Oltre 0,5 g/l scattano sanzioni pesanti, che crescono con il valore rilevato." }
  ]
},

// ================= AREA: Primi passi online e sicurezza =================
{
  id: "difendersi-truffe-online", area: "sicurezza-online", stato: "attivo",
  titolo: "Difendersi dalle truffe online",
  livello: "Base",
  descrizione: "Email false, SMS che sembrano della banca, telefonate del «tecnico» e messaggi strani su WhatsApp: il corso per riconoscere le trappole più diffuse e sapere esattamente cosa fare (e cosa non fare mai).",
  lezioni: [
    { t: "Riconoscere email e SMS truffa: i segnali che non mentono", u: "https://www.vetrina2027.it/riconoscere-email-sms-truffa.html" },
    { t: "Truffe telefoniche e finta banca: come difendersi dallo spoofing", u: "https://www.vetrina2027.it/truffe-telefoniche-spoofing-banca.html" },
    { t: "Come proteggere l'account WhatsApp Business da truffe e accessi strani", u: "https://gianlucabisesisocialmediamanager.space/proteggere-whatsapp-business-truffe.html" },
    { t: "Come bloccare chiamate spam sul telefono senza perdere clienti", u: "https://gianlucabisesisocialmediamanager.space/bloccare-chiamate-spam-telefono-attivita.html" },
    { t: "Come verificare se il tuo numero di telefono è finito in liste spam", u: "https://gianlucabisesisocialmediamanager.space/verificare-numero-telefono-liste-spam.html" },
    { t: "Telefono perso o rubato: cosa fare subito, in ordine", u: "https://www.vetrina2027.it/telefono-perso-rubato-cosa-fare.html" }
  ],
  soglia: 80,
  domande: [
    { q: "Arriva un SMS: «Il suo conto verrà bloccato, inserisca subito i dati qui». Cosa fai?", opzioni: ["Clicco e inserisco i dati: è urgente", "Non clicco: contatto la banca dai canali ufficiali che conosco", "Rispondo all'SMS chiedendo se è vero"], corretta: 1, perche: "Le banche non chiedono dati da collegamenti negli SMS: è la truffa più classica. Si verifica sempre dai canali ufficiali." },
    { q: "Un'email con un errore di italiano e un indirizzo mittente strano ti chiede la password. È:", opzioni: ["Sicuramente vera, gli errori capitano", "Quasi certamente una truffa: i messaggi veri non chiedono password", "Da inoltrare agli amici per avvisarli"], corretta: 1, perche: "Mittente strano, errori e richiesta di credenziali sono tre campanelli d'allarme insieme." },
    { q: "Ti chiama un «tecnico» che vuole farti installare un programma per «sistemare il computer». Cosa fai?", opzioni: ["Installo: meglio non rischiare", "Riaggancio: nessun tecnico vero chiama così a freddo", "Gli do il codice che mi detta"], corretta: 1, perche: "È la truffa del finto tecnico: chi installa quel programma gli consegna il controllo del computer." },
    { q: "La banca ti chiama e ti chiede il PIN o i codici del conto. La risposta giusta è:", opzioni: ["Darli: è la banca", "Non darli mai: la banca non chiede PIN e codici per telefono", "Darli solo se la voce sembra gentile"], corretta: 1, perche: "PIN e codici sono solo tuoi: chi li chiede per telefono sta truffando, anche se il numero sembra quello della banca." },
    { q: "Che cos'è lo «spoofing» telefonico?", opzioni: ["Un guasto della linea", "La falsificazione del numero chiamante: sembra la banca o un ente, ma è un truffatore", "Un tipo di abbonamento"], corretta: 1, perche: "Il numero sul display può essere falsificato: non è una prova di chi sta chiamando davvero." },
    { q: "Un messaggio WhatsApp da un numero sconosciuto dice: «Ciao mamma, ho rotto il telefono, scrivimi qui e mandami soldi». Cosa fai?", opzioni: ["Mando subito i soldi", "Verifico chiamando il numero vero di mio figlio e non invio nulla prima", "Rispondo chiedendo la password di famiglia… che non esiste"], corretta: 1, perche: "È la truffa del finto familiare: si verifica sempre sul numero conosciuto, mai su quello nuovo." },
    { q: "Per ridurre le chiamate spam puoi:", opzioni: ["Rispondere sempre e litigare", "Bloccare i numeri molesti e usare le funzioni anti-spam del telefono", "Cambiare telefono ogni mese"], corretta: 1, perche: "Blocchi e filtri anti-spam riducono molto le chiamate indesiderate senza perdere quelle vere." },
    { q: "Hai cliccato un collegamento sospetto e inserito i dati della carta. La prima cosa da fare è:", opzioni: ["Aspettare e vedere", "Bloccare subito la carta e avvisare la banca", "Cancellare la cronologia del telefono"], corretta: 1, perche: "Bloccare la carta in fretta limita i danni: ogni minuto conta." },
    { q: "I codici che la banca invia via SMS per confermare un'operazione vanno:", opzioni: ["Dettati a chi li chiede per telefono, se insiste", "Usati solo da te, nelle operazioni che hai avviato tu", "Salvati nelle note del telefono"], corretta: 1, perche: "Chi te li chiede vuole autorizzare operazioni sue: non vanno mai condivisi con nessuno." },
    { q: "Un'offerta online è troppo bella per essere vera e chiede pagamento anticipato con metodi non tracciabili. Probabilmente è:", opzioni: ["Un affare da non perdere", "Una truffa: prezzi impossibili e pagamenti non tracciabili sono i suoi segnali", "Un errore del sito da sfruttare"], corretta: 1, perche: "Prezzo assurdo + pagamento non tracciabile = combinazione tipica delle truffe di vendita." }
  ]
},
{
  id: "password-account-sicuro", area: "sicurezza-online", stato: "attivo",
  titolo: "Password e account al sicuro",
  livello: "Base",
  descrizione: "Password forti senza post-it, gestore delle password, verifica in due passaggi e recupero degli account: le quattro difese che proteggono email, social e conti, spiegate una per una.",
  lezioni: [
    { t: "Come creare password sicure e ricordarle senza post-it", u: "https://gianlucabisesisocialmediamanager.space/password-sicure-senza-post-it.html" },
    { t: "Password manager: quale scegliere e come iniziare", u: "https://gianlucabisesisocialmediamanager.space/password-manager-titolari-iniziare.html" },
    { t: "Autenticazione a due fattori: come proteggere Facebook, Instagram e Google", u: "https://gianlucabisesisocialmediamanager.space/autenticazione-due-fattori-proteggere-account.html" },
    { t: "Verifica in due passaggi: proteggere gli account in dieci minuti", u: "https://www.vetrina2027.it/verifica-due-passaggi-proteggere-account.html" },
    { t: "Recuperare un account hackerato di email e social: cosa fare", u: "https://www.vetrina2027.it/recuperare-account-hackerato-email-social.html" },
    { t: "Privacy sui social: chi vede post, foto e storie", u: "https://www.vetrina2027.it/privacy-social-chi-vede-post-foto-storie.html" }
  ],
  soglia: 80,
  domande: [
    { q: "Quale di queste è una password più sicura?", opzioni: ["mario1980", "La data di nascita", "Una frase lunga con parole, numeri e un simbolo, diversa per ogni account"], corretta: 2, perche: "Lunghezza e unicità contano più di tutto: le frasi-password sono forti e si ricordano meglio." },
    { q: "Usare la stessa password per email, Facebook e banca è:", opzioni: ["Comodo e sicuro", "Pericoloso: se la scoprono da una parte, entrano dappertutto", "Consigliato dagli esperti"], corretta: 1, perche: "È l'errore più grave: una password rubata apre tutti gli account che la condividono." },
    { q: "Un gestore di password (password manager) serve a:", opzioni: ["Conservare tutte le password in una cassaforte protetta da un'unica password principale", "Scrivere le password su un quaderno più bello", "Entrare nei conti degli altri"], corretta: 0, perche: "Ricordi una sola password forte e il gestore custodisce tutte le altre, diverse per ogni sito." },
    { q: "La verifica in due passaggi aggiunge:", opzioni: ["Un secondo controllo (codice o conferma) oltre alla password, quando accedi", "Una seconda password uguale alla prima", "Un costo mensile obbligatorio"], corretta: 0, perche: "Anche con la password rubata, senza il secondo passaggio il ladro resta fuori." },
    { q: "Dove è meglio ricevere i codici della verifica in due passaggi?", opzioni: ["Sull'email di un amico", "Su un'app di autenticazione o sul proprio telefono", "Su un foglio fotografato e condiviso"], corretta: 1, perche: "I codici devono arrivare a te e solo a te, sul tuo dispositivo." },
    { q: "Scopri che qualcuno è entrato nel tuo account email. Le prime mosse sono:", opzioni: ["Cambiare subito la password, attivare la verifica in due passaggi e controllare gli altri account collegati", "Non fare nulla e sperare", "Cancellare tutte le email"], corretta: 0, perche: "Password nuova, doppio passaggio e controllo degli account collegati: così si chiude la falla." },
    { q: "Le domande di sicurezza tipo «nome del primo cane» sono deboli perché:", opzioni: ["I cani non hanno nome", "Le risposte spesso si indovinano dai social", "Sono troppo lunghe"], corretta: 1, perche: "Compleanni, nomi di familiari e animali sono pubblici: meglio risposte non rintracciabili o codici di recupero conservati bene." },
    { q: "Sui social, controllare «chi può vedere i miei post» serve a:", opzioni: ["Decidere tu il pubblico di foto e informazioni personali", "Avere più mi piace", "Nascondersi dagli amici"], corretta: 0, perche: "Impostare il pubblico giusto evita che estranei raccolgano dati utili per truffe e furti d'identità." },
    { q: "Un'email dice che il tuo account verrà chiuso e ti chiede di «confermare la password» da un link. È:", opzioni: ["Un servizio utile", "Phishing: le password non si confermano dai link delle email", "Un controllo di routine"], corretta: 1, perche: "Nessun servizio serio chiede la password da un collegamento in un'email di allarme." },
    { q: "I codici di recupero della verifica in due passaggi vanno conservati:", opzioni: ["In un posto sicuro e privato, non visibile ad altri", "Come foto profilo", "Non servono mai, si buttano"], corretta: 0, perche: "Se perdi il telefono, quei codici sono la chiave di riserva per rientrare nei tuoi account." }
  ]
},
{
  id: "spid-servizi-online-pa", area: "sicurezza-online", stato: "attivo",
  titolo: "SPID e i servizi online della PA",
  livello: "Base",
  descrizione: "L'identità digitale senza più code agli sportelli: SPID passo passo, la PEC, le prenotazioni di visite e documenti e i servizi utili del Comune e della sanità, con le cautele giuste.",
  lezioni: [
    { t: "SPID: come richiederlo e attivarlo, spiegato semplice", u: "https://www.vetrina2027.it/spid-come-richiederlo-attivarlo.html" },
    { t: "PEC: cos'è, a cosa serve e come si apre", u: "https://www.vetrina2027.it/pec-cosa-e-come-si-apre.html" },
    { t: "Prenotare visite mediche online senza fare la fila", u: "https://www.vetrina2027.it/prenotare-visite-mediche-online.html" },
    { t: "Prenotare passaporto e carta d'identità online", u: "https://www.vetrina2027.it/prenotare-passaporto-carta-identita-online.html" },
    { t: "Punti patente e scadenze dell'auto: controllarli online", u: "https://www.vetrina2027.it/punti-patente-scadenze-auto-online.html" },
    { t: "QR code: leggerli, crearli e usarli in sicurezza", u: "https://www.vetrina2027.it/qr-code-leggerli-crearli-sicurezza.html" }
  ],
  soglia: 80,
  domande: [
    { q: "Lo SPID è:", opzioni: ["Un tipo di carta di credito", "L'identità digitale per entrare nei servizi online della Pubblica Amministrazione", "Un programma per il computer"], corretta: 1, perche: "Con SPID (o CIE) accedi a INPS, Agenzia delle Entrate, sanità e Comune con un unico accesso." },
    { q: "Per attivare lo SPID servono in genere:", opzioni: ["Documento d'identità, tessera sanitaria, email e numero di telefono personale", "Solo il codice fiscale di un parente", "Un conto in banca estero"], corretta: 0, perche: "Sono i dati che permettono di verificare che sei davvero tu." },
    { q: "Le credenziali SPID vanno:", opzioni: ["Condivise con chi ci aiuta, tanto sono gentili", "Tenute personali e mai date ad altri", "Scritte sulla tessera sanitaria"], corretta: 1, perche: "Lo SPID è la tua firma digitale: chi lo usa agisce a nome tuo." },
    { q: "La PEC rispetto all'email normale ha in più:", opzioni: ["I colori più belli", "Il valore legale di una raccomandata con ricevuta di ritorno", "La posta illimitata gratis per sempre"], corretta: 1, perche: "Invio e consegna della PEC sono certificati: è lo strumento per comunicazioni ufficiali." },
    { q: "Per prenotare una visita medica online in genere usi:", opzioni: ["Il portale della sanità della tua Regione o il CUP, accedendo con SPID o CIE", "Un gruppo Facebook", "Un'app di giochi"], corretta: 0, perche: "Portali regionali e CUP online permettono di prenotare e spostare le visite da casa." },
    { q: "L'appuntamento per il passaporto si prende:", opzioni: ["Presentandosi all'alba in questura e sperando", "Online, sul portale dedicato, scegliendo giorno e ora", "Telefonando a un numero trovato su un volantino"], corretta: 1, perche: "La prenotazione online dell'agenda passaporti evita code e viaggi a vuoto." },
    { q: "I punti della patente si possono controllare:", opzioni: ["Solo chiedendo a un amico vigile", "Online sul Portale dell'Automobilista e con l'app iPatente", "Non si possono controllare"], corretta: 1, perche: "Sono servizi gratuiti e ufficiali: bastano le credenziali dell'intestatario." },
    { q: "Un QR code trovato su un volantino o un adesivo va trattato:", opzioni: ["Come un collegamento qualsiasi: prima di inserire dati o pagare, controlla dove porta", "Come sempre sicuro: è solo un quadrato", "Fotografandolo e inviandolo a tutti"], corretta: 0, perche: "Anche i QR possono portare a pagine false: la cautela è la stessa dei link." },
    { q: "La Carta d'Identità Elettronica (CIE) può servire anche a:", opzioni: ["Pagare il parcheggio", "Accedere ai servizi online della PA, come alternativa allo SPID", "Guardare la televisione"], corretta: 1, perche: "Con PIN e app dedicata, la CIE è una chiave di accesso ai servizi pubblici online." },
    { q: "Se un sito «della PA» ti chiede un pagamento urgente per sbloccare una pratica, prima di pagare:", opzioni: ["Paghi subito per non perdere il posto", "Verifichi sul sito ufficiale dell'ente, digitando tu l'indirizzo", "Paghi con una ricarica telefonica"], corretta: 1, perche: "Esistono siti falsi che imitano quelli pubblici: l'indirizzo va controllato sempre a mano." }
  ]
}
,

// ================= Corsi di lancio aggiuntivi =================
{
  id: "email-senza-pensieri", area: "informatica-pc", stato: "attivo",
  titolo: "Email senza pensieri",
  livello: "Base",
  descrizione: "La posta elettronica fatta bene: casella ordinata che non si blocca, firma professionale, messaggi che non finiscono nello spam e un indirizzo col tuo dominio che fa subito un'altra impressione.",
  lezioni: [
    { t: "Email professionale con il tuo dominio: perché non usare Gmail o Libero per lavoro", u: "https://gianlucabisesisocialmediamanager.space/email-professionale-dominio.html" },
    { t: "Firma email professionale: cosa mettere sotto ogni messaggio di lavoro", u: "https://gianlucabisesisocialmediamanager.space/firma-email-professionale-cosa-mettere.html" },
    { t: "Email che finiscono in spam: cause e controlli per le attività", u: "https://gianlucabisesisocialmediamanager.space/email-finiscono-in-spam-cause.html" },
    { t: "Email piena o bloccata: come liberarla e non perdere messaggi dei clienti", u: "https://gianlucabisesisocialmediamanager.space/email-piena-bloccata-liberarla.html" },
    { t: "Come rifare il sito senza perdere email, dominio e posizioni su Google", u: "https://gianlucabisesisocialmediamanager.space/rifare-sito-senza-perdere-dominio-email-google.html" }
  ],
  soglia: 80,
  domande: [
    { q: "Un indirizzo email col dominio della tua attività (per esempio nome@tuonegozio.it) rispetto a uno gratuito generico:", opzioni: ["Non cambia nulla", "Dà un'immagine più professionale e resta tuo anche se cambi fornitore del sito", "Costa sempre centinaia di euro"], corretta: 1, perche: "È il tuo biglietto da visita in ogni messaggio: serio, riconoscibile e indipendente." },
    { q: "Nella firma email professionale è utile mettere:", opzioni: ["Nome, ruolo, attività, telefono e sito: i modi per ricontattarti", "La foto delle vacanze", "Una catena di sant'Antonio"], corretta: 0, perche: "La firma chiude ogni messaggio con i tuoi contatti: chi legge sa subito come raggiungerti." },
    { q: "Le tue email finiscono spesso nello spam dei clienti. Una causa frequente è:", opzioni: ["Scrivere in italiano", "Oggetto tutto in maiuscolo, troppi link e parole da «vendita aggressiva»", "Inviare al mattino"], corretta: 1, perche: "I filtri antispam penalizzano oggetti urlati e messaggi pieni di link e promesse esagerate." },
    { q: "La casella è piena e i messaggi rimbalzano. La prima cosa da fare è:", opzioni: ["Cancellare tutto senza guardare", "Eliminare i messaggi vecchi con allegati pesanti e svuotare spam e cestino", "Aprire dieci caselle nuove"], corretta: 1, perche: "Allegati vecchi, spam e cestino sono quasi sempre i colpevoli dello spazio finito." },
    { q: "Prima di rispondere a un'email che chiede dati o pagamenti, controlli:", opzioni: ["Solo il logo nel messaggio", "L'indirizzo vero del mittente e che la richiesta abbia senso", "Il numero di stelline"], corretta: 1, perche: "Il nome mostrato si falsifica facilmente: conta l'indirizzo reale e la logica della richiesta." },
    { q: "Rifai il sito da un altro fornitore. Per non perdere le email devi:", opzioni: ["Non dire niente a nessuno", "Pianificare il passaggio del dominio e delle caselle prima del cambio", "Cambiare indirizzo e avvisare i clienti dopo"], corretta: 1, perche: "Dominio e caselle si spostano con un piano: improvvisare significa perdere messaggi e contatti." },
    { q: "Un messaggio importante per un cliente va scritto:", opzioni: ["Tutto in un unico paragrafo lunghissimo", "Con oggetto chiaro, poche righe ordinate e una richiesta precisa", "Solo con vocali da 10 minuti"], corretta: 1, perche: "Oggetto chiaro e testo ordinato: si legge, si capisce e si risponde." },
    { q: "L'allegato «fattura.pdf.exe» arrivato da un mittente sconosciuto:", opzioni: ["Si apre subito, è una fattura", "Non si apre: le doppie estensioni nascondono spesso programmi dannosi", "Si inoltra ai colleghi per un parere"], corretta: 1, perche: "Un file che finge di essere un PDF ma è un programma è una trappola classica." },
    { q: "Rispondere alle email dei clienti entro tempi ragionevoli:", opzioni: ["Non influisce sul lavoro", "Fa parte del servizio: chi aspetta troppo compra altrove", "È obbligatorio solo per le grandi aziende"], corretta: 1, perche: "La velocità di risposta è uno dei motivi per cui i clienti scelgono e restano." },
    { q: "Per ritrovare un'email importante ricevuta mesi fa usi:", opzioni: ["La ricerca nella casella, con nome del mittente o una parola del testo", "Scorri a mano migliaia di messaggi", "La stampi ogni volta che arriva"], corretta: 0, perche: "La ricerca per mittente, oggetto o parola chiave trova il messaggio in pochi secondi." }
  ]
},
{
  id: "whatsapp-business-clienti", area: "social-marketing", stato: "attivo",
  titolo: "WhatsApp Business per i clienti",
  livello: "Base",
  descrizione: "WhatsApp è dove i clienti scrivono davvero: profilo Business completo, risposte rapide per prezzi e orari, risposte automatiche fuori orario, listini chiari e liste broadcast usate con rispetto.",
  lezioni: [
    { t: "WhatsApp Business per l'attività: profilo, catalogo e strumenti", u: "https://gianlucabisesisocialmediamanager.space/whatsapp-business-attivita.html" },
    { t: "Risposte rapide WhatsApp per prezzi e orari: pronte in un tocco", u: "https://gianlucabisesisocialmediamanager.space/risposte-rapide-whatsapp-prezzi-orari.html" },
    { t: "Come impostare risposte automatiche su WhatsApp Business fuori orario", u: "https://gianlucabisesisocialmediamanager.space/risposte-automatiche-whatsapp-business-fuori-orario.html" },
    { t: "Lista broadcast WhatsApp: avvisi ai clienti fedeli senza gruppi caotici", u: "https://gianlucabisesisocialmediamanager.space/lista-broadcast-whatsapp-avvisi-clienti-fedeli.html" },
    { t: "Listino WhatsApp chiaro e aggiornato: come presentarlo ai clienti", u: "https://gianlucabisesisocialmediamanager.space/listino-whatsapp-chiaro-aggiornato.html" },
    { t: "Collegare WhatsApp alla Pagina Facebook e a Instagram", u: "https://gianlucabisesisocialmediamanager.space/collegare-whatsapp-pagina-instagram.html" }
  ],
  soglia: 80,
  domande: [
    { q: "WhatsApp Business rispetto a WhatsApp normale offre in più:", opzioni: ["Profilo dell'attività con orari e indirizzo, catalogo prodotti, risposte rapide e automatiche", "Messaggi colorati", "Chiamate gratuite in tutto il mondo senza internet"], corretta: 0, perche: "È la versione pensata per lavorare: vetrina, strumenti e risposte pronte." },
    { q: "Le risposte rapide servono a:", opzioni: ["Rispondere più forte", "Inviare in un tocco le risposte alle domande di sempre: prezzi, orari, indirizzo", "Bloccare i clienti insistenti"], corretta: 1, perche: "Le domande sono sempre le stesse: prepararle una volta fa risparmiare tempo ogni giorno." },
    { q: "Il messaggio automatico fuori orario deve:", opzioni: ["Promettere risposta in 5 minuti anche di notte", "Ringraziare, dire quando riaprite e quando risponderete davvero", "Non esistere: meglio il silenzio"], corretta: 1, perche: "Il cliente si sente preso in carico e tu non devi essere sempre col telefono in mano." },
    { q: "Con le liste broadcast puoi:", opzioni: ["Scrivere a tanti clienti insieme, ma solo a chi ha salvato il tuo numero e acconsente", "Aggiungere sconosciuti a un gruppo senza permesso", "Vedere chi ha letto fingendo di no"], corretta: 0, perche: "La broadcast arriva solo a chi ha il tuo numero salvato: è uno strumento per clienti veri, non per spam." },
    { q: "Un listino su WhatsApp funziona se:", opzioni: ["È una foto sfocata del foglio in negozio", "È chiaro, aggiornato e con prezzi leggibili", "Cambia prezzo a seconda del cliente"], corretta: 1, perche: "Chiarezza e aggiornamento: il cliente decide in fretta e senza fraintendimenti." },
    { q: "Collegare WhatsApp a Pagina Facebook e Instagram serve a:", opzioni: ["Far arrivare le richieste dei social direttamente in chat", "Aumentare i costi", "Nascondere il numero"], corretta: 0, perche: "Un pulsante e il cliente passa dal social alla conversazione vera, dove si chiudono le vendite." },
    { q: "Il catalogo di WhatsApp Business è utile per:", opzioni: ["Mostrare prodotti e servizi con foto e prezzi dentro la chat", "Sostituire il registratore di cassa", "Inviare pubblicità a chi non ti conosce"], corretta: 0, perche: "Il cliente sfoglia e chiede informazioni senza uscire dalla conversazione." },
    { q: "Un cliente scrive alle 23:30 per un'informazione. Con gli strumenti giusti:", opzioni: ["Devi rispondere subito o lo perdi", "Riceve la risposta automatica fuori orario e la tua risposta vera all'apertura", "Gli arriva un messaggio di errore"], corretta: 1, perche: "Automazione fuori orario + risposta personale all'apertura: il mix giusto." },
    { q: "Inviare offerte ogni giorno a tutta la rubrica è:", opzioni: ["Il modo migliore per vendere", "Il modo migliore per farsi bloccare: messaggi utili e con il giusto ritmo", "Obbligatorio per legge"], corretta: 1, perche: "Chi esagera viene segnalato e bloccato: meglio pochi messaggi utili a chi li gradisce." },
    { q: "Nel profilo Business è importante compilare:", opzioni: ["Solo il nome", "Orari, indirizzo, descrizione dell'attività e collegamenti a sito e social", "Il nome del cane del titolare"], corretta: 1, perche: "Il profilo è una mini-vetrina: completo e aggiornato dà fiducia a chi scrive." }
  ]
}
];

// ===== Corsi IN ARRIVO: solo area, titolo e livello. Si attivano a lotti =====
// Formato compatto: [id, titolo, livello] per area.
window.ACC_ARRIVI = {
  "informatica-pc": [
    ["word-senza-segreti", "Word senza segreti: lettere e documenti in ordine", "Base"],
    ["excel-vita-quotidiana", "Excel per la vita di tutti i giorni", "Base"],
    ["fogli-calcolo-negozio", "Fogli di calcolo per il negozio: listini e conti", "Intermedio"],
    ["presentazioni-semplici", "Presentazioni semplici che si capiscono", "Base"],
    ["internet-senza-paura", "Internet senza paura: navigare e cercare bene", "Base"],
    ["posta-elettronica-az", "La posta elettronica dalla A alla Z", "Base"],
    ["videochiamate-famiglia", "Videochiamate con figli e nipoti", "Base"],
    ["foto-computer-ordine", "Foto sul computer: archivio in ordine", "Base"],
    ["pc-zero-assoluto", "Il PC per chi parte da zero assoluto", "Base"],
    ["scorciatoie-tastiera", "Tastiera e mouse: le scorciatoie che fanno risparmiare tempo", "Base"],
    ["stampante-scanner-facili", "Stampante e scanner senza impazzire", "Base"],
    ["tablet-facile", "Tablet facile per leggere e navigare", "Base"],
    ["computer-terza-eta", "Computer per la terza età: passo dopo passo", "Base"],
    ["organizzare-casa-digitale", "Organizzare ricette, foto e documenti di casa", "Base"]
  ],
  "social-marketing": [
    ["tiktok-piccole-attivita", "TikTok per le piccole attività", "Base"],
    ["youtube-canale-attivita", "YouTube: il canale della tua attività", "Intermedio"],
    ["linkedin-professionisti", "LinkedIn per professionisti e negozi", "Intermedio"],
    ["reel-video-brevi", "Reel e video brevi che portano clienti", "Base"],
    ["fotografare-prodotti-telefono", "Fotografare i prodotti con il telefono", "Base"],
    ["scrivere-post-letti", "Scrivere post che si fanno leggere", "Base"],
    ["calendario-contenuti", "Il calendario dei contenuti del mese", "Base"],
    ["pubblicita-social-piccoli-budget", "Pubblicità sui social con piccoli budget", "Intermedio"],
    ["gruppi-facebook-locali", "Gruppi Facebook locali senza fare spam", "Base"],
    ["recensioni-passaparola", "Recensioni e passaparola online", "Base"],
    ["marketplace-sicurezza", "Vendere su Marketplace in sicurezza", "Base"],
    ["statistiche-social-semplici", "Statistiche dei social senza mal di testa", "Intermedio"]
  ],
  "patente": [
    ["patente-a-teoria", "Patente A: teoria per le due ruote", "Base"],
    ["patente-c-teoria", "Patente C: teoria per i mezzi pesanti", "Intermedio"],
    ["cqc-ripasso", "CQC merci e persone: ripasso teoria", "Avanzato"],
    ["patente-punti", "Patente a punti: come non perderli", "Base"],
    ["neopatentati-regole", "Neopatentati: regole e limiti del primo anno", "Base"],
    ["revisione-documenti-auto", "Revisione e documenti: le scadenze dell'auto", "Base"]
  ],
  "sicurezza-online": [
    ["home-banking-sicuro", "Home banking senza rischi", "Base"],
    ["pagare-online-sicurezza", "Pagare online in sicurezza: carte e app", "Base"],
    ["figli-nipoti-online", "Figli e nipoti online: regole serene", "Base"],
    ["privacy-facebook-instagram", "Privacy su Facebook e Instagram", "Base"],
    ["backup-ricordi-famiglia", "Backup di foto e ricordi di famiglia", "Base"],
    ["telefono-rubato-cosa-fare", "Il telefono perso o rubato: cosa fare subito", "Base"],
    ["wifi-casa-sicuro", "Wi-Fi di casa sicuro e veloce", "Base"],
    ["aggiornamenti-antivirus", "Aggiornamenti e antivirus spiegati semplici", "Base"],
    ["acquisti-online-diritti", "Acquisti online: diritti e resi", "Base"],
    ["notizie-false-rete", "Riconoscere le notizie false in rete", "Base"],
    ["cie-app-io", "Identità digitale: CIE e app IO", "Base"],
    ["conservare-documenti-importanti", "Conservare password e documenti importanti", "Intermedio"]
  ],
  "lingue": [
    ["inglese-da-zero", "Inglese da zero: le prime 500 parole", "Base"],
    ["inglese-per-viaggiare", "Inglese per viaggiare senza pensieri", "Base"],
    ["inglese-telefono-lavoro", "Inglese al telefono e al lavoro", "Intermedio"],
    ["inglese-accogliere-turisti", "Inglese per accogliere turisti e clienti", "Intermedio"],
    ["spagnolo-da-zero", "Spagnolo da zero per le vacanze", "Base"],
    ["francese-da-zero", "Francese da zero: basi e pronuncia", "Base"],
    ["tedesco-da-zero", "Tedesco da zero: basi e pronuncia", "Base"],
    ["italiano-per-stranieri", "Italiano per stranieri: vivere e lavorare in Italia", "Base"],
    ["inglese-per-bambini", "Inglese per bambini: giocare e imparare", "Base"],
    ["conversazione-inglese", "Conversazione inglese serale", "Intermedio"],
    ["inglese-curriculum-colloqui", "Inglese per curriculum e colloqui", "Intermedio"],
    ["portoghese-da-zero", "Portoghese da zero", "Base"],
    ["greco-per-vacanze", "Greco per le vacanze", "Base"],
    ["inglese-salute", "Inglese della salute: visite e farmacia", "Base"],
    ["inglese-email-messaggi", "Inglese per email e messaggi", "Intermedio"],
    ["spagnolo-accogliere-clienti", "Spagnolo per accogliere clienti", "Intermedio"],
    ["francese-per-viaggiare", "Francese per viaggiare", "Base"],
    ["inglese-avanzato-notizie", "Inglese avanzato: leggere giornali e notizie", "Avanzato"]
  ],
  "foto-video": [
    ["fotografia-smartphone-zero", "Fotografia con lo smartphone da zero", "Base"],
    ["foto-famiglia-ritratti", "Foto di famiglia: ritratti riusciti", "Base"],
    ["video-telefono-montaggio", "Video con il telefono: girare e montare", "Base"],
    ["foto-prodotti-vendita", "Foto per vendere online: prodotti in vetrina", "Intermedio"],
    ["ritocco-foto-semplice", "Ritoccare le foto senza complicazioni", "Base"],
    ["video-ricordi-famiglia", "Video ricordi: dal telefono al film di famiglia", "Base"],
    ["fotografia-paesaggi-viaggi", "Fotografia di paesaggi e viaggi", "Intermedio"],
    ["riprese-per-social", "Riprese per i social: inquadrature che funzionano", "Base"],
    ["digitalizzare-album-famiglia", "Vecchie foto: digitalizzare l'album di famiglia", "Base"],
    ["fotografia-cibo", "Fotografia di cibo per ricette e social", "Base"],
    ["montaggio-video-semplice", "Montaggio video semplice per tutti", "Base"],
    ["dirette-video-telecamera", "Dirette video: parlare alla telecamera", "Intermedio"],
    ["foto-notturne", "Foto notturne e con poca luce", "Intermedio"],
    ["drone-foto-alto", "Drone e foto dall'alto: le regole base", "Intermedio"]
  ],
  "cucina": [
    ["cucina-casa-basi", "Cucina di casa: le basi per partire", "Base"],
    ["pasta-fresca-casa", "Pasta fresca fatta in casa", "Base"],
    ["pizza-focacce-casa", "Pizza e focacce in casa", "Base"],
    ["dolci-semplici", "Dolci semplici che riescono sempre", "Base"],
    ["cucina-siciliana", "Cucina siciliana della tradizione", "Intermedio"],
    ["cucinare-settimana", "Cucinare per la settimana: menù e spesa", "Base"],
    ["conserve-marmellate", "Conserve, marmellate e sottoli", "Base"],
    ["cucina-leggera", "Cucina leggera senza rinunce", "Base"],
    ["pane-fatto-casa", "Pane fatto in casa", "Base"],
    ["cucina-per-chi-vive-solo", "Cucina per due e per chi vive solo", "Base"],
    ["ricette-veloci-lavoro", "Ricette veloci per chi lavora", "Base"],
    ["cucina-per-bambini", "Cucina per bambini: piatti sereni", "Base"],
    ["antipasti-aperitivi", "Antipasti e aperitivi in casa", "Base"],
    ["pesce-scegliere-cucinare", "Pesce: sceglierlo e cucinarlo bene", "Intermedio"],
    ["cucina-vegetariana-famiglia", "Cucina vegetariana per tutta la famiglia", "Base"],
    ["dispensa-senza-sprechi", "Organizzare la dispensa e non sprecare", "Base"]
  ],
  "casa-faidate": [
    ["piccole-riparazioni-casa", "Piccole riparazioni in casa", "Base"],
    ["pittura-stanza", "Pittura: ridipingere una stanza bene", "Base"],
    ["idraulica-base", "Idraulica di base: rubinetti e scarichi", "Base"],
    ["elettricita-casa-sicura", "Elettricità in casa: cosa fare e cosa no", "Base"],
    ["montare-mobili-mensole", "Montare mobili e mensole", "Base"],
    ["isolare-casa", "Isolare casa dal freddo e dal caldo", "Intermedio"],
    ["giardino-balcone", "Giardino sul balcone", "Base"],
    ["orto-vaso-giardino", "Orto in vaso e in giardino", "Base"],
    ["pulizie-casa-metodo", "Pulizie di casa: metodo e prodotti giusti", "Base"],
    ["decluttering-ordine", "Decluttering: ordine in casa senza stress", "Base"],
    ["sicurezza-casa-anziani-bambini", "Sicurezza in casa per anziani e bambini", "Base"],
    ["attrezzi-base-cassetta", "Attrezzi base: la cassetta che serve davvero", "Base"],
    ["riparare-crepe-muri", "Riparare crepe e piccoli danni ai muri", "Base"],
    ["risparmiare-luce-gas", "Risparmiare su luce e gas con gesti semplici", "Base"]
  ],
  "lavoro-carriera": [
    ["cercare-lavoro-oggi", "Cercare lavoro oggi: da dove partire", "Base"],
    ["curriculum-che-si-legge", "Curriculum che si fa leggere", "Base"],
    ["colloquio-senza-paura", "Il colloquio di lavoro senza paura", "Base"],
    ["linkedin-trovare-lavoro", "LinkedIn per trovare lavoro", "Intermedio"],
    ["lettere-presentazione", "Lettere di presentazione efficaci", "Base"],
    ["cambiare-lavoro-40-50", "Cambiare lavoro a 40 e 50 anni", "Intermedio"],
    ["lavorare-da-casa", "Lavorare da casa: organizzazione e strumenti", "Base"],
    ["parlare-in-pubblico", "Parlare in pubblico senza tremare", "Intermedio"],
    ["email-lavoro-chiare", "Scrivere email di lavoro chiare", "Base"],
    ["gestione-tempo-lavoro", "Gestione del tempo per chi lavora", "Base"],
    ["aprire-piccola-attivita", "Aprire una piccola attività: i primi passi", "Intermedio"],
    ["partita-iva-senza-paura", "Partita IVA senza paura", "Intermedio"],
    ["vendere-telefono-persona", "Vendere con il telefono e di persona", "Intermedio"],
    ["accoglienza-front-office", "Accogliere i clienti: l'arte del front office", "Base"],
    ["cameriere-sala-basi", "Cameriere e sala: le basi del mestiere", "Base"],
    ["portiere-reception-mestiere", "Portiere e reception: il mestiere dell'accoglienza", "Base"]
  ],
  "soldi-documenti": [
    ["bilancio-famiglia", "Bilancio di famiglia senza stress", "Base"],
    ["risparmiare-ogni-mese", "Risparmiare ogni mese: metodo semplice", "Base"],
    ["conti-carte-bonifici", "Conti, carte e bonifici spiegati chiari", "Base"],
    ["pensione-posizione", "Pensione: capire la propria posizione", "Intermedio"],
    ["dichiarazione-redditi-basi", "Dichiarazione dei redditi: le basi", "Intermedio"],
    ["isee-bonus-agevolazioni", "ISEE e bonus: orientarsi tra le agevolazioni", "Base"],
    ["mutuo-prima-casa", "Mutuo prima casa: capire prima di firmare", "Intermedio"],
    ["assicurazioni-quali-servono", "Assicurazioni: quali servono davvero", "Base"],
    ["successioni-documenti", "Successioni e documenti di famiglia", "Intermedio"],
    ["bollette-leggerle", "Bollette: leggerle e contestarle", "Base"],
    ["debiti-rate-ordine", "Debiti e rate: rimettere ordine", "Intermedio"],
    ["truffe-finanziarie", "Truffe finanziarie: riconoscerle e difendersi", "Base"],
    ["investimenti-parole", "Investimenti: le parole da conoscere", "Intermedio"],
    ["archivio-documenti-casa", "Documenti importanti: archivio di casa", "Base"],
    ["spese-condominiali", "Spese condominiali senza sorprese", "Base"]
  ],
  "musica": [
    ["chitarra-da-zero", "Chitarra da zero: i primi accordi", "Base"],
    ["pianoforte-adulti-zero", "Pianoforte da zero per adulti", "Base"],
    ["cantare-coro-soli", "Cantare in coro e da soli", "Base"],
    ["leggere-musica", "Leggere la musica senza conservatorio", "Base"],
    ["ukulele-allegro", "Ukulele: lo strumento allegro", "Base"],
    ["musica-per-bambini", "Musica per bambini: ritmo e giochi", "Base"],
    ["ascoltare-classica", "Ascoltare la musica classica con piacere", "Base"],
    ["fisarmonica-basi", "Fisarmonica: le basi", "Base"],
    ["playlist-occasioni", "Creare playlist per ogni occasione", "Base"],
    ["registrare-voce-casa", "Registrare la propria voce in casa", "Intermedio"],
    ["storia-canzone-italiana", "Storia della canzone italiana", "Base"],
    ["tamburello-ritmi-siciliani", "Tamburello e ritmi popolari siciliani", "Base"]
  ],
  "benessere-sport": [
    ["camminare-ogni-giorno", "Camminare ogni giorno: il metodo dolce", "Base"],
    ["ginnastica-dolce-casa", "Ginnastica dolce a casa", "Base"],
    ["stretching-postura", "Stretching e postura per chi sta seduto", "Base"],
    ["yoga-principianti-casa", "Yoga per principianti a casa", "Base"],
    ["respirazione-rilassamento", "Respirazione e rilassamento", "Base"],
    ["mangiare-equilibrato", "Mangiare equilibrato senza diete strane", "Base"],
    ["dormire-meglio", "Dormire meglio: abitudini che aiutano", "Base"],
    ["allenamento-due-manubri", "Allenamento con due manubri a casa", "Intermedio"],
    ["bici-per-tutti", "Bici per tutti: partire in sicurezza", "Base"],
    ["nuoto-da-adulti", "Nuoto: partire da adulti", "Base"],
    ["memoria-mente-attiva", "Memoria e mente attiva dopo i 60 anni", "Base"],
    ["schiena-in-forma", "Schiena in forma: esercizi guidati", "Base"],
    ["nordic-walking", "Nordic walking: bastoncini e tecnica", "Base"],
    ["meditazione-iniziare", "Meditazione per iniziare", "Base"]
  ],
  "scrittura-lettura": [
    ["scrivere-email-messaggi", "Scrivere bene le email e i messaggi", "Base"],
    ["italiano-senza-errori", "Italiano senza errori: ripasso gentile", "Base"],
    ["storia-famiglia-scritta", "Scrivere la storia della propria famiglia", "Base"],
    ["diario-scrittura-benessere", "Diario e scrittura per stare meglio", "Base"],
    ["racconti-brevi", "Racconti brevi: scrivere la prima storia", "Intermedio"],
    ["poesia-per-tutti", "Poesia per tutti: leggere e scrivere versi", "Base"],
    ["leggere-di-piu", "Leggere di più: il metodo dei 20 minuti", "Base"],
    ["scrivere-social-senza-errori", "Scrivere per i social senza errori", "Base"],
    ["lettere-biglietti", "Lettere e biglietti che lasciano il segno", "Base"],
    ["club-del-libro", "Il club del libro: leggere insieme", "Base"],
    ["scrivere-recensioni-utili", "Scrivere recensioni utili e gentili", "Base"],
    ["grammatica-lavoro", "Grammatica pratica per il lavoro", "Intermedio"]
  ],
  "auto-motori": [
    ["manutenzione-auto-base", "Manutenzione auto fai da te: i controlli base", "Base"],
    ["capire-meccanico", "Capire il meccanico: guasti e preventivi", "Base"],
    ["auto-elettrica-scelta", "Auto elettrica: guida alla scelta", "Intermedio"],
    ["guidare-risparmiando", "Guidare risparmiando carburante", "Base"],
    ["gomme-sicurezza", "Gomme e sicurezza: tutto quello che conta", "Base"],
    ["viaggiare-auto-preparazione", "Viaggiare in auto: preparare il viaggio", "Base"],
    ["moto-manutenzione-base", "Moto: manutenzione di base", "Base"],
    ["auto-usata-senza-fregature", "Acquistare un'auto usata senza fregature", "Intermedio"],
    ["assicurazione-auto-polizza", "Assicurazione auto: leggere la polizza", "Base"],
    ["camper-viaggi-lenti", "Camper e viaggi lenti: le basi", "Base"],
    ["guida-estero-patente-internazionale", "Patente internazionale e guida all'estero", "Base"]
  ],
  "giardinaggio-animali": [
    ["orto-balcone-principianti", "Orto sul balcone per principianti", "Base"],
    ["erbe-aromatiche", "Erbe aromatiche in cucina e sul davanzale", "Base"],
    ["potare-alberi-frutto", "Potare alberi da frutto", "Intermedio"],
    ["fiori-tutto-anno", "Fiori tutto l'anno: il calendario del giardino", "Base"],
    ["cane-in-famiglia", "Il cane in famiglia: le basi", "Base"],
    ["gatto-in-casa", "Il gatto in casa: cure e convivenza", "Base"],
    ["galline-giardino", "Galline in giardino: partire bene", "Base"],
    ["api-miele-introduzione", "Api e miele: introduzione all'apicoltura", "Intermedio"],
    ["piante-grasse", "Piante grasse e succulente", "Base"],
    ["compost-giardino", "Compost e riciclo in giardino", "Base"],
    ["difendere-piante-parassiti", "Difendere le piante dai parassiti in modo naturale", "Base"],
    ["acquario-dolce-principianti", "Acquario dolce per principianti", "Base"]
  ]
};

// Unione automatica: i corsi «arrivo» diventano schede del catalogo con
// stato "arrivo" (niente lezioni né esame finché non vengono attivati).
(function () {
  var perArea = window.ACC_ARRIVI || {};
  Object.keys(perArea).forEach(function (areaId) {
    perArea[areaId].forEach(function (r) {
      window.ACC_CORSI.push({
        id: r[0], area: areaId, stato: "arrivo",
        titolo: r[1], livello: r[2],
        descrizione: "", lezioni: [], domande: [], soglia: 80
      });
    });
  });
})();

// Accesso rapido per id.
window.ACC_CORSO_PER_ID = {};
window.ACC_CORSI.forEach(function (c) { window.ACC_CORSO_PER_ID[c.id] = c; });
window.ACC_AREA_PER_ID = {};
window.ACC_AREE.forEach(function (a) { window.ACC_AREA_PER_ID[a.id] = a; });
