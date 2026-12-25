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
    { pdf: "pdf-lezioni/computer-senza-paura/lezione-1.pdf", t: "Come pulire e velocizzare un PC lento senza chiamare il tecnico", u: "https://gianlucabisesisocialmediamanager.space/pc-lento-negozio-pulire-velocizzare.html", testo: "<p>Un computer lento fa perdere tempo ogni giorno: si accende tardi, apre i programmi con fatica e a volte sembra bloccato proprio mentre serve. Questa lezione serve a fare le verifiche più semplici e sicure prima di chiamare un tecnico. Non bisogna smontare nulla e non bisogna cancellare file a caso: si osserva, si libera spazio e si tolgono soltanto gli avvii automatici che non servono.</p><p>Per prima cosa riavvia il computer, soprattutto se è rimasto acceso o in sospensione per molti giorni. Poi controlla quanto spazio libero resta sul disco: se è quasi pieno, Windows fatica a lavorare. Svuota il Cestino, elimina i file temporanei dalle impostazioni di archiviazione e sposta foto o video pesanti su un disco esterno o su un servizio cloud, dopo aver verificato che la copia sia leggibile. Disinstalla i programmi che non usi più, ma lascia stare voci che non riconosci e che potrebbero servire al sistema.</p><ol><li>Apri le impostazioni di archiviazione e guarda spazio libero e categorie più pesanti.</li><li>Svuota Cestino e download vecchi soltanto dopo aver controllato che non contengano documenti utili.</li><li>Apri Gestione attività, scheda Avvio, e disattiva i programmi non indispensabili all’accensione.</li><li>Installa gli aggiornamenti di Windows e riavvia ancora una volta.</li><li>Controlla che l’antivirus sia attivo e fai una scansione completa.</li></ol><div class=\"lez-pratica\"><h3>In pratica</h3><p>In un piccolo negozio il PC del banco impiegava diversi minuti per partire. Il disco era quasi pieno per vecchie foto dei prodotti e all’avvio partivano programmi di chat, aggiornamento e stampa mai usati insieme. Spostate le foto in una cartella di archivio con copia di sicurezza e lasciati attivi solo gli strumenti necessari, l’accensione è tornata accettabile senza comprare un computer nuovo.</p></div><p><strong>Errori da evitare:</strong> non usare “pulitori miracolosi” scaricati da banner pubblicitari, non cancellare cartelle di sistema e non disattivare servizi di sicurezza. Se il disco produce rumori strani, il computer si spegne da solo o compaiono schermate di errore ripetute, ferma le prove e rivolgiti a un tecnico: potrebbe esserci un guasto fisico e insistere può peggiorare la perdita dei dati.</p><p><strong>Consiglio in più:</strong> dedica dieci minuti ogni mese a questa piccola manutenzione: spazio libero, aggiornamenti e avvio. Se il rallentamento torna subito dopo ogni pulizia, annota quali programmi erano aperti quando succede: questa informazione aiuta un tecnico a capire se il problema è memoria insufficiente, disco in difficoltà o un singolo programma che consuma troppo.</p><div class=\"lez-riepilogo\"><h3>Da ricordare</h3><ul><li>Riavvio, spazio libero e programmi in avvio sono i primi tre controlli.</li><li>Prima di cancellare qualcosa di importante, verifica di avere una copia.</li><li>Rumori, spegnimenti o errori ripetuti richiedono un tecnico.</li></ul></div>" },
    { pdf: "pdf-lezioni/computer-senza-paura/lezione-2.pdf", t: "Email piena o bloccata: come liberarla e non perdere messaggi", u: "https://gianlucabisesisocialmediamanager.space/email-piena-bloccata-liberarla.html", testo: "<p>Quando una casella email è piena, i messaggi nuovi possono tornare indietro e quelli importanti rischiano di non arrivare. Questa lezione aiuta a liberare spazio in modo ordinato, senza cancellare alla cieca contratti, fatture o comunicazioni che potrebbero servire. L’obiettivo non è svuotare tutto, ma togliere ciò che pesa di più e creare una piccola abitudine di controllo.</p><p>Comincia dagli allegati: vecchie foto, video, presentazioni e copie ripetute dello stesso documento occupano molto più spazio di tanti messaggi di solo testo. Molti servizi permettono di ordinare o cercare i messaggi più grandi. Prima di eliminarli, salva gli allegati importanti in una cartella del computer o in un archivio cloud con un nome chiaro. Poi guarda posta inviata, bozze, spam e cestino: anche queste cartelle occupano spazio e il cestino spesso va svuotato con un comando separato.</p><ol><li>Cerca i messaggi con allegati grandi e controllali uno a uno.</li><li>Salva i documenti importanti fuori dalla casella, con nome e data chiari.</li><li>Cancella newsletter vecchie, conferme superate e doppioni evidenti.</li><li>Svuota Cestino e Spam dopo l’eliminazione.</li><li>Controlla di nuovo lo spazio disponibile e prova a ricevere un messaggio di prova.</li></ol><div class=\"lez-pratica\"><h3>In pratica</h3><p>La casella di una piccola attività non riceveva più ordini. La maggior parte dello spazio era occupata da anni di foto inviate dai clienti e da copie delle stesse fatture. Salvati gli allegati in cartelle per anno e cancellate le vecchie comunicazioni promozionali, la posta è tornata a funzionare e i documenti importanti sono rimasti reperibili fuori dall’email.</p></div><p><strong>Errori da evitare:</strong> non cancellare intere annualità senza controllare, non svuotare il cestino se hai appena eliminato qualcosa per sbaglio e non cliccare link presenti in strani messaggi che promettono di “sbloccare” la casella. Se non ricevi posta anche dopo aver liberato spazio, controlla eventuali regole di inoltro, filtri e la cartella spam prima di modificare password o impostazioni avanzate.</p><p><strong>Consiglio in più:</strong> dopo la pulizia crea poche cartelle utili, per esempio “Fatture”, “Clienti” e “Da conservare”, e sposta lì i messaggi importanti appena li hai gestiti. Una casella ordinata si riempie più lentamente, perché gli allegati da archiviare fuori dall’email si riconoscono subito e le vecchie conversazioni non restano mescolate alle comunicazioni ancora aperte.</p><div class=\"lez-riepilogo\"><h3>Da ricordare</h3><ul><li>Gli allegati grandi sono quasi sempre il primo problema.</li><li>Salva fuori dalla casella ciò che deve restare nel tempo.</li><li>Dopo aver cancellato, svuota Cestino e Spam e fai una prova.</li></ul></div>" },
    { pdf: "pdf-lezioni/computer-senza-paura/lezione-3.pdf", t: "Stampare dal telefono: soluzioni semplici per etichette e avvisi", u: "https://gianlucabisesisocialmediamanager.space/stampare-da-telefono-negozio.html", testo: "<p>Stampare dal telefono è comodo per un’etichetta dimenticata, un avviso per la vetrina o un modulo da consegnare subito. Questa lezione spiega il metodo più semplice: telefono e stampante collegati alla stessa rete Wi-Fi, file giusto e una prova prima di stampare molte copie. Con pochi controlli si evitano fogli tagliati, scritte piccole e stampe nella stampante sbagliata.</p><p>Apri il documento o la foto e cerca il comando Condividi oppure Stampa. Il telefono mostra le stampanti disponibili sulla rete: controlla nome e sede, perché in un negozio possono essercene più di una. Prima di confermare guarda l’anteprima: orientamento verticale o orizzontale, numero di copie, colore o bianco e nero e formato carta. Per le etichette verifica anche il tipo di foglio e l’allineamento; per gli avvisi scegli caratteri grandi e lascia margini sufficienti.</p><ol><li>Collega telefono e stampante alla stessa rete Wi-Fi.</li><li>Apri il file e scegli Stampa dal menu di condivisione o dalle opzioni.</li><li>Seleziona la stampante corretta e controlla l’anteprima.</li><li>Imposta copie, colore, orientamento e formato adatti al documento.</li><li>Stampa prima una sola copia e verifica il risultato.</li></ol><div class=\"lez-pratica\"><h3>In pratica</h3><p>Devi preparare un avviso “Chiuso per ferie” e alcune etichette prezzo. Dal telefono apri prima l’avviso, scegli la stampante del banco, imposti una copia in verticale e controlli che la scritta si legga da lontano. Poi apri il file delle etichette, selezioni il formato corretto e fai una prova su un foglio normale: solo quando l’allineamento è giusto carichi i fogli adesivi.</p></div><p><strong>Errori da evitare:</strong> non stampare subito dieci copie senza prova, non confondere la stampante dell’ufficio con quella del magazzino e non usare una foto sfocata per un documento ufficiale. Se la stampante non compare, verifica che non sia spenta, che il Wi-Fi sia lo stesso e riavvia entrambi i dispositivi; evita di rimuovere e reinstallare tutto al primo intoppo.</p><p><strong>Consiglio in più:</strong> tieni vicino alla stampante una piccola nota con rete Wi-Fi usata, formato carta più frequente e posizione dei fogli per etichette. Quando il lavoro è urgente e la stampa la lancia un collaboratore diverso dal solito, queste tre informazioni evitano tentativi a vuoto, fogli sprecati e chiamate per chiedere come era stato fatto l’ultima volta.</p><div class=\"lez-riepilogo\"><h3>Da ricordare</h3><ul><li>Stessa rete Wi-Fi e stampante corretta sono la base.</li><li>L’anteprima evita errori di formato e orientamento.</li><li>Per etichette e avvisi fai sempre una copia di prova.</li></ul></div>" },
    { pdf: "pdf-lezioni/computer-senza-paura/lezione-4.pdf", t: "Come liberare spazio sul telefono senza perdere foto e video", u: "https://gianlucabisesisocialmediamanager.space/liberare-spazio-telefono.html", testo: "<p>Quando il telefono segnala spazio quasi esaurito, può smettere di ricevere foto, aggiornare le app o salvare nuovi documenti. Questa lezione serve a liberare memoria senza perdere ricordi e file di lavoro. La regola è semplice: prima si controlla che foto e documenti importanti abbiano una copia altrove, poi si elimina ciò che è duplicato, temporaneo o non serve più.</p><p>Apri le impostazioni di archiviazione e guarda quali categorie occupano più spazio. Di solito sono video, foto, app di messaggistica e contenuti scaricati per vederli senza connessione. Controlla i video lunghi, le registrazioni duplicate e i file ricevuti nelle chat. Le conversazioni possono contenere centinaia di immagini già salvate nella galleria: eliminarle dalla chat non sempre cancella anche la copia nella galleria, quindi verifica con calma. Le app poco usate possono essere rimosse; su alcuni telefoni si possono anche “scaricare” mantenendo i dati personali.</p><ol><li>Controlla che il backup di foto e documenti importanti sia aggiornato.</li><li>Apri l’elenco delle app ordinato per spazio occupato.</li><li>Elimina video duplicati, download vecchi e contenuti offline non più utili.</li><li>Pulisci con prudenza i contenuti delle chat, salvando prima ciò che serve.</li><li>Riavvia il telefono e controlla lo spazio recuperato.</li></ol><div class=\"lez-pratica\"><h3>In pratica</h3><p>Prima di un viaggio di lavoro, Marco non riusciva ad aggiornare le app. Nel telefono c’erano tre copie dello stesso video ricevuto in gruppi diversi, film scaricati mesi prima e molte foto già presenti nel backup cloud. Dopo aver aperto alcune foto dal cloud per verificare che fossero leggibili, ha eliminato i doppioni e i download: ha recuperato spazio senza perdere nessun ricordo.</p></div><p><strong>Errori da evitare:</strong> non cancellare l’intera galleria per fare in fretta, non svuotare la cache di app bancarie o di lavoro senza sapere cosa contengono e non fidarti di app “pulitrici” che promettono miracoli mostrando pubblicità continue. Attenzione anche alle cartelle dei documenti ricevuti: una fattura o un contratto possono sembrare semplici file temporanei.</p><p><strong>Consiglio in più:</strong> dopo la prima pulizia, guarda di nuovo l’archiviazione dopo una settimana. Alcune app ricreano grandi quantità di contenuti scaricati o salvano automaticamente i media delle chat: nelle impostazioni puoi spesso limitare il download automatico su dati mobili o scegliere di non salvare due volte le foto ricevute, riducendo il rischio che la memoria si riempia di nuovo.</p><div class=\"lez-riepilogo\"><h3>Da ricordare</h3><ul><li>Prima copia di sicurezza, poi eliminazioni.</li><li>Video, chat e download sono i primi posti da controllare.</li><li>Verifica lo spazio recuperato e la presenza dei file importanti.</li></ul></div>" },
    { pdf: "pdf-lezioni/computer-senza-paura/lezione-5.pdf", t: "Aggiornamenti del telefono e delle app: perché farli e quando rimandarli", u: "https://gianlucabisesisocialmediamanager.space/aggiornamenti-telefono-app-quando-farli.html", testo: "<p>Gli aggiornamenti non servono solo ad aggiungere funzioni: correggono errori, migliorano la stabilità e chiudono falle che potrebbero essere usate per truffe o accessi indesiderati. Questa lezione aiuta a capire cosa aggiornare, quando farlo e quando è ragionevole rimandare di qualche ora. Aggiornare con calma, con batteria e connessione adeguate, evita la maggior parte dei problemi.</p><p>Distingui gli aggiornamenti del sistema, che riguardano l’intero telefono, da quelli delle singole app. I primi possono richiedere più tempo e un riavvio; i secondi di solito sono rapidi. Prima di iniziare collega il telefono al caricabatterie o assicurati che la batteria sia ben carica e usa una rete Wi-Fi affidabile, soprattutto per i pacchetti grandi. Se stai aspettando una chiamata importante o devi usare il telefono per lavoro, rimanda a un momento tranquillo, ma non lasciare passare settimane.</p><ol><li>Controlla nelle impostazioni se è disponibile un aggiornamento di sistema.</li><li>Leggi dimensione e note, collega il telefono alla corrente e al Wi-Fi.</li><li>Verifica che il backup recente di foto e dati importanti esista.</li><li>Installa l’aggiornamento e lascia completare il riavvio senza forzare lo spegnimento.</li><li>Aggiorna le app dallo store ufficiale, iniziando da browser, banca, messaggistica e sicurezza.</li></ol><div class=\"lez-pratica\"><h3>In pratica</h3><p>Una cliente rimandava da mesi l’aggiornamento perché temeva di perdere le foto. La sera, a casa, ha controllato che il backup cloud fosse aggiornato al giorno stesso, ha messo il telefono in carica e ha avviato l’installazione via Wi-Fi. Al mattino foto e app erano al loro posto e un problema di blocco della fotocamera era scomparso.</p></div><p><strong>Errori da evitare:</strong> non scaricare aggiornamenti da siti sconosciuti o da messaggi che invitano a cliccare un link, non spegnere il telefono durante l’installazione e non ignorare per mesi gli avvisi di sicurezza. Se dopo un aggiornamento un’app si comporta in modo strano, riavvia il telefono e cerca un ulteriore aggiornamento dell’app prima di cancellare dati.</p><p><strong>Consiglio in più:</strong> attiva gli aggiornamenti automatici delle app durante la notte, con telefono in carica e Wi-Fi, se questa abitudine è comoda per te. Controlla però ogni tanto che non siano fermi per mancanza di spazio o per un accesso allo store scaduto: “automatico” deve significare davvero aggiornato, non soltanto impostato molto tempo prima e mai più verificato.</p><div class=\"lez-riepilogo\"><h3>Da ricordare</h3><ul><li>Aggiornamenti significa anche protezione, non solo novità.</li><li>Servono batteria, Wi-Fi affidabile e un momento tranquillo.</li><li>Il backup recente rende l’operazione molto più serena.</li></ul></div>" },
    { pdf: "pdf-lezioni/computer-senza-paura/lezione-6.pdf", t: "Come fare backup automatico del telefono su cloud in sicurezza", u: "https://gianlucabisesisocialmediamanager.space/backup-automatico-telefono-cloud-sicurezza.html", testo: "<p>Il backup automatico è una copia di sicurezza che il telefono aggiorna da solo, di solito quando è in carica e collegato al Wi-Fi. Questa lezione serve a attivarlo e, soprattutto, a controllare che funzioni davvero. Avere l’interruttore acceso non basta: occorre sapere quali contenuti sono inclusi, quando è avvenuta l’ultima copia e se lo spazio cloud disponibile è sufficiente.</p><p>Nelle impostazioni cerca la voce relativa a backup, account o servizi cloud. Controlla foto e video, contatti, messaggi e dati delle app: non tutti i servizi coprono le stesse cose e alcuni contenuti possono richiedere un’opzione separata. Se lo spazio gratuito è pieno, il backup può fermarsi senza che te ne accorga. Valuta se eliminare copie inutili o passare a un piano con più spazio, ma prima verifica cosa è già salvato aprendo alcune foto dal sito o dall’app del servizio cloud.</p><ol><li>Apri le impostazioni del backup e controlla l’account utilizzato.</li><li>Attiva la copia automatica per foto, contatti e dati essenziali.</li><li>Guarda data e ora dell’ultimo backup completato.</li><li>Verifica lo spazio cloud libero e l’eventuale errore segnalato.</li><li>Apri dal cloud alcune foto recenti per confermare che siano presenti e leggibili.</li></ol><div class=\"lez-pratica\"><h3>In pratica</h3><p>Dopo aver cambiato telefono, Anna temeva di aver perso le foto del negozio. Il backup sembrava attivo, ma lo spazio cloud era pieno da due mesi e le immagini più recenti non erano state caricate. Liberato spazio dai video duplicati e completata una nuova copia via Wi-Fi, ha controllato le foto dal computer: solo a quel punto il vecchio telefono è stato azzerato in sicurezza.</p></div><p><strong>Errori da evitare:</strong> non cancellare il vecchio telefono prima di aver verificato il ripristino, non confondere la sincronizzazione di una singola app con un backup completo e non condividere le credenziali dell’account cloud. Proteggi quell’account con password unica e verifica in due passaggi, perché contiene copie di gran parte della tua vita digitale.</p><p><strong>Consiglio in più:</strong> una volta al mese fai una prova concreta: apri dal computer o da un altro dispositivo tre foto recenti, un contatto e un documento salvato. Questa verifica richiede pochi minuti e scopre subito problemi di spazio, account sbagliato o sincronizzazione ferma, molto prima che il telefono si rompa e la copia diventi indispensabile.</p><div class=\"lez-riepilogo\"><h3>Da ricordare</h3><ul><li>Conta l’ultimo backup completato, non solo l’interruttore attivo.</li><li>Controlla spazio disponibile e contenuti inclusi.</li><li>Prova ad aprire i file dal cloud prima di cancellare il telefono.</li></ul></div>" }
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
    { pdf: "pdf-lezioni/windows-file-ordine/lezione-1.pdf", t: "Backup delle foto e dei documenti dell'attività: la guida semplice", u: "https://gianlucabisesisocialmediamanager.space/backup-foto-documenti-attivita.html", testo: "<p>Foto dei prodotti, fatture, contratti e documenti dei clienti non possono restare in un unico posto. Questa lezione costruisce un sistema di backup semplice per una piccola attività: una copia sul computer, una seconda copia separata e nomi di file comprensibili. Non serve un server complicato; serve regolarità e un controllo periodico che la copia si apra davvero.</p><p>Comincia separando i documenti per anno e argomento: amministrazione, clienti, fornitori, foto prodotti e comunicazioni importanti. Dai a ogni file un nome che dica cosa contiene e la data, evitando “documento1” o “scan finale definitivo”. Scegli poi dove conservare la seconda copia: un disco esterno tenuto in un luogo diverso dal computer oppure un servizio cloud con account protetto. La copia non deve essere modificata per sbaglio ogni giorno: è una riserva da aggiornare con una scadenza precisa, per esempio ogni venerdì o a fine mese.</p><ol><li>Crea cartelle per anno e argomento e rinomina i file essenziali.</li><li>Copia l’archivio su cloud o disco esterno separato dal PC principale.</li><li>Annota data dell’ultimo backup e chi se ne occupa.</li><li>Apri a campione alcuni PDF e foto dalla copia per verificarli.</li><li>Aggiorna la copia dopo ogni periodo di lavoro importante.</li></ol><div class=\"lez-pratica\"><h3>In pratica</h3><p>Un laboratorio conserva le foto delle lavorazioni e le fatture sul PC dell’ufficio. Ogni venerdì la cartella dell’anno viene copiata su un disco esterno che resta in un altro locale e, per i documenti amministrativi, anche nel cloud. Quando il computer si è bloccato, il lavoro è ripreso da un altro PC usando copie leggibili e ordinate, senza dover chiedere ai clienti di rimandare tutto.</p></div><p><strong>Errori da evitare:</strong> non tenere il disco di backup sempre collegato e accanto al computer, non chiamare “backup” una sola copia spostata altrove e non conservare password o dati sensibili in file senza protezione. Ricorda che spostare un file non è copiarlo: se lo sposti, resta sempre un solo esemplare.</p><p><strong>Consiglio in più:</strong> tieni un piccolo registro dei backup con data, cartelle copiate e destinazione. Non deve essere un modulo complicato: bastano poche righe in un quaderno o in un file di testo. In caso di emergenza saprai qual è la copia più recente e non perderai tempo a cercare tra dischi e cartelle con date diverse.</p><div class=\"lez-riepilogo\"><h3>Da ricordare</h3><ul><li>Almeno due copie, in posti diversi.</li><li>Nomi chiari e cartelle per anno e argomento fanno risparmiare tempo.</li><li>Un backup va verificato aprendo i file, non solo copiato.</li></ul></div>" },
    { pdf: "pdf-lezioni/windows-file-ordine/lezione-2.pdf", t: "Come usare Google Drive per condividere listini e documenti con i clienti", u: "https://gianlucabisesisocialmediamanager.space/google-drive-condividere-listini-documenti-clienti.html", testo: "<p>Google Drive permette di conservare documenti online e condividerli con un collegamento, senza inviare ogni volta allegati pesanti o versioni diverse dello stesso listino. Questa lezione spiega come organizzare le cartelle, caricare un file e scegliere chi può vederlo o modificarlo. La condivisione è utile solo se resta sotto controllo: bisogna sapere chi ha accesso e quale versione è quella giusta.</p><p>Crea cartelle con nomi chiari, per esempio “Listini aggiornati”, “Documenti clienti” e “Materiale da approvare”. Carica il file nella cartella corretta e, quando aggiorni un listino, sostituisci o rinomina in modo evidente la versione precedente per evitare che un cliente usi prezzi vecchi. Quando condividi, preferisci l’indirizzo email della persona se il documento è riservato. Il collegamento aperto a “chiunque abbia il link” va usato solo per materiale pubblico, come un catalogo destinato a tutti.</p><ol><li>Crea la cartella giusta e carica il file con un nome chiaro e la data.</li><li>Apri le impostazioni di condivisione del file o della cartella.</li><li>Invita le persone necessarie tramite email, quando il contenuto non è pubblico.</li><li>Scegli “può visualizzare” per i documenti da leggere e “può modificare” solo per collaboratori fidati.</li><li>Controlla periodicamente chi ha accesso e rimuovi chi non deve più averlo.</li></ol><div class=\"lez-pratica\"><h3>In pratica</h3><p>Un negozio inviava il listino aggiornato via email a ogni richiesta, con versioni diverse sparse nelle caselle dei clienti. Ora il listino corrente sta in una cartella Drive ordinata e ai clienti viene inviato sempre lo stesso collegamento alla versione aggiornata. I documenti riservati di un singolo cliente, invece, vengono condivisi solo con la sua email e in sola lettura.</p></div><p><strong>Errori da evitare:</strong> non rendere pubblici contratti, preventivi personalizzati o documenti con dati personali; non concedere la modifica a chi deve solo leggere; non lasciare collegamenti vecchi attivi quando un collaboratore non lavora più con te. Se un file è importante, conserva anche una copia fuori da Drive.</p><p><strong>Consiglio in più:</strong> ogni tanto apri l’elenco delle condivisioni e fai una verifica degli accessi, soprattutto per cartelle con preventivi e documenti dei clienti. Le esigenze cambiano: un collaboratore può non lavorare più a una pratica e un collegamento pubblico creato per un catalogo non deve restare attivo su cartelle nate per un uso interno.</p><div class=\"lez-riepilogo\"><h3>Da ricordare</h3><ul><li>Drive è archivio e condivisione, ma gli accessi vanno scelti.</li><li>Per i documenti riservati invita persone precise, non link aperti.</li><li>Una sola versione corrente evita listini vecchi in circolazione.</li></ul></div>" },
    { pdf: "pdf-lezioni/windows-file-ordine/lezione-3.pdf", t: "Come scansionare documenti in PDF puliti con il telefono", u: "https://gianlucabisesisocialmediamanager.space/scansionare-documenti-pdf-telefono.html", testo: "<p>Con il telefono puoi trasformare un foglio in un PDF pulito, dritto e leggibile, utile per inviare un modulo, conservare una ricevuta o archiviare un documento dell’attività. Questa lezione spiega come preparare il foglio, inquadrarlo e controllare il risultato prima di inviarlo. Una buona scansione non è una foto veloce: bordi completi, luce uniforme e testo nitido fanno la differenza.</p><p>Appoggia il documento su una superficie piana e in contrasto: un foglio bianco si legge meglio su un tavolo scuro. Evita ombre della mano e riflessi di finestre o lampade; se serve, spostati finché la pagina è illuminata in modo uniforme. Apri la funzione di scansione dell’app che usi di solito e inquadra tutto il foglio, tenendo il telefono parallelo alla pagina. Molte app riconoscono i bordi e correggono la prospettiva, ma conviene controllare gli angoli prima di salvare.</p><ol><li>Stendi il foglio e pulisci l’obiettivo del telefono.</li><li>Metti il documento su fondo contrastante e con luce uniforme.</li><li>Inquadra tutti e quattro gli angoli, tenendo il telefono dritto sopra la pagina.</li><li>Controlla ritaglio, ordine delle pagine e leggibilità ingrandendo il testo.</li><li>Salva in PDF con un nome chiaro, per esempio “Contratto_Fornitore_2026-12.pdf”.</li></ol><div class=\"lez-pratica\"><h3>In pratica</h3><p>Devi inviare una fattura firmata a un fornitore. La prima foto è inclinata e l’importo in basso resta tagliato. Appoggi il foglio su un tavolo scuro, ti sposti per eliminare l’ombra e ripeti la scansione includendo tutti i bordi. Nel PDF finale ingrandisci la pagina: firma, totale e data sono leggibili, quindi il file può essere inviato e archiviato.</p></div><p><strong>Errori da evitare:</strong> non usare il flash da vicino se crea un riflesso bianco, non inviare solo una foto quando serve un PDF con più pagine e non ritagliare timbri o firme ai margini. Se il documento contiene dati sensibili, invialo solo al destinatario giusto e conserva la copia nell’archivio previsto, non nella galleria condivisa.</p><p><strong>Consiglio in più:</strong> prima di chiudere l’app, ingrandisci almeno due punti critici del documento: importi, date, firme o numeri di protocollo. La scansione può sembrare buona in piccolo e nascondere invece una riga sfocata. Questo controllo di pochi secondi evita di dover chiedere di nuovo il foglio o di accorgersi dell’errore quando il documento serve.</p><div class=\"lez-riepilogo\"><h3>Da ricordare</h3><ul><li>Luce uniforme, foglio piatto e telefono parallelo sono la base.</li><li>Controlla angoli e leggibilità prima di salvare.</li><li>Il PDF va nominato in modo chiaro e archiviato nel posto giusto.</li></ul></div>" },
    { pdf: "pdf-lezioni/windows-file-ordine/lezione-4.pdf", t: "Come digitalizzare scontrini, fatture e documenti dell'attività", u: "https://gianlucabisesisocialmediamanager.space/digitalizzare-documenti-attivita.html", testo: "<p>Digitalizzare significa trasformare scontrini, fatture e documenti cartacei in file ordinati e ritrovabili. Questa lezione propone un metodo sostenibile per una piccola attività: poco alla volta, con cartelle semplici e nomi coerenti. L’obiettivo non è scannerizzare anni di carte in un giorno, ma evitare che i documenti nuovi si perdano e recuperare per primi quelli che servono più spesso.</p><p>Prepara tre contenitori fisici temporanei: “da scansionare”, “appena scansionati da controllare” e “originali da archiviare”. Non buttare la carta solo perché hai fatto una copia digitale, salvo indicazioni precise del tuo commercialista o di chi segue l’amministrazione. Scansiona in PDF, non in fotografie sparse, e salva ogni file nella cartella dell’anno e della categoria giusta: fatture fornitori, scontrini, contratti, documenti del personale o pratiche clienti. Nel nome inserisci data, soggetto e tipo di documento.</p><ol><li>Raccogli i documenti recenti e separali per categoria.</li><li>Scansiona ogni documento in PDF leggibile e completo di tutte le pagine.</li><li>Rinomina subito il file con data, nome e argomento.</li><li>Salva il PDF nella cartella corretta e aggiorna la copia di sicurezza.</li><li>Metti l’originale cartaceo nel raccoglitore corrispondente.</li></ol><div class=\"lez-pratica\"><h3>In pratica</h3><p>A fine settimana, la titolare di un salone dedica venti minuti alle carte accumulate vicino alla cassa. Scansiona le fatture dei fornitori e gli scontrini delle spese, li salva in “2026 &gt; Fornitori” e “2026 &gt; Spese”, poi aggiorna il backup. Quando il commercialista chiede una fattura di marzo, la ritrova con la ricerca del nome del fornitore invece di aprire tre raccoglitori.</p></div><p><strong>Errori da evitare:</strong> non creare una cartella unica chiamata “Scansioni” con centinaia di file senza nome, non scansionare pagine al contrario senza controllare e non considerare la copia digitale una scusa per disfarsi degli originali importanti. Dedica attenzione ai documenti con dati personali: accesso limitato e condivisione solo quando necessaria.</p><p><strong>Consiglio in più:</strong> stabilisci un appuntamento breve e fisso, per esempio mezz’ora ogni venerdì, invece di aspettare che la pila diventi enorme. La digitalizzazione funziona quando è un’abitudine piccola e regolare: i documenti recenti entrano subito nell’archivio giusto, gli arretrati diminuiscono poco alla volta e la ricerca resta affidabile per te e per chi ti aiuta in amministrazione.</p><div class=\"lez-riepilogo\"><h3>Da ricordare</h3><ul><li>Poco alla volta, ma con un metodo costante.</li><li>PDF, nome chiaro e cartella giusta sono inseparabili.</li><li>Originali e copie digitali vanno conservati con criterio.</li></ul></div>" },
    { pdf: "pdf-lezioni/windows-file-ordine/lezione-5.pdf", t: "Come creare un database clienti semplice con un foglio di calcolo", u: "https://gianlucabisesisocialmediamanager.space/database-clienti-semplice-foglio-calcolo.html", testo: "<p>Un foglio di calcolo ben fatto può diventare un semplice archivio clienti: nomi, contatti, preferenze e note utili, tutto cercabile in pochi secondi. Questa lezione spiega come impostarlo senza formule complicate. La cosa più importante è la struttura: una riga per ogni cliente e una colonna per ogni tipo di informazione, sempre nello stesso ordine.</p><p>Crea le colonne essenziali: nome e cognome, telefono, email, località, servizio o prodotto di interesse, data dell’ultimo contatto e note. Non scrivere più informazioni nella stessa casella: se telefono ed email stanno insieme, ordinare e filtrare diventa difficile. Inserisci i dati in modo coerente, per esempio le date sempre nello stesso formato. Quando un cliente cambia numero, aggiorna la sua riga invece di crearne un’altra; se invece si tratta di una persona diversa con lo stesso nome, aggiungi un elemento distintivo nelle note.</p><ol><li>Crea una riga di intestazione con colonne chiare e separate.</li><li>Inserisci un cliente per riga, senza unire più dati nella stessa casella.</li><li>Usa filtri e ricerca per ritrovare nomi, località o interessi.</li><li>Aggiorna la riga esistente quando cambiano telefono o email.</li><li>Salva una copia di sicurezza e limita l’accesso alle persone autorizzate.</li></ol><div class=\"lez-pratica\"><h3>In pratica</h3><p>Un artigiano vuole richiamare i clienti che avevano chiesto un preventivo per lavori in cucina. Nel foglio filtra la colonna “Interesse” e trova solo quelle persone, con data della richiesta e numero aggiornato. Nelle note legge anche chi aveva chiesto di essere richiamato dopo le ferie: poche informazioni, ma scritte sempre nello stesso posto, rendono il contatto rapido e professionale.</p></div><p><strong>Errori da evitare:</strong> non usare il foglio per conservare password, codici o dati che non servono; non inviare l’intero archivio a collaboratori che devono vedere solo alcuni clienti; non cancellare righe senza controllare eventuali collegamenti con appuntamenti o pratiche aperte. I dati personali vanno trattati con prudenza e condivisi solo per motivi di lavoro.</p><p><strong>Consiglio in più:</strong> prima di aggiungere un nuovo nome usa la ricerca interna del foglio per verificare che non esista già. I doppioni nascono spesso da piccole differenze, come un nome scritto con o senza accento. Un controllo di pochi secondi mantiene l’archivio pulito e impedisce di richiamare due volte la stessa persona con informazioni diverse.</p><div class=\"lez-riepilogo\"><h3>Da ricordare</h3><ul><li>Una riga per cliente e una colonna per informazione.</li><li>Filtri e ricerca funzionano solo se i dati sono coerenti.</li><li>Backup e accessi limitati proteggono l’archivio.</li></ul></div>" },
    { pdf: "pdf-lezioni/windows-file-ordine/lezione-6.pdf", t: "Stampare locandine e avvisi dal PC: formati ed errori da evitare", u: "https://gianlucabisesisocialmediamanager.space/stampare-locandine-avvisi-formati.html", testo: "<p>Una locandina può essere bella sullo schermo e deludente su carta se formato, margini e risoluzione non sono adatti. Questa lezione aiuta a preparare la stampa dal PC senza sprechi: si sceglie la dimensione giusta, si controlla l’anteprima e si fa una prova. Vale per avvisi del negozio, orari, listini da esporre e piccoli manifesti informativi.</p><p>Parti dall’uso finale. Un avviso da leggere da vicino può stare su un foglio A4; un messaggio da vedere da lontano richiede caratteri molto più grandi o un formato superiore. Lascia margini liberi su tutti i lati, perché molte stampanti non arrivano al bordo del foglio. Se esporti in PDF, mantieni il formato pagina uguale a quello di stampa e controlla che immagini e loghi non siano sfocati ingrandendo al cento per cento. Testo poco, chiaro e con forte contrasto si legge meglio di un foglio pieno di scritte.</p><ol><li>Scegli formato carta e orientamento in base alla distanza di lettura.</li><li>Controlla margini, grandezza dei caratteri e contrasto.</li><li>Esporta o salva il file in PDF mantenendo la stessa dimensione pagina.</li><li>Nell’anteprima di stampa disattiva adattamenti che tagliano i bordi, se compaiono problemi.</li><li>Stampa una copia di prova e guardala alla distanza reale di esposizione.</li></ol><div class=\"lez-pratica\"><h3>In pratica</h3><p>Per comunicare i nuovi orari, un negozio prepara un A4 con titolo grande, quattro righe essenziali e un codice QR ben distante dai margini. La prima prova mostra il bordo inferiore troppo vicino al taglio della stampante. Spostato il contenuto verso l’interno e ingrandito il titolo, la seconda copia è leggibile dalla porta e può essere stampata nel numero necessario.</p></div><p><strong>Errori da evitare:</strong> non scrivere testi lunghissimi in caratteri piccoli, non mettere informazioni importanti attaccate ai bordi e non stampare molte copie prima della prova. Attenzione anche ai colori: una scritta gialla su fondo bianco può vedersi sullo schermo ma quasi sparire su carta; il contrasto conta più dell’effetto decorativo.</p><p><strong>Consiglio in più:</strong> considera anche la carta: un foglio troppo sottile può arricciarsi o far trasparire la stampa sul retro, mentre una carta leggermente più consistente rende avvisi e listini più ordinati in vetrina. Non serve esagerare, ma per documenti che devono restare esposti settimane la qualità del supporto conta quanto il disegno.</p><div class=\"lez-riepilogo\"><h3>Da ricordare</h3><ul><li>Formato e caratteri dipendono dalla distanza di lettura.</li><li>Margini e PDF alla dimensione corretta evitano tagli.</li><li>La copia di prova si guarda dove la locandina sarà esposta.</li></ul></div>" }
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
    { pdf: "pdf-lezioni/smartphone-facile/lezione-1.pdf", t: "Come liberare spazio sul telefono senza perdere foto e video", u: "https://gianlucabisesisocialmediamanager.space/liberare-spazio-telefono.html", testo: "<p>Un telefono pieno rallenta, non aggiorna le app e può rifiutare nuove foto proprio quando servono. In questa lezione impari a guardare dentro la memoria con ordine: prima scopri cosa occupa spazio, poi proteggi foto e documenti con una copia, infine elimini solo ciò che è davvero superfluo. È un lavoro da fare con calma, senza applicazioni “miracolose” e senza cancellare ricordi per sbaglio.</p><p>Apri le impostazioni e cerca “Archiviazione”, “Spazio” o una voce simile: il grafico mostra le categorie più pesanti. Di solito vincono foto e video, seguiti dalle app di messaggistica, dai contenuti scaricati e dalle app dimenticate. Tocca una categoria per vedere i dettagli. Nella galleria cerca video lunghi, registrazioni dello schermo e immagini duplicate; nelle chat controlla i file ricevuti, che possono essere salvati due volte. Prima di eliminare, apri il servizio di backup e verifica data dell’ultima copia.</p><ol><li>Controlla che foto, video e documenti importanti siano presenti nella copia di sicurezza.</li><li>Ordina le app per spazio occupato e rimuovi quelle che non usi da mesi.</li><li>Elimina film, musica e mappe scaricate per l’uso senza connessione se non servono più.</li><li>Nelle chat cancella i contenuti pesanti già salvati altrove o non più utili.</li><li>Svuota il cestino della galleria, se presente, e riavvia il telefono.</li></ol><div class=\"lez-pratica\"><h3>In pratica</h3><p>Il telefono di Lucia avvisa che restano pochi megabyte. Nell’archiviazione scopre che una sola app di chat occupa diversi gigabyte per video inoltrati nei gruppi. Dopo aver verificato che le foto di famiglia siano nel cloud, elimina i video scherzosi e i download vecchi, poi svuota il cestino della galleria: lo spazio torna sufficiente per aggiornamenti e nuove foto.</p></div><p><strong>Errori da evitare:</strong> non cancellare la cartella delle foto senza averne aperto alcune dalla copia cloud, non eliminare dati di app bancarie o di autenticazione senza sapere a cosa servono e non installare pulitori che chiedono permessi eccessivi. Anche “svuota cache” va usato con criterio: può liberare poco spazio e costringere alcune app a riscaricare contenuti utili.</p><div class=\"lez-riepilogo\"><h3>Da ricordare</h3><ul><li>Guarda prima le categorie che occupano più spazio.</li><li>Nessuna eliminazione importante senza copia verificata.</li><li>Cestino, download e contenuti delle chat sono spesso la riserva nascosta.</li></ul></div>" },
    { pdf: "pdf-lezioni/smartphone-facile/lezione-2.pdf", t: "Aggiornamenti del telefono e delle app: perché farli e quando rimandarli", u: "https://gianlucabisesisocialmediamanager.space/aggiornamenti-telefono-app-quando-farli.html", testo: "<p>Aggiornare il telefono non significa inseguire ogni novità: significa mantenere sicure e funzionanti le app che usi per messaggi, foto, banca, lavoro e servizi pubblici. Questa lezione ti aiuta a distinguere aggiornamenti di sistema e aggiornamenti delle app, a prepararli bene e a capire quando rimandarli di poco è sensato. Rimandare per un viaggio o per batteria scarica è normale; ignorarli per mesi è un rischio.</p><p>Il sistema operativo riceve correzioni di sicurezza e miglioramenti generali. Le app si aggiornano dallo store ufficiale e possono risolvere blocchi, errori di accesso o incompatibilità con nuove versioni del sistema. Prima di un aggiornamento grande collega il telefono al Wi-Fi, mettilo in carica e controlla che ci sia spazio libero. Se devi partire o attendere una chiamata importante, programma l’installazione per la sera. Nelle impostazioni dello store puoi attivare l’aggiornamento automatico delle app su Wi-Fi.</p><ol><li>Controlla la batteria e collega il telefono alla corrente.</li><li>Usa una rete Wi-Fi stabile ed evita connessioni pubbliche per operazioni lunghe.</li><li>Verifica che esista un backup recente di foto e dati importanti.</li><li>Installa l’aggiornamento di sistema e non interrompere il riavvio.</li><li>Aggiorna le app dallo store ufficiale, partendo da quelle di sicurezza, banca e messaggistica.</li></ol><div class=\"lez-pratica\"><h3>In pratica</h3><p>Paolo rimanda sempre perché teme che il telefono resti occupato durante il lavoro. La domenica sera controlla il backup, mette il dispositivo in carica e avvia l’aggiornamento mentre è a casa. Al termine aggiorna anche le app: un problema di invio delle foto che durava da giorni si risolve senza cancellare nulla e senza perdere dati.</p></div><p><strong>Errori da evitare:</strong> non installare file di aggiornamento ricevuti via chat o scaricati da siti non ufficiali, non spegnere il telefono durante l’installazione e non cancellare un’app importante solo perché dopo l’aggiornamento chiede di accedere di nuovo. In quel caso controlla credenziali e eventuali avvisi ufficiali prima di intervenire.</p><p><strong>Consiglio in più:</strong> attiva gli aggiornamenti automatici delle app durante la notte, con telefono in carica e Wi-Fi, se questa abitudine è comoda per te. Controlla però ogni tanto che non siano fermi per mancanza di spazio o per un accesso allo store scaduto: “automatico” deve significare davvero aggiornato, non soltanto impostato molto tempo prima e mai più verificato.</p><div class=\"lez-riepilogo\"><h3>Da ricordare</h3><ul><li>Gli aggiornamenti chiudono falle e correggono errori.</li><li>Batteria, Wi-Fi, spazio e backup sono le quattro preparazioni.</li><li>Si può rimandare di poco, non ignorare a lungo.</li></ul></div>" },
    { pdf: "pdf-lezioni/smartphone-facile/lezione-3.pdf", t: "Firmare i documenti dal telefono: le soluzioni gratuite", u: "https://gianlucabisesisocialmediamanager.space/firmare-documenti-da-telefono.html", testo: "<p>Firmare un documento dal telefono può far risparmiare una stampa, una scansione e un viaggio, quando il destinatario accetta la firma digitale o l’immagine della firma su un PDF. Questa lezione distingue le situazioni semplici dalle pratiche importanti e mostra il procedimento generale con gli strumenti gratuiti più comuni. Per contratti rilevanti o documenti ufficiali, verifica sempre che tipo di firma viene richiesta.</p><p>Apri il PDF nell’app di archiviazione, nel lettore documenti o in un’app affidabile che offra “Firma” o “Compila e firma”. Puoi disegnare la firma con il dito o con una penna per schermo, posizionarla nel riquadro giusto e ridimensionarla. Salva una copia con un nome diverso, per esempio aggiungendo “firmato” e la data, così conservi anche il file originale non firmato. Prima di inviare, apri il PDF salvato e controlla pagina, firma, data e eventuali campi obbligatori rimasti vuoti.</p><ol><li>Verifica che il destinatario accetti quel tipo di firma.</li><li>Apri il PDF e scegli la funzione di compilazione o firma.</li><li>Disegna la firma con calma e posizionala nel campo corretto.</li><li>Compila data e altri dati richiesti, poi salva una copia nuova.</li><li>Riapri il file firmato e controlla ogni pagina prima dell’invio.</li></ol><div class=\"lez-pratica\"><h3>In pratica</h3><p>Un fornitore invia un modulo di conferma da restituire in giornata. Lo apri dal telefono, firmi nel riquadro in ultima pagina, aggiungi la data e salvi il file come “Conferma_Ordine_Firmato_2026-12-20.pdf”. Prima di inviarlo scorri tutte le pagine: la firma è visibile e nessun campo è vuoto, quindi il documento è pronto.</p></div><p><strong>Errori da evitare:</strong> non confondere una firma disegnata sul PDF con una firma elettronica qualificata o con SPID: hanno valori e usi diversi. Non inviare documenti firmati a indirizzi sbagliati e non caricare contratti riservati su siti sconosciuti che promettono firme gratuite. Se il documento riguarda casa, lavoro, finanziamenti o pratiche legali, chiedi conferma al professionista che ti segue.</p><p><strong>Consiglio in più:</strong> conserva insieme, nella stessa cartella, il file originale, la copia firmata e l’eventuale email di conferma del destinatario. In questo modo, se dopo mesi qualcuno chiede quale versione è stata inviata, puoi ricostruire la pratica senza cercare tra download, chat e allegati diversi con nomi quasi uguali.</p><div class=\"lez-riepilogo\"><h3>Da ricordare</h3><ul><li>Prima verifica che la firma sia accettata dal destinatario.</li><li>Salva il firmato come copia separata dall’originale.</li><li>Controlla tutte le pagine prima di inviare.</li></ul></div>" },
    { pdf: "pdf-lezioni/smartphone-facile/lezione-4.pdf", t: "Come registrare lo schermo del telefono per spiegare un servizio ai clienti", u: "https://gianlucabisesisocialmediamanager.space/registrare-schermo-telefono-spiegare-servizio.html", testo: "<p>Registrare lo schermo significa creare un breve video di ciò che fai sul telefono: aprire un’app, compilare un modulo o mostrare dove si trova un pulsante. Questa lezione serve a preparare spiegazioni chiare per clienti e familiari, senza riprendere informazioni private. Un buon video è breve, lento e mostra solo i passaggi necessari.</p><p>Prima di registrare, chiudi le notifiche o attiva “Non disturbare”, perché un messaggio personale potrebbe comparire sopra lo schermo. Apri la pagina di partenza e ripeti mentalmente la sequenza. Se il telefono lo permette, scegli se registrare anche la voce: parlare mentre tocchi i pulsanti aiuta chi guarda, ma è meglio provare in un ambiente silenzioso. Alcuni contenuti protetti, come app bancarie o video a pagamento, possono apparire neri nella registrazione: è una protezione normale e non va aggirata.</p><ol><li>Attiva “Non disturbare” e chiudi app o pagine private.</li><li>Apri la schermata iniziale e prepara i passaggi da mostrare.</li><li>Avvia la registrazione schermo dal pannello rapido o dalle impostazioni.</li><li>Esegui i tocchi lentamente, con brevi pause su ogni pulsante importante.</li><li>Ferma la registrazione, guarda il video e taglia inizio e fine se serve.</li></ol><div class=\"lez-pratica\"><h3>In pratica</h3><p>Una cliente non trova dove scaricare la ricevuta dall’app che usa per gli appuntamenti. Prepari un video di quaranta secondi: parti dalla schermata principale, tocchi “Prenotazioni”, apri l’appuntamento e mostri “Scarica ricevuta”. Prima di inviarlo controlli che non compaiano notifiche, nomi di altri clienti o dati personali; il video mostra solo il percorso utile.</p></div><p><strong>Errori da evitare:</strong> non registrare password mentre le digiti, codici di accesso, carte o conversazioni private. Non muoverti troppo in fretta e non creare video lunghi con lunghe attese: chi guarda perde il filo. Se devi mostrare un conto o un’area riservata, usa schermate di esempio o interrompi la registrazione nei passaggi sensibili.</p><p><strong>Consiglio in più:</strong> dai al video un nome chiaro prima di archiviarlo o inviarlo, per esempio “Come scaricare la ricevuta”. Se prepari più spiegazioni per i clienti, una piccola raccolta ordinata ti permette di ritrovare e riusare quella giusta, invece di registrare di nuovo gli stessi passaggi ogni volta che qualcuno fa la stessa domanda.</p><div class=\"lez-riepilogo\"><h3>Da ricordare</h3><ul><li>Prepara la sequenza e nascondi le notifiche prima di partire.</li><li>Passaggi lenti e video breve si capiscono meglio.</li><li>Controlla il video prima di inviarlo: niente dati privati.</li></ul></div>" },
    { pdf: "pdf-lezioni/smartphone-facile/lezione-5.pdf", t: "Come proteggere il telefono del negozio da furto e smarrimento dei dati", u: "https://gianlucabisesisocialmediamanager.space/proteggere-telefono-negozio-furto-dati.html", testo: "<p>Il telefono di un’attività contiene spesso email, foto dei clienti, app di pagamento, social e documenti: perderlo non significa perdere solo un oggetto. Questa lezione mette in ordine le protezioni da attivare prima che succeda e i passi da seguire se il telefono viene smarrito o rubato. La preparazione fa la differenza, perché nei primi minuti si possono bloccare accessi importanti.</p><p>Attiva sempre un blocco schermo sicuro con impronta, volto o codice non banale e imposta il blocco automatico dopo poco tempo. Controlla che la funzione di localizzazione e blocco a distanza dell’account sia attiva e prova ad accedere da un computer per sapere come funziona. Mantieni aggiornati sistema e app, fai backup regolari e non lasciare il telefono incustodito sul banco. Per le app più delicate usa, quando disponibile, la verifica in due passaggi e protezioni aggiuntive.</p><ol><li>Imposta blocco schermo sicuro e blocco automatico rapido.</li><li>Attiva localizzazione, suoneria a distanza e cancellazione remota dell’account.</li><li>Verifica backup recente e aggiornamenti installati.</li><li>Annota in un luogo sicuro marca, modello e codice IMEI del dispositivo.</li><li>Se lo perdi, localizza e blocca subito, cambia le password essenziali e fai denuncia.</li></ol><div class=\"lez-pratica\"><h3>In pratica</h3><p>Durante una consegna, il telefono del negozio resta sul furgone e non si trova più. Dal computer dell’ufficio il titolare lo localizza nelle vicinanze, lo fa suonare e lo ritrova sotto un sedile. Se fosse stato davvero rubato, lo stesso pannello avrebbe permesso di bloccarlo e mostrare un numero di contatto senza esporre i dati interni.</p></div><p><strong>Errori da evitare:</strong> non usare come codice la data di nascita o “1234”, non disattivare la localizzazione per risparmiare poca batteria e non provare a recuperare il telefono di persona se la posizione indica un luogo rischioso: rivolgiti alle forze dell’ordine. Non rimandare il cambio delle password se il telefono aveva accesso a email e pagamenti.</p><p><strong>Consiglio in più:</strong> separa, quando possibile, gli accessi più delicati: l’email principale e le app di pagamento meritano protezioni particolarmente curate, perché dalla posta si possono reimpostare molte password. Non lasciare codici scritti nella custodia del telefono e non condividere lo stesso codice di sblocco con troppe persone, nemmeno per comodità durante i turni.</p><div class=\"lez-riepilogo\"><h3>Da ricordare</h3><ul><li>Blocco schermo e localizzazione remota vanno attivati prima.</li><li>Backup e aggiornamenti riducono i danni di una perdita.</li><li>In caso di furto: blocca, proteggi gli account e fai denuncia.</li></ul></div>" },
    { pdf: "pdf-lezioni/smartphone-facile/lezione-6.pdf", t: "Stampare dal telefono in negozio: soluzioni semplici per etichette e avvisi", u: "https://gianlucabisesisocialmediamanager.space/stampare-da-telefono-negozio.html", testo: "<p>In negozio capita di dover stampare subito un’etichetta prezzo, un avviso per i clienti o un modulo compilato al telefono. Questa lezione organizza la stampa mobile in modo affidabile: stampante collegata alla stessa rete, file corretto e prova singola prima delle copie multiple. Con un minimo di metodo si evitano code, fogli adesivi sprecati e stampe inviate alla stampante di un altro reparto.</p><p>Controlla che la stampante sia accesa, con carta e inchiostro sufficienti, e che il telefono usi la stessa rete Wi-Fi del negozio. Apri il documento dall’app in cui si trova e usa Condividi o Stampa; se l’app non offre la stampa, esporta prima un PDF. Nell’anteprima scegli stampante, numero di copie, orientamento e formato. Per le etichette il formato è decisivo: una misura sbagliata può spostare testo e codici fuori dal bordo adesivo.</p><ol><li>Verifica stampante accesa, carta corretta e stessa rete Wi-Fi del telefono.</li><li>Apri il file e, se necessario, trasformalo in PDF stabile.</li><li>Seleziona la stampante del reparto giusto e guarda l’anteprima.</li><li>Imposta formato etichetta o foglio, orientamento e una sola copia iniziale.</li><li>Controlla allineamento e leggibilità, poi stampa le copie restanti.</li></ol><div class=\"lez-pratica\"><h3>In pratica</h3><p>Arriva una consegna e servono nuove etichette prezzo. Dal telefono apri il file preparato, scegli la stampante del magazzino e fai una prova su foglio comune tagliato alla stessa misura. Il prezzo è centrato e il codice si legge: solo allora carichi le etichette adesive e stampi la serie completa, senza sprechi.</p></div><p><strong>Errori da evitare:</strong> non affidarti alla memoria per il formato delle etichette, non lanciare stampe ripetute quando la coda è ferma e non lasciare documenti dei clienti nella stampante condivisa. Se nulla esce, controlla prima carta, rete e coda di stampa; riavviare tutto subito può cancellare il lavoro già inviato e rendere più difficile capire l’intoppo.</p><p><strong>Consiglio in più:</strong> tieni vicino alla stampante una piccola nota con rete Wi-Fi usata, formato carta più frequente e posizione dei fogli per etichette. Quando il lavoro è urgente e la stampa la lancia un collaboratore diverso dal solito, queste tre informazioni evitano tentativi a vuoto, fogli sprecati e chiamate per chiedere come era stato fatto l’ultima volta.</p><div class=\"lez-riepilogo\"><h3>Da ricordare</h3><ul><li>Stessa rete, stampante giusta e anteprima sono indispensabili.</li><li>Per le etichette fai una prova non adesiva.</li><li>Documenti stampati e coda vanno controllati fino alla fine.</li></ul></div>" }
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
},

// ================= Attivazioni giro 2026-12-25 =================
{
  id: "internet-senza-paura", area: "informatica-pc", stato: "attivo",
  titolo: "Internet senza paura: navigare e cercare bene",
  livello: "Base",
  descrizione: "Navigare senza paura e senza trappole: browser, schede e preferiti in ordine, estensioni da tenere e da evitare, ricerche che trovano davvero quello che serve e pagine tradotte in un attimo.",
  lezioni: [
    { t: "Cronologia del browser: gestirla e cancellarla quando serve", u: "https://www.vetrina2027.it/cronologia-del-browser-gestirla-e-cancellarla.html" },
    { t: "Estensioni del browser: quali mettere e quali evitare", u: "https://www.vetrina2027.it/estensioni-del-browser-quali-mettere-e-quali-evitare.html" },
    { t: "Preferiti e schede del browser: organizzarli una volta per tutte", u: "https://www.vetrina2027.it/preferiti-e-schede-del-browser-organizzarli.html" },
    { t: "Tradurre le pagine web nel browser, senza programmi in più", u: "https://www.vetrina2027.it/tradurre-le-pagine-web-nel-browser.html" },
    { t: "Test di velocità di Internet: capire i risultati senza farsi ingannare", u: "https://www.vetrina2027.it/test-di-velocita-internet-capire-i-risultati.html" },
    { t: "Cos'è un dominio e come scegliere il nome giusto", u: "https://gianlucabisesisocialmediamanager.space/cos-e-dominio-come-sceglierlo.html" },
  ],
  soglia: 80,
  domande: [
    { q: "Il browser è:", opzioni: ["Il programma con cui si naviga in Internet, come Chrome o Edge", "Un tipo di antivirus", "Il cavo della connessione"], corretta: 0, perche: "È la «finestra» su Internet: da lì si aprono siti, posta e servizi." },
    { q: "I preferiti (segnalibri) servono a:", opzioni: ["Cancellare la cronologia", "Salvare gli indirizzi utili per ritrovarli in un clic", "Navigare più veloci"], corretta: 1, perche: "Si salvano le pagine che tornano utili: banca, Comune, posta, senza cercarle ogni volta." },
    { q: "La cronologia del browser:", opzioni: ["Non esiste", "Registra i siti visitati: si può consultare e cancellare quando si vuole", "Si cancella da sola ogni ora"], corretta: 1, perche: "È l'elenco delle visite: utile per ritrovare una pagina, da pulire ogni tanto per privacy." },
    { q: "Un'estensione del browser va installata:", opzioni: ["Sempre, più ce ne sono meglio è", "Solo se serve davvero e viene da fonti affidabili", "Da qualsiasi pagina che la propone con un popup"], corretta: 1, perche: "Ogni estensione vede quello che fai online: poche, utili e affidabili." },
    { q: "Per cercare bene su Google conviene:", opzioni: ["Scrivere una frase lunghissima", "Usare poche parole precise: cosa cerchi e dove", "Scrivere solo «aiuto»"], corretta: 1, perche: "Parole precise danno risultati precisi: «idraulico Termini Imerese» batte «cerco uno che aggiusta»." },
    { q: "Una pagina in lingua straniera si può:", opzioni: ["Solo stampare", "Tradurre direttamente dal browser con la funzione apposita", "Leggere solo se si conosce la lingua"], corretta: 1, perche: "I browser moderni traducono la pagina in italiano in pochi secondi." },
    { q: "Il test di velocità della connessione misura soprattutto:", opzioni: ["La velocità di download, di upload e la reattività (ping)", "Il costo della bolletta", "La marca del router"], corretta: 0, perche: "Tre numeri che dicono se la linea va bene per videochiamate, film e lavoro." },
    { q: "L'indirizzo di un sito (dominio) è:", opzioni: ["Il nome che si digita per arrivare a quel sito, per esempio nome.it", "Un codice segreto", "Il numero di telefono del proprietario"], corretta: 0, perche: "È l'«indirizzo di casa» del sito: va scritto giusto, perché i siti falsi lo imitano quasi uguale." },
    { q: "Quando un sito chiede di «accettare tutti i cookie» senza spiegare:", opzioni: ["Si accetta sempre senza leggere", "Si può scegliere «solo necessari» o rifiutare quelli di profilazione", "Bisogna spegnere il computer"], corretta: 1, perche: "Quasi sempre esiste il pulsante per accettare solo i cookie necessari." },
    { q: "Navigare in incognito:", opzioni: ["Rende invisibili in rete", "Non salva cronologia e cookie su quel dispositivo, ma non nasconde chi sei al fornitore di Internet", "Blocca tutti i virus"], corretta: 1, perche: "Serve a non lasciare tracce su quel telefono o PC, non è un mantello dell'invisibilità." },
  ]
},
{
  id: "videochiamate-famiglia", area: "informatica-pc", stato: "attivo",
  titolo: "Videochiamate con figli e nipoti",
  livello: "Base",
  descrizione: "Vedere figli e nipoti lontani come fossero in salotto: videochiamate nitide con luce e audio giusti, chiamate anche quando il campo è poco, telefono collegato alla TV e assistente vocale per partire senza toccare nulla.",
  lezioni: [
    { t: "Videochiamate nitide: luce, audio e connessione", u: "https://www.vetrina2027.it/videochiamate-nitide-luce-audio-connessione.html" },
    { t: "Videochiamata professionale con i clienti: postura, luce e sfondo", u: "https://gianlucabisesisocialmediamanager.space/videochiamata-professionale-clienti.html" },
    { t: "Collegare il telefono alla TV: vedere le videochiamate in grande", u: "https://www.vetrina2027.it/collegare-telefono-tv-mirroring.html" },
    { t: "Comandi vocali e assistente sul telefono: farsi aiutare a voce", u: "https://www.vetrina2027.it/comandi-vocali-e-assistente-sul-telefono.html" },
    { t: "Chiamate Wi-Fi: telefonare anche quando non c'è campo", u: "https://www.vetrina2027.it/chiamate-wifi-quando-non-ce-campo.html" },
  ],
  soglia: 80,
  domande: [
    { q: "Per farsi vedere bene in videochiamata, la luce deve essere:", opzioni: ["Dietro le spalle, verso la webcam", "Davanti al viso, per esempio una finestra o una lampada di fronte", "Spenta, tanto la webcam vede tutto"], corretta: 1, perche: "Luce davanti = viso chiaro; luce dietro = sagoma scura irriconoscibile." },
    { q: "Se l'audio gracchia e va a scatti, spesso aiuta:", opzioni: ["Gridare più forte", "Avvicinarsi al router o collegarsi alla rete Wi-Fi di casa invece dei dati mobili", "Cambiare telefono"], corretta: 1, perche: "La videochiamata consuma connessione: un segnale Wi-Fi vicino e stabile risolve quasi tutto." },
    { q: "Gli auricolari durante una videochiamata:", opzioni: ["Peggiorano l'audio", "Migliorano ascolto e voce, perché il microfono è vicino alla bocca", "Servono solo per la musica"], corretta: 1, perche: "Voce più chiara e niente eco: una differenza enorme, soprattutto per chi sente poco." },
    { q: "La webcam o la fotocamera va posta:", opzioni: ["All'altezza degli occhi, guardando dritto", "Sul tavolo, puntata dal basso", "Dietro lo schermo"], corretta: 0, perche: "All'altezza degli occhi l'inquadratura è naturale, come parlare faccia a faccia." },
    { q: "Collegare il telefono alla TV per una videochiamata serve a:", opzioni: ["Vedere figli e nipoti in grande e sentirli dall'audio della TV", "Risparmiare la batteria", "Registrare la chiamata di nascosto"], corretta: 0, perche: "Per gli anziani è una svolta: schermo grande, volume alto, zero fatica." },
    { q: "Le chiamate Wi-Fi permettono di:", opzioni: ["Telefonare usando la rete Wi-Fi quando il segnale mobile è debole o assente", "Telefonare senza telefono", "Chiamare gratis in tutto il mondo senza limiti"], corretta: 0, perche: "In casa, dove spesso il campo è scarso, la voce passa dalla rete di casa: chiara e stabile." },
    { q: "Prima di una videochiamata importante conviene:", opzioni: ["Provare microfono e fotocamera con una chiamata di prova", "Non provare niente, tanto va sempre bene", "Spegnere il Wi-Fi"], corretta: 0, perche: "Due minuti di prova evitano i primi dieci minuti di «mi senti? non ti vedo»." },
    { q: "Se un familiare lontano non risponde alla videochiamata:", opzioni: ["Si riprova in continuazione per un'ora", "Si lascia un messaggio e si riprova più tardi, come con una telefonata normale", "È sicuramente successo qualcosa di grave"], corretta: 1, perche: "La videochiamata è una telefonata con la faccia: valgono le stesse buone maniere." },
    { q: "Con l'assistente vocale puoi avviare una chiamata:", opzioni: ["Solo se hai meno di 30 anni", "Dicendo il nome del contatto ad alta voce, senza cercare in rubrica", "Mai, è vietato"], corretta: 1, perche: "«Chiama mia figlia» e parte la chiamata: prezioso per chi fatica con schermi e icone piccole." },
    { q: "Lo sfondo dietro di te in videochiamata:", opzioni: ["Non si vede", "Si vede eccome: meglio ordinato e senza persone che passano in pigiama", "Deve essere uno studio televisivo"], corretta: 1, perche: "Uno sfondo semplice e ordinato fa concentrare sul viso, non sul disordine." },
  ]
},
{
  id: "posta-elettronica-az", area: "informatica-pc", stato: "attivo",
  titolo: "La posta elettronica dalla A alla Z",
  livello: "Base",
  descrizione: "La posta elettronica senza misteri: casella che non si blocca mai, etichette e filtri che ordinano da soli, firma professionale e i controlli per non far finire i tuoi messaggi nello spam.",
  lezioni: [
    { t: "Email piena: liberare Gmail e Outlook senza perdere messaggi", u: "https://www.vetrina2027.it/email-piena-liberare-gmail-outlook.html" },
    { t: "Organizzare la posta con etichette e filtri automatici", u: "https://www.vetrina2027.it/organizzare-posta-etichette-filtri-automatici.html" },
    { t: "Email piena o bloccata: come liberarla e non perdere messaggi", u: "https://gianlucabisesisocialmediamanager.space/email-piena-bloccata-liberarla.html" },
    { t: "Firma email professionale: cosa mettere sotto ogni messaggio", u: "https://gianlucabisesisocialmediamanager.space/firma-email-professionale-cosa-mettere.html" },
    { t: "Email professionale con il tuo dominio: perché e come", u: "https://gianlucabisesisocialmediamanager.space/email-professionale-dominio.html" },
    { t: "Email che finiscono in spam: cause e controlli", u: "https://gianlucabisesisocialmediamanager.space/email-finiscono-in-spam-cause.html" },
  ],
  soglia: 80,
  domande: [
    { q: "«Spam» o posta indesiderata è:", opzioni: ["La cartella dei messaggi importanti", "La posta pubblicitaria e truffaldina che i filtri separano dal resto", "Un tipo di allegato"], corretta: 1, perche: "Il filtro antispam intercetta quasi tutto: ogni tanto va controllato, perché può sbagliare." },
    { q: "Un filtro automatico della posta serve a:", opzioni: ["Cancellare tutto", "Spostare i messaggi in etichette o cartelle secondo regole che decidi tu", "Inviare risposte da solo"], corretta: 1, perche: "Per esempio: tutte le fatture in «Contabilità», le prenotazioni in «Clienti»: ordine senza fatica." },
    { q: "La casella segnala spazio esaurito. Il colpevole più frequente:", opzioni: ["Gli allegati pesanti di anni di messaggi, spam e cestino non svuotati", "Le email di testo", "La rubrica"], corretta: 0, perche: "Foto e documenti allegati occupano quasi tutto: si parte da lì, dopo una copia di sicurezza." },
    { q: "La firma in calce a ogni email professionale contiene:", opzioni: ["Nome, ruolo, attività e recapiti per ricontattarti", "Solo un aforisma", "La password in piccolo"], corretta: 0, perche: "Chiude ogni messaggio con i tuoi contatti: professionale e utile." },
    { q: "Se un tuo messaggio finisce nello spam dei destinatari, una causa può essere:", opzioni: ["L'oggetto tutto in maiuscolo con promesse esagerate e troppi link", "Scrivere di lunedì", "La firma con il telefono"], corretta: 0, perche: "I filtri penalizzano toni da imbonitore: oggetto normale e testo pulito arrivano in Posta in arrivo." },
    { q: "«CC» e «CCN» in un'email significano:", opzioni: ["Due tipi di allegati", "CC: copia visibile a tutti; CCN: copia nascosta, gli altri non vedono chi l'ha ricevuta", "Due cartelle"], corretta: 1, perche: "Il CCN protegge la privacy quando scrivi a tante persone che non si conoscono." },
    { q: "Un allegato da un mittente sconosciuto:", opzioni: ["Si apre per curiosità", "Non si apre: prima si verifica chi lo manda e perché", "Si inoltra a tutti per chiedere"], corretta: 1, perche: "Gli allegati sono il veicolo preferito dei virus: sconosciuto = non aprire." },
    { q: "Per ritrovare una vecchia email la strada più veloce è:", opzioni: ["Scorrere tutta la posta in arrivo", "La ricerca per mittente, oggetto o parola contenuta", "Chiedere al mittente di rimandarla"], corretta: 1, perche: "La lente di ricerca trova in secondi quello che a mano richiederebbe ore." },
    { q: "Le etichette (o cartelle) ben usate fanno sì che:", opzioni: ["La casella sembri più piena", "Ogni messaggio abbia un posto e si ritrovi al volo", "I messaggi si cancellino da soli"], corretta: 1, perche: "Un sistema semplice — poche etichette chiare — batte cento cartelle complicate." },
    { q: "Rispondere a un'email di lavoro entro un giorno lavorativo:", opzioni: ["È maleducazione, meglio far aspettare", "È buona prassi: chi scrive sa di essere stato letto, anche con due righe", "È obbligatorio solo per i comuni"], corretta: 1, perche: "Anche una risposta breve («ricevuto, domani ti confermo») vale più del silenzio." },
  ]
},
{
  id: "foto-computer-ordine", area: "informatica-pc", stato: "attivo",
  titolo: "Foto sul computer: archivio in ordine",
  livello: "Base",
  descrizione: "Migliaia di foto sparse tra telefono e computer diventano un archivio ordinato: cartelle per anno e occasione, copie sul cloud, album condivisi con la famiglia e il sistema per ritrovare ogni foto in dieci secondi.",
  lezioni: [
    { t: "Organizzare le foto dell'attività e della famiglia tra telefono e computer", u: "https://gianlucabisesisocialmediamanager.space/organizzare-foto-attivita-telefono-computer.html" },
    { t: "Foto sul cloud: l'archivio di famiglia sempre al sicuro", u: "https://www.vetrina2027.it/foto-sul-cloud-archivio-famiglia.html" },
    { t: "Album foto condivisi con famiglia e amici", u: "https://www.vetrina2027.it/album-foto-condivisi-famiglia-amici.html" },
    { t: "Google Drive, OneDrive o iCloud: scegliere il cloud giusto", u: "https://www.vetrina2027.it/google-drive-onedrive-icloud-scegliere-cloud.html" },
    { t: "Backup delle foto e dei documenti: la guida semplice", u: "https://gianlucabisesisocialmediamanager.space/backup-foto-documenti-attivita.html" },
  ],
  soglia: 80,
  domande: [
    { q: "Un buon sistema per ordinare le foto è:", opzioni: ["Tutto in un'unica cartella «Foto varie»", "Cartelle per anno e, dentro, per occasione: 2026 → Natale, Mare, Compleanni", "Un nome diverso inventato ogni volta"], corretta: 1, perche: "Anno + occasione: la struttura che ritrova tutto senza software speciali." },
    { q: "Il cloud per le foto significa:", opzioni: ["Le foto stanno solo sul telefono", "Una copia delle foto è conservata online e si raggiunge da telefono e computer", "Le foto si stampano da sole"], corretta: 1, perche: "Se il telefono si rompe, le foto restano: è una copia di sicurezza sempre aggiornata." },
    { q: "Prima di cancellare foto dal telefono per fare spazio:", opzioni: ["Si cancellano quelle che sembrano brutte", "Si verifica che la copia sul cloud o sul computer sia completa", "Si chiede in un gruppo"], corretta: 1, perche: "Prima la copia verificata, poi la cancellazione: i ricordi non si ricomprano." },
    { q: "Un album condiviso con la famiglia serve a:", opzioni: ["Far vedere e aggiungere le foto di un evento a tutti gli invitati, in un posto solo", "Nascondere le foto", "Risparmiare la batteria"], corretta: 0, perche: "Matrimoni, nascite, vacanze: ognuno mette le sue foto e tutti le hanno." },
    { q: "I doppioni di foto (la stessa foto salvata tre volte):", opzioni: ["Fanno numero, meglio tenerli", "Occupano spazio e creano confusione: si tiene la copia migliore", "Sono obbligatori"], corretta: 1, perche: "Una copia buona in archivio + la copia di sicurezza: il resto è zavorra." },
    { q: "Rinominare le foto importanti con nomi chiari:", opzioni: ["È tempo perso", "Aiuta a ritrovarle con la ricerca: «Battesimo Asia 2026» si trova, «IMG_4521» no", "Le rovina"], corretta: 1, perche: "Un nome che dice cosa, chi e quando trasforma la ricerca in un attimo." },
    { q: "La copia di sicurezza delle foto è completa solo se:", opzioni: ["L'hai fatta una volta nel 2020", "Si aggiorna da sola (cloud) o la rifai con regolarità (disco esterno)", "Sta sullo stesso telefono"], corretta: 1, perche: "Un backup vecchio di anni non salva le foto di oggi: automaticità o calendario." },
    { q: "Condividere una foto con un parente è più semplice con:", opzioni: ["Un collegamento all'album o alla foto, invece di allegati pesanti in email", "Una stampa spedita per posta", "Un fax"], corretta: 0, perche: "Il link arriva in un messaggio e si apre in un tocco, senza intasare caselle." },
    { q: "Le foto dei documenti (carta d'identità, tessere) sul telefono:", opzioni: ["Vanno condivise con tutti", "Vanno tenute in cartelle protette e condivise solo con chi deve averle", "Si possono pubblicare sui social"], corretta: 1, perche: "Sono dati sensibili: utili da avere a portata di mano, da proteggere come l'originale." },
    { q: "Per ritrovare «quella foto al mare di tre anni fa» in dieci secondi serve:", opzioni: ["Una memoria prodigiosa", "Archivio per anni e occasioni + ricerca per nome", "Scorrere 8.000 foto"], corretta: 1, perche: "È il motivo per cui si ordina: il tempo si spende una volta, il beneficio è per sempre." },
  ]
},
{
  id: "calendario-contenuti", area: "social-marketing", stato: "attivo",
  titolo: "Il calendario dei contenuti del mese",
  livello: "Base",
  descrizione: "Mai più «oggi cosa pubblico?»: il metodo per preparare un mese di post in poche ore — idee, rubriche fisse, giorni e orari giusti e come riutilizzare ogni contenuto su tutti i canali senza rifarlo da capo.",
  lezioni: [
    { t: "Calendario dei contenuti del mese: come prepararlo in un pomeriggio", u: "https://gianlucabisesisocialmediamanager.space/calendario-contenuti-mese-post.html" },
    { t: "Calendario editoriale 2027 su un foglio solo", u: "https://gianlucabisesisocialmediamanager.space/calendario-editoriale-2027-un-foglio.html" },
    { t: "Ogni quanto pubblicare sui social: le frequenze che funzionano", u: "https://gianlucabisesisocialmediamanager.space/ogni-quanto-pubblicare-social.html" },
    { t: "Orari migliori per pubblicare: quando i tuoi clienti sono online", u: "https://gianlucabisesisocialmediamanager.space/orari-migliori-pubblicare.html" },
    { t: "Pianificare un mese di social con 12 post pronti", u: "https://gianlucabisesisocialmediamanager.space/pianificare-gennaio-social-12-post.html" },
    { t: "Riutilizzare un contenuto su tutti i social senza rifarlo", u: "https://gianlucabisesisocialmediamanager.space/riutilizzare-contenuto-tutti-social.html" },
  ],
  soglia: 80,
  domande: [
    { q: "Un calendario dei contenuti è:", opzioni: ["Un elenco di compleanni", "La pianificazione anticipata di cosa pubblicare, giorno per giorno", "Un obbligo di Facebook"], corretta: 1, perche: "Si decide prima, con calma: pubblicare diventa un gesto di cinque minuti." },
    { q: "Le rubriche fisse (per esempio il lunedì il consiglio, il venerdì il lavoro della settimana) aiutano perché:", opzioni: ["Riempiono e basta", "Danno un ritmo riconoscibile e le idee arrivano più facili", "Sono obbligatorie per legge"], corretta: 1, perche: "Il pubblico le aspetta e tu non parti mai da un foglio bianco." },
    { q: "La frequenza giusta di pubblicazione per una piccola attività è quella:", opzioni: ["Di dieci post al giorno", "Che riesci a mantenere con costanza: meglio 3 buoni a settimana che 20 in un giorno e poi il silenzio", "Di un post all'anno"], corretta: 1, perche: "La costanza batte le fiammate: l'algoritmo e i clienti premiano la regolarità." },
    { q: "Gli orari migliori per pubblicare si scoprono:", opzioni: ["Copiando un concorrente di Milano", "Dalle statistiche dei tuoi canali: quando i tuoi follower sono attivi", "A caso"], corretta: 1, perche: "Ogni pubblico ha i suoi orari: i dati della tua Pagina te li dicono gratis." },
    { q: "Un contenuto ben fatto si può riutilizzare:", opzioni: ["Solo una volta", "Su più canali e in formati diversi: post, storia, reel, articolo", "Mai, è vietato"], corretta: 1, perche: "La foto di un lavoro diventa post, storia, reel e scheda Google: un'ora di lavoro, quattro uscite." },
    { q: "Preparare i post in anticipo (in blocco) fa risparmiare:", opzioni: ["Solo carta", "Tempo e stress: un pomeriggio al mese invece di pensarci ogni giorno", "Follower"], corretta: 1, perche: "È il segreto di chi pubblica con costanza pur avendo un negozio da mandare avanti." },
    { q: "Nel calendario vanno segnati anche:", opzioni: ["Solo i post di vendita", "Feste, ricorrenze locali, stagioni e scadenze della tua attività", "I post dei concorrenti"], corretta: 1, perche: "Natale, sagra del paese, saldi: sono i momenti in cui i contenuti rendono di più." },
    { q: "Se un giorno salta un post programmato:", opzioni: ["È una tragedia", "Si recupera al giro dopo: conta la regolarità nel tempo, non la perfezione", "Bisogna chiudere la Pagina"], corretta: 1, perche: "Un buco non rovina nulla: rovinerebbe smettere del tutto." },
    { q: "Le idee per i post si trovano soprattutto:", opzioni: ["Aspettando l'ispirazione", "Nelle domande dei clienti, nei lavori fatti e nelle foto di ogni giorno", "Copiando i grandi marchi"], corretta: 1, perche: "La tua attività produce contenuti ogni giorno: basta fotografarli e annotarli." },
    { q: "A fine mese, guardare le statistiche dei post serve a:", opzioni: ["Niente, sono numeri freddi", "Capire quali contenuti piacciono e farne di più il mese dopo", "Litigare con Facebook"], corretta: 1, perche: "Il calendario migliora mese dopo mese se lo correggi con i dati veri." },
  ]
},
{
  id: "gruppi-facebook-locali", area: "social-marketing", stato: "attivo",
  titolo: "Gruppi Facebook locali senza fare spam",
  livello: "Base",
  descrizione: "I gruppi Facebook della tua zona sono piazze piene di clienti: come entrarci bene, farsi conoscere aiutando, collaborare con le attività vicine e promuovere senza farsi bannare come spammer.",
  lezioni: [
    { t: "Gruppi Facebook locali senza fare spam: le regole che funzionano", u: "https://gianlucabisesisocialmediamanager.space/gruppi-facebook-locali-senza-spam.html" },
    { t: "Collaborare con le attività del quartiere sui social", u: "https://gianlucabisesisocialmediamanager.space/collaborare-attivita-quartiere-social.html" },
    { t: "Contest e giveaway sui social locali: come farli in regola", u: "https://gianlucabisesisocialmediamanager.space/contest-giveaway-legale-social-locali.html" },
    { t: "Rispondere bene ai commenti sui social: toni e tempi", u: "https://gianlucabisesisocialmediamanager.space/commenti-social-rispondere-bene.html" },
    { t: "Eventi e sagre locali: come farsi trovare dall'attività", u: "https://gianlucabisesisocialmediamanager.space/eventi-sagre-locali-attivita.html" },
  ],
  soglia: 80,
  domande: [
    { q: "Nei gruppi Facebook locali, il comportamento che funziona è:", opzioni: ["Pubblicare la stessa pubblicità in dieci gruppi ogni giorno", "Partecipare, aiutare, rispondere: e ogni tanto presentare la propria attività", "Non scrivere mai"], corretta: 1, perche: "Chi aiuta viene ricordato; chi fa solo pubblicità viene ignorato o bannato." },
    { q: "Prima di pubblicare in un gruppo bisogna:", opzioni: ["Leggere le regole del gruppo e presentarsi", "Cambiare nome al profilo", "Taggare tutti gli amministratori"], corretta: 0, perche: "Ogni gruppo ha regole sue: rispettarle è la condizione per restarci." },
    { q: "«Spam» nei gruppi significa:", opzioni: ["Scrivere in italiano", "Messaggi pubblicitari ripetuti e fuori tema, uguali ovunque", "Rispondere ai commenti"], corretta: 1, perche: "Lo spam annoia e fa scattare segnalazioni e rimozioni: è l'opposto della promozione." },
    { q: "Collaborare con altre attività della zona sui social porta:", opzioni: ["Solo confusione", "Pubblici che si incrociano: i suoi clienti scoprono te e viceversa", "Costi obbligatori"], corretta: 1, perche: "Il panettiere e il fioraio che si citano a vicenda si scambiano fiducia e clienti." },
    { q: "Un contest (concorso a premi) sui social va fatto:", opzioni: ["Promettendo premi che non esistono", "In regola: regole chiare, premio vero e rispetto delle norme della piattaforma", "Solo a voce"], corretta: 1, perche: "Trasparenza totale: un contest scorretto distrugge la fiducia e può costare sanzioni." },
    { q: "Se in un gruppo qualcuno chiede «conoscete un bravo...?» del tuo mestiere:", opzioni: ["Ignori", "È il momento migliore per farti avanti con una risposta utile e senza esagerare", "Rispondi con dieci link"], corretta: 1, perche: "La richiesta esplicita è oro: risposta gentile, concreta, con il modo per contattarti." },
    { q: "Rispondere ai commenti negativi nei gruppi:", opzioni: ["Con insulti, per farsi rispettare", "Con calma e fatti: chi legge giudica il tuo comportamento, non solo il commento", "Cancellando il profilo"], corretta: 1, perche: "Una risposta serena davanti a tutti vale più di mille pubblicità." },
    { q: "Per un evento o una sagra locale, sui social conviene:", opzioni: ["Non dire nulla", "Preparare contenuti prima, durante e dopo: attese, foto dal vivo e ringraziamenti", "Pubblicare solo l'anno dopo"], corretta: 1, perche: "Tre tempi, tre occasioni di visibilità con lo stesso evento." },
    { q: "Presentare la propria attività in un gruppo è più efficace se:", opzioni: ["È solo un volantino con i prezzi", "Racconta un lavoro fatto, un consiglio utile o una storia vera, con la firma dell'attività", "È scritta tutta in maiuscolo"], corretta: 1, perche: "Le storie e l'utilità si leggono; i volantini si scorrono via." },
    { q: "Farsi bannare da un gruppo locale significa:", opzioni: ["Niente, ce ne sono altri", "Perdere la piazza dove i tuoi clienti si scambiano consigli: un danno vero", "Un complimento"], corretta: 1, perche: "I gruppi di paese sono canali preziosi e fragili: la reputazione lì vale oro." },
  ]
},
{
  id: "fotografare-prodotti-telefono", area: "social-marketing", stato: "attivo",
  titolo: "Fotografare i prodotti con il telefono",
  livello: "Base",
  descrizione: "Foto di prodotti che vendono, con il solo telefono: luce naturale, sfondi puliti, foto prima/dopo, prezzi leggibili su WhatsApp e i ritocchi essenziali con strumenti gratuiti come Canva.",
  lezioni: [
    { t: "Foto dei prodotti per l'e-commerce: la luce naturale che vende", u: "https://gianlucabisesisocialmediamanager.space/foto-prodotti-ecommerce-luce-naturale.html" },
    { t: "Foto per i social con il telefono: inquadrature che funzionano", u: "https://gianlucabisesisocialmediamanager.space/foto-social-con-telefono.html" },
    { t: "Foto, prezzi e vendite su WhatsApp in 30 minuti", u: "https://gianlucabisesisocialmediamanager.space/foto-prezzi-vendite-whatsapp-30-minuti.html" },
    { t: "Foto e video per vendere su Marketplace e nei gruppi", u: "https://gianlucabisesisocialmediamanager.space/foto-video-vendere-marketplace-gruppi.html" },
    { t: "Usare Canva per locandine e listini dall'aspetto professionale", u: "https://gianlucabisesisocialmediamanager.space/usare-canva-locandine-listini-professionale.html" },
  ],
  soglia: 80,
  domande: [
    { q: "La luce migliore per fotografare un prodotto col telefono è:", opzioni: ["Il flash sparato da vicino", "La luce naturale vicino a una finestra, senza sole diretto sul prodotto", "Il buio con una torcia"], corretta: 1, perche: "Luce morbida e diffusa: colori veri, niente riflessi e ombre dure." },
    { q: "Lo sfondo della foto di un prodotto deve essere:", opzioni: ["La vetrina in disordine", "Pulito e neutro, perché il protagonista è il prodotto", "Sempre nero"], corretta: 1, perche: "Meno distrazioni ci sono, più l'occhio cade sul prodotto e sul prezzo." },
    { q: "Prima di scattare conviene sempre:", opzioni: ["Comprare una fotocamera professionale", "Pulire la lente del telefono e il prodotto da fotografare", "Scattare 100 foto a caso"], corretta: 1, perche: "Lente unta = foto velate: un gesto da due secondi che cambia tutto." },
    { q: "Le foto «prima e dopo» di un lavoro funzionano perché:", opzioni: ["Sono di moda", "Mostrano la trasformazione vera: la prova più convincente del tuo lavoro", "Nascondono i difetti"], corretta: 1, perche: "Prima/dopo è la pubblicità più onesta: il risultato parla da solo." },
    { q: "Su WhatsApp, una foto con prezzo funziona se:", opzioni: ["Il prezzo si indovina", "Prezzo leggibile, prodotto chiaro e un messaggio breve con come ordinare", "Ci sono dieci foto uguali"], corretta: 1, perche: "Il cliente decide in tre secondi: chiarezza o passa oltre." },
    { q: "Per vendere su Marketplace, le foto devono essere:", opzioni: ["Di repertorio da Internet", "Del prodotto vero che vendi, da più angolazioni e con eventuali difetti dichiarati", "Solo la scatola chiusa"], corretta: 1, perche: "Foto vere e oneste = meno contestazioni e più fiducia." },
    { q: "Un piccolo ritocco foto accettabile è:", opzioni: ["Cambiare il colore del prodotto", "Regolare luce e ritaglio senza alterare il prodotto reale", "Cancellare i difetti gravi"], corretta: 1, perche: "Si migliora la foto, non si falsifica la merce: la fiducia è il capitale." },
    { q: "Con Canva (strumento gratuito) puoi creare:", opzioni: ["Solo biglietti da visita", "Locandine, listini e grafiche social dall'aspetto professionale partendo da modelli pronti", "Siti web completi"], corretta: 1, perche: "Modelli pronti + le tue foto e i tuoi testi: grafica dignitosa in pochi minuti." },
    { q: "L'inquadratura migliore si trova:", opzioni: ["Scattando una sola foto dall'alto", "Provando due o tre angolazioni e scegliendo la più chiara", "Fotografando da lontanissimo"], corretta: 1, perche: "Tre scatti costano dieci secondi e la differenza tra loro è enorme." },
    { q: "Le foto dei prodotti vanno archiviate:", opzioni: ["Nella galleria in mezzo alle foto di famiglia", "In una cartella dedicata, pronte da riusare per sito, social e listini", "Solo nella chat con un cliente"], corretta: 1, perche: "Un archivio prodotti ordinato fa risparmiare tempo a ogni pubblicazione." },
  ]
},
{
  id: "home-banking-sicuro", area: "sicurezza-online", stato: "attivo",
  titolo: "Home banking senza rischi",
  livello: "Base",
  descrizione: "Conto e pagamenti dal telefono senza rischi: app ufficiale della banca, pagamenti contactless e bollette online, e le difese contro la truffa della finta banca che chiama o scrive.",
  lezioni: [
    { t: "Comprare online in sicurezza: pagamenti e resi", u: "https://www.vetrina2027.it/comprare-online-in-sicurezza-pagamenti-resi.html" },
    { t: "Pagamenti contactless e con il telefono (NFC): come funzionano", u: "https://www.vetrina2027.it/pagamenti-contactless-telefono-nfc.html" },
    { t: "Pagare bollette e multe online senza code", u: "https://www.vetrina2027.it/pagare-bollette-multe-online.html" },
    { t: "Truffe telefoniche e finta banca: difendersi dallo spoofing", u: "https://www.vetrina2027.it/truffe-telefoniche-spoofing-banca.html" },
    { t: "Riconoscere email e SMS truffa: i segnali che non mentono", u: "https://www.vetrina2027.it/riconoscere-email-sms-truffa.html" },
  ],
  soglia: 80,
  domande: [
    { q: "L'app della banca si scarica:", opzioni: ["Da un link arrivato via SMS", "Solo dallo store ufficiale del telefono, cercando il nome esatto della banca", "Da qualsiasi sito che la offre"], corretta: 1, perche: "Le app false imitano quelle vere: lo store ufficiale e il nome esatto sono la garanzia." },
    { q: "La banca ti chiama e chiede PIN, password o codici di conferma. È:", opzioni: ["Normale, è la banca", "Una truffa: la banca non chiede mai quei dati per telefono", "Un controllo annuale"], corretta: 1, perche: "Chi chiede codici vuole autorizzare operazioni a nome tuo: riaggancia e chiama tu la banca." },
    { q: "Il pagamento contactless con carta o telefono:", opzioni: ["È insicuro per definizione", "Per importi piccoli non chiede PIN; sopra una soglia sì: comodo e con limiti che proteggono", "Funziona senza conto"], corretta: 1, perche: "Le soglie senza PIN sono basse e i movimenti si vedono subito nell'app: controllarli è l'abitudine chiave." },
    { q: "Pagare le bollette online conviene perché:", opzioni: ["Costa sempre di più", "Evita code e ritardi, con ricevuta conservata e domiciliazione possibile", "È obbligatorio"], corretta: 1, perche: "Ricevuta digitale archiviata e niente più file alle Poste: e con l'addebito automatico non scade nulla." },
    { q: "Un SMS «dalla banca» con un link per «sbloccare il conto»:", opzioni: ["Va cliccato subito", "Non si clicca: si apre l'app ufficiale o si chiama il numero sul retro della carta", "Si inoltra agli amici"], corretta: 1, perche: "Il link porta a un sito falso identico: si entra sempre dall'app o dall'indirizzo digitato a mano." },
    { q: "Lo spoofing telefonico è:", opzioni: ["Un guasto del telefono", "La falsificazione del numero chiamante: sul display appare la banca, ma chiama un truffatore", "Un abbonamento a pagamento"], corretta: 1, perche: "Il numero sul display non prova nulla: per questo i codici non si danno mai a chi chiama." },
    { q: "Controllare spesso i movimenti del conto serve a:", opzioni: ["Niente, la banca controlla tutto", "Accorgersi subito di addebiti strani e bloccare la carta in tempo", "Avere più interessi"], corretta: 1, perche: "Un controllo a settimana di due minuti è la difesa più efficace che esista." },
    { q: "Per le operazioni importanti della banca è più sicuro usare:", opzioni: ["Il Wi-Fi pubblico del bar", "La rete di casa o i dati del proprio telefono", "Il computer di un internet point"], corretta: 1, perche: "Sulle reti pubbliche aperte i dati possono essere intercettati: per la banca, rete propria." },
    { q: "Le notifiche dell'app della banca per ogni movimento:", opzioni: ["Disturbano e basta", "Vanno attivate: ogni spesa o addebito ti arriva subito e gli estranei si scoprono in un minuto", "Consumano la batteria in modo grave"], corretta: 1, perche: "È un antifurto in tempo reale, gratuito: attivarle è la prima cosa da fare." },
    { q: "Un bonifico a uno sconosciuto che «ti rimborserà domani il doppio»:", opzioni: ["È un'occasione", "È una truffa certa: i soldi inviati con bonifico istantaneo non tornano indietro", "Si fa solo con importi piccoli"], corretta: 1, perche: "Nessuno regala soldi: le promesse di guadagno facile sono l'esca più vecchia del mondo." },
  ]
},
{
  id: "wifi-casa-sicuro", area: "sicurezza-online", stato: "attivo",
  titolo: "Wi-Fi di casa sicuro e veloce",
  livello: "Base",
  descrizione: "La rete di casa fatta bene: password del Wi-Fi cambiata e robusta, rete separata per gli ospiti, router nella posizione giusta e aggiornato, e come coprire le stanze dove il segnale non arriva.",
  lezioni: [
    { t: "Cambiare la password del Wi-Fi di casa e proteggere la rete", u: "https://www.vetrina2027.it/cambiare-password-wifi-casa-proteggere-rete.html" },
    { t: "Rete ospiti del Wi-Fi di casa: a cosa serve e come attivarla", u: "https://www.vetrina2027.it/rete-ospiti-wifi-di-casa-a-cosa-serve.html" },
    { t: "Wi-Fi di casa lento: la posizione del router cambia tutto", u: "https://www.vetrina2027.it/wifi-casa-lento-posizione-router.html" },
    { t: "Wi-Fi mesh e ripetitori: coprire tutta la casa", u: "https://www.vetrina2027.it/wifi-mesh-e-ripetitori-coprire-tutta-casa.html" },
    { t: "Aggiornare il router: perché farlo e come", u: "https://www.vetrina2027.it/aggiornare-il-router-perche-e-come-farlo.html" },
    { t: "Canale Wi-Fi e interferenze dei vicini: come migliorare il segnale", u: "https://www.vetrina2027.it/canale-wifi-e-interferenze-dei-vicini.html" },
  ],
  soglia: 80,
  domande: [
    { q: "La password del Wi-Fi lasciata com'era dalla fabbrica (scritta sotto il router):", opzioni: ["È la più sicura", "Va cambiata con una propria, lunga e non banale: quella di fabbrica è nota o prevedibile", "Non si può cambiare"], corretta: 1, perche: "Le password predefinite seguono schemi conosciuti dai malintenzionati." },
    { q: "La rete «ospiti» del router serve a:", opzioni: ["Far navigare gli ospiti tenendoli separati dai tuoi computer e dispositivi", "Aumentare la bolletta", "Nascondere la rete"], corretta: 0, perche: "Ospiti connessi ma isolati: se il loro telefono ha un virus, la tua rete resta protetta." },
    { q: "Il router va posizionato:", opzioni: ["Chiuso in un mobiletto in un angolo", "In posizione centrale e rialzata, lontano da muri spessi e apparecchi che disturbano", "Vicino al microonde"], corretta: 1, perche: "Il segnale si espande in cerchio: centro casa e in alto battono angolo e pavimento." },
    { q: "I ripetitori o i sistemi mesh servono quando:", opzioni: ["La casa è piccola", "Il segnale non arriva in alcune stanze: lo estendono dove manca", "Si vuole pagare di più"], corretta: 1, perche: "Case grandi o su più piani: la copertura si porta dove serve, senza cavi." },
    { q: "Aggiornare il firmware del router:", opzioni: ["Non serve a nulla", "Corregge falle di sicurezza e problemi: il router è la porta di casa della tua rete", "Cancella la password Wi-Fi dei vicini"], corretta: 1, perche: "Un router non aggiornato è una porta con la serratura vecchia." },
    { q: "Il canale Wi-Fi è:", opzioni: ["Il numero del contratto", "La «corsia» su cui viaggia la tua rete: se i vicini usano la stessa, ci si disturba a vicenda", "Un canale TV"], corretta: 1, perche: "Cambiare corsia, quando è affollata, può velocizzare tutto senza spendere un euro." },
    { q: "Condividere la password del Wi-Fi principale con chiunque passi da casa:", opzioni: ["È buona educazione", "Espone la rete: meglio la rete ospiti, o il QR dedicato", "È obbligatorio"], corretta: 1, perche: "La rete ospiti nasce per questo: ospitalità sì, chiavi di casa no." },
    { q: "Un segnale Wi-Fi debole in una stanza può dipendere da:", opzioni: ["Il colore delle pareti", "Muri spessi, distanza e ostacoli tra router e dispositivo", "La marca del telefono"], corretta: 1, perche: "Cemento armato e specchi attenuano molto il segnale: posizione e ripetitori risolvono." },
    { q: "Se il Wi-Fi di casa sparisce all'improvviso, la prima prova è:", opzioni: ["Chiamare un tecnico a pagamento", "Spegnere e riaccendere il router dopo una decina di secondi", "Comprare un router nuovo"], corretta: 1, perche: "Il riavvio del router risolve la maggioranza dei blocchi: è sempre la prima mossa." },
    { q: "Il nome della rete (SSID) con nome e cognome del proprietario:", opzioni: ["È comodo per gli ospiti", "Racconta a tutto il vicinato di chi è quella rete: meglio un nome neutro", "È obbligatorio"], corretta: 1, perche: "Un nome neutro non dà informazioni a chi cerca reti da attaccare." },
  ]
},
{
  id: "backup-ricordi-famiglia", area: "sicurezza-online", stato: "attivo",
  titolo: "Backup di foto e ricordi di famiglia",
  livello: "Base",
  descrizione: "I ricordi di famiglia non devono dipendere da un solo telefono: backup automatico di foto, contatti e chat, la scelta del cloud giusto e la copia su disco esterno che protegge da tutto.",
  lezioni: [
    { t: "Backup del telefono: foto, contatti e chat al sicuro", u: "https://www.vetrina2027.it/backup-telefono-foto-contatti-chat.html" },
    { t: "Foto sul cloud: l'archivio di famiglia", u: "https://www.vetrina2027.it/foto-sul-cloud-archivio-famiglia.html" },
    { t: "Disco esterno e backup del computer di casa", u: "https://www.vetrina2027.it/disco-esterno-e-backup-del-computer-a-casa.html" },
    { t: "Google Drive, OneDrive o iCloud: scegliere il cloud", u: "https://www.vetrina2027.it/google-drive-onedrive-icloud-scegliere-cloud.html" },
    { t: "Backup automatico del telefono su cloud, in sicurezza", u: "https://gianlucabisesisocialmediamanager.space/backup-automatico-telefono-cloud-sicurezza.html" },
  ],
  soglia: 80,
  domande: [
    { q: "Fare il backup significa:", opzioni: ["Spegnere il telefono la notte", "Avere una copia di sicurezza di foto, contatti e documenti in un secondo posto", "Cancellare i file vecchi"], corretta: 1, perche: "Telefono perso o rotto con backup = un brutto giorno; senza backup = ricordi persi per sempre." },
    { q: "Il backup automatico sul cloud è prezioso perché:", opzioni: ["Costa molto", "Lavora da solo ogni giorno: non dipende dalla tua memoria", "Occupa il telefono"], corretta: 1, perche: "Il miglior backup è quello che non devi ricordarti di fare." },
    { q: "La regola delle due copie dice:", opzioni: ["Una copia basta se è recente", "Almeno due copie in posti diversi, per esempio cloud e disco esterno", "Le copie si fanno solo a Natale"], corretta: 1, perche: "Cloud + disco esterno: per perdere tutto dovrebbero guastarsi entrambi insieme." },
    { q: "Il disco esterno con le copie va conservato:", opzioni: ["Sempre collegato e accanto al computer", "Separato dal computer, in un altro posto della casa o da un familiare", "Nel cassetto insieme alle pile scariche"], corretta: 1, perche: "Furto o incendio nella stessa stanza colpirebbero originale e copia insieme." },
    { q: "Contatti e chat (per esempio WhatsApp) nel backup:", opzioni: ["Non si possono salvare", "Si possono includere: rubrica e conversazioni si ripristinano sul telefono nuovo", "Si salvano solo le foto"], corretta: 1, perche: "Cambiare telefono senza perdere numeri e chat è possibile: basta il backup attivo prima." },
    { q: "Scegliere il cloud giusto dipende da:", opzioni: ["Il colore dell'icona", "Telefono che usi, spazio che serve e costo: l'importante è usarne uno con costanza", "Quello che usa il vicino"], corretta: 1, perche: "iCloud per iPhone, Google per Android sono le strade naturali: continuità batte perfezione." },
    { q: "Ogni tanto il backup va:", opzioni: ["Dato per scontato", "Verificato: aprire la copia e controllare che le foto recenti ci siano davvero", "Stampato"], corretta: 1, perche: "Un backup che non si è mai controllato potrebbe essere fermo da mesi." },
    { q: "Le foto dei nipoti arrivate su WhatsApp:", opzioni: ["Sono al sicuro perché sono in chat", "Vanno salvate nell'archivio: le chat si cancellano e i telefoni si cambiano", "Si ritrovano sempre"], corretta: 1, perche: "La chat non è un archivio: ciò che conta si salva nelle foto e nel backup." },
    { q: "Se il telefono cade in acqua e non si accende più, con il backup attivo:", opzioni: ["Hai perso tutto comunque", "Sul telefono nuovo ritrovi foto, contatti e gran parte delle app e delle chat", "Devi ricomprare anche il numero"], corretta: 1, perche: "È esattamente per questo giorno che il backup esiste." },
    { q: "Lo spazio gratuito dei cloud prima o poi:", opzioni: ["È infinito", "Finisce: foto e video crescono, e un piccolo piano a pagamento o il disco esterno risolvono", "Si libera da solo"], corretta: 1, perche: "Pochi euro l'anno per i ricordi di una vita: tra le spese meglio spese." },
  ]
},
{
  id: "telefono-rubato-cosa-fare", area: "sicurezza-online", stato: "attivo",
  titolo: "Il telefono perso o rubato: cosa fare subito",
  livello: "Base",
  descrizione: "Telefono perso o rubato: le mosse in ordine giusto — localizzarlo, bloccarlo, proteggere conti e chat, bloccare la SIM e fare denuncia — e le protezioni da attivare prima, quando tutto è tranquillo.",
  lezioni: [
    { t: "Telefono perso o rubato: cosa fare subito, in ordine", u: "https://www.vetrina2027.it/telefono-perso-rubato-cosa-fare.html" },
    { t: "Proteggere il telefono da furto e smarrimento dei dati", u: "https://gianlucabisesisocialmediamanager.space/proteggere-telefono-negozio-furto-dati.html" },
    { t: "Bloccare le app con impronta o PIN: la seconda serratura", u: "https://www.vetrina2027.it/bloccare-le-app-con-impronta-o-pin.html" },
    { t: "GPS e posizione: condividerla in sicurezza con chi vuoi tu", u: "https://www.vetrina2027.it/gps-posizione-condividere-in-sicurezza.html" },
    { t: "Cartella sicura e file privati sul telefono", u: "https://www.vetrina2027.it/cartella-sicura-e-file-privati-sul-telefono.html" },
  ],
  soglia: 80,
  domande: [
    { q: "Appena ti accorgi che il telefono è sparito, la prima mossa è:", opzioni: ["Aspettare domani", "Provarlo a localizzare e bloccare da un computer o da un altro telefono, con le funzioni dell'account", "Cambiare numero e pace"], corretta: 1, perche: "Localizzazione e blocco da remoto funzionano solo se attivati prima: ogni minuto conta." },
    { q: "Il blocco schermo con impronta, volto o PIN serve a:", opzioni: ["Accendere prima il telefono", "Impedire a chi trova il telefono di entrare in foto, chat e conti", "Risparmiare batteria"], corretta: 1, perche: "È la serratura di casa: senza, un telefono perso è un portafoglio aperto." },
    { q: "Bloccare la SIM dall'operatore serve a:", opzioni: ["Niente", "Impedire che il tuo numero riceva i codici di accesso ai tuoi conti e venga usato da altri", "Trovare il telefono"], corretta: 1, perche: "I codici via SMS arrivano sulla SIM: bloccarla chiude quella porta." },
    { q: "La denuncia di smarrimento o furto:", opzioni: ["Non serve mai", "Serve per le pratiche (documenti, SIM, assicurazioni) e va fatta appena possibile", "Si fa solo se il telefono costa più di 1.000 euro"], corretta: 1, perche: "È il documento che fa fede per ogni passaggio successivo." },
    { q: "Le app più delicate (banca, posta) possono avere:", opzioni: ["Lo stesso PIN del telefono, tanto basta", "Un blocco aggiuntivo con impronta o PIN proprio: una seconda serratura", "Nessuna protezione, per comodità"], corretta: 1, perche: "Anche con il telefono sbloccato in mano a un estraneo, la banca resta chiusa." },
    { q: "Condividere la posizione con un familiare fidato aiuta a:", opzioni: ["Controllarsi a vicenda in modo ossessivo", "Ritrovare il telefono e sapere che una persona cara è arrivata", "Consumare la batteria in un'ora"], corretta: 1, perche: "Condivisione scelta e revocabile: utile in viaggio e nelle emergenze." },
    { q: "Nella cartella sicura del telefono vanno:", opzioni: ["Le foto delle vacanze", "Documenti, foto di tessere e dati che non devono stare a portata di chiunque prenda il telefono", "Le app dei giochi"], corretta: 1, perche: "Un cassetto con chiave dentro il telefono, per le cose sensibili." },
    { q: "Prima che il telefono si perda, vanno attivati:", opzioni: ["Solo i giochi", "Localizzazione, blocco schermo e backup automatico", "Gli aggiornamenti dei social"], corretta: 1, perche: "Dopo il furto non si può più: le protezioni si preparano a mente fredda." },
    { q: "Se il telefono viene ritrovato da uno sconosciuto che chiede un «premio» in denaro per restituirlo:", opzioni: ["Si paga subito senza discutere", "Si ringrazia, ci si incontra in un luogo pubblico e, in caso di ricatto, si avvisano le forze dell'ordine", "Si danno i codici per «verificare» che è il tuo"], corretta: 1, perche: "Incontro in luogo pubblico e mai codici o dati: la prudenza non è diffidenza." },
    { q: "Cambiare le password dei conti importanti dopo un furto:", opzioni: ["È paranoia", "È una mossa giusta se temi che il telefono fosse sbloccato o i dati esposti", "Si fa solo dopo un anno"], corretta: 1, perche: "Posta e banca per primi: sono le chiavi di tutti gli altri account." },
  ]
},
{
  id: "scorciatoie-tastiera", area: "informatica-pc", stato: "attivo",
  titolo: "Tastiera e mouse: le scorciatoie che fanno risparmiare tempo",
  livello: "Base",
  descrizione: "Lavorare al doppio della velocità senza essere «esperti»: copia e incolla multiplo, dettatura vocale, testi pronti sulla tastiera del telefono, screenshot e registrazione dello schermo per spiegare qualsiasi cosa.",
  lezioni: [
    { t: "Tastiera del telefono: scorciatoie e testi pronti", u: "https://www.vetrina2027.it/tastiera-del-telefono-scorciatoie-e-testi-pronti.html" },
    { t: "Appunti e copia-incolla multiplo tra telefono e PC", u: "https://www.vetrina2027.it/appunti-copia-incolla-multiplo-telefono-pc.html" },
    { t: "Dettatura vocale: scrivere parlando, senza errori di battitura", u: "https://www.vetrina2027.it/dettatura-vocale-scrivere-parlando.html" },
    { t: "Screenshot e registrazione dello schermo: come si fanno", u: "https://www.vetrina2027.it/screenshot-registrazione-schermo.html" },
    { t: "Comandi vocali e assistente sul telefono", u: "https://www.vetrina2027.it/comandi-vocali-e-assistente-sul-telefono.html" },
    { t: "Registrare lo schermo del telefono per spiegare un servizio", u: "https://gianlucabisesisocialmediamanager.space/registrare-schermo-telefono-spiegare-servizio.html" },
  ],
  soglia: 80,
  domande: [
    { q: "Copia e incolla (Ctrl+C e Ctrl+V su PC) serve a:", opzioni: ["Cancellare i file", "Duplicare testi e file senza riscriverli: la scorciatoia più utile di tutte", "Stampare"], corretta: 1, perche: "Testi, indirizzi, codici: si copiano esatti, senza errori di trascrizione." },
    { q: "Gli appunti multipli (copiare più cose di seguito) permettono di:", opzioni: ["Copiare una cosa sola per volta, come sempre", "Tenere pronte più copie e incollare quella che serve, nell'ordine che vuoi", "Stampare gli appunti"], corretta: 1, perche: "Indirizzo, codice fiscale, IBAN pronti insieme: moduli compilati in metà tempo." },
    { q: "La dettatura vocale è preziosa per:", opzioni: ["Chi non sa scrivere", "Scrivere messaggi lunghi parlando: più veloce e senza affaticare occhi e dita", "Ascoltare la radio"], corretta: 1, perche: "Parli e il telefono scrive: da rileggere prima di inviare, ma la fatica è un terzo." },
    { q: "Uno screenshot è:", opzioni: ["Un virus", "La «fotografia» dello schermo: si salva e si invia per mostrare esattamente cosa vedi", "Uno sfondo"], corretta: 1, perche: "Per chiedere aiuto o dare una prova, uno screenshot vale mille descrizioni." },
    { q: "Registrare lo schermo con la propria voce è il modo migliore per:", opzioni: ["Guardare film", "Spiegare a qualcuno come si fa una cosa sul telefono, passo passo", "Risparmiare memoria"], corretta: 1, perche: "Il video resta e si riguarda: perfetto per figli, clienti e colleghi." },
    { q: "I testi pronti sulla tastiera del telefono (scorciatoie di testo) trasformano:", opzioni: ["Il telefono in un PC", "Una sigla che digiti tu nella frase completa: indirizzo, saluti, risposte frequenti", "La tastiera in una calcolatrice"], corretta: 1, perche: "Scrivi «ind» ed esce l'indirizzo completo: secondi risparmiati decine di volte al giorno." },
    { q: "Ctrl+Z (annulla) su computer:", opzioni: ["Spegne tutto", "Annulla l'ultima operazione: l'errore più fresco si rimedia in un tasto", "Apre la posta"], corretta: 1, perche: "È la rete di sicurezza di chi scrive e lavora: quasi tutto si può annullare." },
    { q: "Con l'assistente vocale puoi:", opzioni: ["Solo sapere che ore sono", "Impostare sveglie e promemoria, chiamare, dettare messaggi e cercare, a voce", "Cambiare operatore"], corretta: 1, perche: "A voce si fanno in cinque secondi cose che a menu richiedono un minuto." },
    { q: "Per selezionare tutto un testo o tutti i file in una cartella:", opzioni: ["Si clicca uno per uno", "Ctrl+A su PC (o «seleziona tutto» sul telefono): un gesto solo", "Non si può"], corretta: 1, perche: "Seleziona tutto + copia o cancella: le operazioni in blocco fanno risparmiare tempo vero." },
    { q: "Le scorciatoie si imparano:", opzioni: ["Tutte in un giorno, a memoria", "Due o tre alla volta, usandole ogni giorno finché diventano automatiche", "Solo da giovani"], corretta: 1, perche: "Copia-incolla e annulla questa settimana, screenshot la prossima: in un mese sei un'altra persona al PC." },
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
    ["pc-zero-assoluto", "Il PC per chi parte da zero assoluto", "Base"],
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
    ["scrivere-post-letti", "Scrivere post che si fanno leggere", "Base"],
    ["pubblicita-social-piccoli-budget", "Pubblicità sui social con piccoli budget", "Intermedio"],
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
    ["pagare-online-sicurezza", "Pagare online in sicurezza: carte e app", "Base"],
    ["figli-nipoti-online", "Figli e nipoti online: regole serene", "Base"],
    ["privacy-facebook-instagram", "Privacy su Facebook e Instagram", "Base"],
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
