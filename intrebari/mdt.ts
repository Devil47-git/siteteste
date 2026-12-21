import type { Intrebare } from "./tip";

export const INTREBARI_MDT: Intrebare[] = [
  {
    id: 1,
    intrebare:
      "Analizează următoarele afirmații:\n1. Tableta MDT costă 2.500 $.\n2. MDT se accesează prin tasta DELETE, fiind ON-DUTY și având tableta asupra ta.\n3. Comanda /m poate fi utilizată în paralel cu chatul MDT.\n4. Certificările din vechiul MDT sunt transferate automat.\n\nCare dintre afirmații sunt corecte?",
    optiuni: [
      "1, 2 și 3.",
      "2 și 4.",
      "1 și 2.",
      "1, 3 și 4.",
    ],
    raspunsCorect: "1 și 2.",
  },
  {
    id: 2,
    intrebare:
      "Un medic creează un echipaj special pentru care deține certificarea necesară, dar dorește să utilizeze un indicativ diferit de cel generat de MDT. Cum trebuie să procedeze?",
    optiuni: [
      "Utilizează indicativul personal.",
      "Utilizează indicativul generat automat pentru unitatea selectată.",
      "Modifică indicativul dacă echipajul are minimum doi membri.",
      "Utilizează indicativul avut în vechiul MDT.",
    ],
    raspunsCorect: "Utilizează indicativul generat automat pentru unitatea selectată.",
  },
  {
    id: 3,
    intrebare:
      "Un Medic Rezident și un Brancardier M-600 nu au colegi disponibili pentru formarea unor echipaje. Cum trebuie să procedeze?",
    optiuni: [
      "Ambii formează echipaje individuale.",
      "Ambii rămân fără echipaj.",
      "Brancardierul formează echipaj individual, iar Rezidentul rămâne în spital.",
      "Rezidentul formează echipaj individual, iar Brancardierul rămâne în spital fără echipaj.",
    ],
    raspunsCorect:
      "Rezidentul formează echipaj individual, iar Brancardierul rămâne în spital fără echipaj.",
  },
  {
    id: 4,
    intrebare:
      "Un echipaj preia un apel, contactează apelantul și verifică ulterior distanța până la intervenție. Ce procedură a fost încălcată?",
    optiuni: [
      "Verificarea proximității apelului pe GPS înainte de preluare.",
      "Contactarea apelantului înainte de preluare.",
      "Solicitarea aprobării unui superior.",
      "Întocmirea fișei înainte de deplasare.",
    ],
    raspunsCorect: "Verificarea proximității apelului pe GPS înainte de preluare.",
  },
  {
    id: 5,
    intrebare:
      "Un echipaj disponibil primește un apel alocat de un cadru medical autorizat, dar preferă să continue patrularea. Care afirmație este corectă?",
    optiuni: [
      "Poate refuza deoarece apelul nu a fost preluat voluntar.",
      "Poate refuza dacă toți membrii sunt de acord.",
      "Nu poate refuza fără un motiv bine întemeiat.",
      "Poate refuza dacă există alte echipaje disponibile.",
    ],
    raspunsCorect: "Nu poate refuza fără un motiv bine întemeiat.",
  },
  {
    id: 6,
    intrebare:
      "Un echipaj format din trei medici tratează patru pacienți la același apel. Cum trebuie întocmită documentația?",
    optiuni: [
      "Trei fișe, câte una pentru fiecare medic.",
      "Patru fișe separate, asociate apelului, cu pacienții, colegii participanți și tratamentele aferente.",
      "O singură fișă cu toți pacienții și medicii.",
      "Douăsprezece fișe, câte una pentru fiecare combinație medic-pacient.",
    ],
    raspunsCorect:
      "Patru fișe separate, asociate apelului, cu pacienții, colegii participanți și tratamentele aferente.",
  },
  {
    id: 7,
    intrebare:
      "Un medic dorește să identifice o fișă de intervenție cu numărul 4512, o notă medicală cu numărul 331 și un certificat cu numărul 0912.\n\nCare este combinația corectă?",
    optiuni: [
      "NR:4512 / N:331 / F:0912.",
      "F:4512 / C:331 / N:0912.",
      "C:4512 / NR:331 / F:0912.",
      "F:4512 / N:331 / C:0912.",
    ],
    raspunsCorect: "F:4512 / N:331 / C:0912.",
  },
  {
    id: 8,
    intrebare:
      "Un medic nu poate finaliza fișa unei intervenții deoarece trebuie să gestioneze o altă situație urgentă. Care este procedura conformă?",
    optiuni: [
      "Salvează datele pacientului și păstrează fișa ca Draft sau o completează ulterior, menținând asocierea cu apelul.",
      "Trimite fișa incompletă pentru a genera factura.",
      "Înlocuiește fișa cu o notă medicală.",
      "Renunță la fișă dacă intervenția a fost finalizată.",
    ],
    raspunsCorect:
      "Salvează datele pacientului și păstrează fișa ca Draft sau o completează ulterior, menținând asocierea cu apelul.",
  },
  {
    id: 9,
    intrebare:
      "Analizează următoarele afirmații:\n1. Fișele brancardierilor sunt supuse verificării.\n2. Fișele asistenților sunt supuse verificării.\n3. Verificarea acestora este efectuată de un Medic Primar sau un grad superior.\n4. Orice medic poate aproba și edita fișele colegilor.\n\nCare afirmații sunt corecte?",
    optiuni: [
      "1 și 4.",
      "2, 3 și 4.",
      "1, 2 și 3.",
      "Toate afirmațiile.",
    ],
    raspunsCorect: "1, 2 și 3.",
  },
  {
    id: 10,
    intrebare:
      "Un pacient a trecut testul psihologic pentru permisul de port-armă, însă nu a efectuat examinarea clinică. Cum trebuie procedat?",
    optiuni: [
      "Se eliberează certificatul cu valabilitate redusă.",
      "Se efectuează și examinarea clinică înaintea eliberării certificatului.",
      "Se eliberează certificatul dacă rezultatul psihologic este favorabil.",
      "Se eliberează certificatul și se programează ulterior examinarea clinică.",
    ],
    raspunsCorect:
      "Se efectuează și examinarea clinică înaintea eliberării certificatului.",
  },
  {
    id: 11,
    intrebare:
      "Un pacient prezintă un nivel de stres de 85% și primește Stresocalmin. Care dintre următoarele înregistrări respectă integral procedura?",
    optiuni: [
      "Fișă Consultație, cu procentul de stres în narativ.",
      "Notă medicală intitulată Stresocalmin, fără dată și oră.",
      "Fișă Control, cu data, ora și procentul de stres.",
      "Notă medicală cu denumirea Stresocalmin, data și ora în titlu, iar în detalii informațiile administrării și procentul de stres.",
    ],
    raspunsCorect:
      "Notă medicală cu denumirea Stresocalmin, data și ora în titlu, iar în detalii informațiile administrării și procentul de stres.",
  },
  {
    id: 12,
    intrebare:
      "Un medic efectuează o consultație pentru operație facială. Care este singura procedură integral corectă?",
    optiuni: [
      "Fișă Consultație în MDT, fără taxe suplimentare, și evidență pe Discord cu numele medicului, funcția, CNP-ul pacientului și dovada fișei.",
      "Fișă Consultație cu taxe suplimentare, fără evidență pe Discord.",
      "Notă medicală în MDT și evidență pe Discord.",
      "Fișă Control fără taxe suplimentare și evidență exclusiv în MDT.",
    ],
    raspunsCorect:
      "Fișă Consultație în MDT, fără taxe suplimentare, și evidență pe Discord cu numele medicului, funcția, CNP-ul pacientului și dovada fișei.",
  },
  {
    id: 13,
    intrebare:
      "Un Medic Rezident a acumulat 85 de minute de pontaj, un Medic Specialist 65 de minute, un Asistent Medical 105 minute și un Medic Chirurg 45 de minute.\n\nCâte minute mai trebuie să efectueze împreună pentru îndeplinirea normelor individuale?",
    optiuni: [
      "45 de minute.",
      "50 de minute.",
      "60 de minute.",
      "75 de minute.",
    ],
    raspunsCorect: "60 de minute.",
  },
  {
    id: 14,
    intrebare:
      "Un echipaj format din patru medici se află în patrulare. Unul dintre membri trebuie să efectueze o admitere, iar ceilalți continuă activitatea. Ce obligații are medicul respectiv?",
    optiuni: [
      "Rămâne în echipaj și își modifică doar statusul.",
      "Părăsește temporar echipajul și își setează statusul Ocupat până la finalizarea admiterii.",
      "Părăsește echipajul, dar rămâne Disponibil.",
      "Închide MDT-ul fără să părăsească echipajul.",
    ],
    raspunsCorect:
      "Părăsește temporar echipajul și își setează statusul Ocupat până la finalizarea admiterii.",
  },
  {
    id: 15,
    intrebare:
      "Care dintre următoarele asocieri între informațiile afișate și secțiunile MDT este integral corectă?",
    optiuni: [
      "Overview – alergii; Activitate – apeluri nepreluate; Notificări – pontaj.",
      "Overview – certificate expirate; Activitate – echipaje disponibile; Notificări – tratamente.",
      "Overview – pontaj individual; Activitate – caziere; Notificări – facturi.",
      "Overview – apeluri active, pacienți tratați și medici ON-DUTY; Activitate – statistici personale din ultima săptămână; Notificări – notificări generale și apeluri recente.",
    ],
    raspunsCorect:
      "Overview – apeluri active, pacienți tratați și medici ON-DUTY; Activitate – statistici personale din ultima săptămână; Notificări – notificări generale și apeluri recente.",
  },
  {
    id: 16,
    intrebare:
      "Un medic trebuie să solicite întăriri, fără a se afla personal în pericol. Ulterior, situația evoluează și medicul se află în pericol.\n\nCare este succesiunea corectă a codurilor?",
    optiuni: [
      "Cod 78, urmat de Cod 5.",
      "Cod 5, urmat de Cod 78.",
      "Cod 5 în ambele situații.",
      "Cod 78 în ambele situații.",
    ],
    raspunsCorect: "Cod 78, urmat de Cod 5.",
  },
  {
    id: 17,
    intrebare:
      "Analizează următoarele afirmații privind Harta Live:\n1. Există filtre pentru echipaje medicale și apeluri active.\n2. Există opțiunea Centrează pe mine.\n3. Gradele 100+ beneficiază de informații suplimentare, inclusiv echipaje și coduri 5.\n4. Toate gradele beneficiază de aceeași vizualizare.\n\nCare afirmații sunt corecte?",
    optiuni: [
      "1 și 4.",
      "2 și 3.",
      "1, 2 și 3.",
      "Toate afirmațiile.",
    ],
    raspunsCorect: "1, 2 și 3.",
  },
  {
    id: 18,
    intrebare:
      "Un medic identifică pacientul după nume, dar dorește să verifice istoricul medical, obligațiile financiare și documentele emise.\n\nCare dintre următoarele categorii sunt disponibile în profilul pacientului?",
    optiuni: [
      "Exclusiv alergii, afecțiuni și tratamente.",
      "Alergii, afecțiuni, tratamente, contacte de urgență, note medicale, caziere active, fișe, facturi și certificate.",
      "Exclusiv fișe, certificate și facturi.",
      "Exclusiv informațiile introduse de medicul care efectuează căutarea.",
    ],
    raspunsCorect:
      "Alergii, afecțiuni, tratamente, contacte de urgență, note medicale, caziere active, fișe, facturi și certificate.",
  },
  {
    id: 19,
    intrebare:
      "Un pacient nu dispune de bani suficienți nici asupra sa, nici în contul bancar, pentru achitarea tratamentului. Care este consecința în MDT?",
    optiuni: [
      "Fișa este respinsă automat.",
      "Medicul trebuie să elimine tratamentele neplătite.",
      "Factura este anulată și trebuie emisă manual.",
      "Pacientul rămâne dator spitalului și va achita suma la următoarea intrare pe server.",
    ],
    raspunsCorect:
      "Pacientul rămâne dator spitalului și va achita suma la următoarea intrare pe server.",
  },
  {
    id: 20,
    intrebare:
      "Care dintre următoarele succesiuni respectă ordinea etapelor de completare a unei fișe, conform ghidului MDT?",
    optiuni: [
      "Tip intervenție → pacient → colegi → locație → triaj → narativ → tratamente → salvare sau trimitere.",
      "Pacient → tratamente → narativ → tip intervenție → triaj → locație → colegi.",
      "Tip intervenție → pacient → narativ → tratamente → triaj → colegi → locație.",
      "Tip intervenție → locație → tratamente → pacient → narativ → triaj → colegi.",
    ],
    raspunsCorect:
      "Tip intervenție → pacient → colegi → locație → triaj → narativ → tratamente → salvare sau trimitere.",
  },
  {
    id: 21,
    intrebare:
      "Un medic dorește să efectueze următoarele trei acțiuni: emiterea unui certificat nou, programarea unei examinări viitoare și identificarea certificatelor care nu mai sunt valabile.\n\nCare este combinația corectă?",
    optiuni: [
      "Fișă Nouă / Programări / Respinse.",
      "Certificat Nou / Dispecer / Închise.",
      "Examinare Nouă / Programează / Expirate.",
      "Acțiune Rapidă / Examinare Nouă / Valabile.",
    ],
    raspunsCorect: "Examinare Nouă / Programează / Expirate.",
  },
  {
    id: 22,
    intrebare:
      "Care dintre următoarele combinații privind permisiunile administrative este corectă?",
    optiuni: [
      "HR efectuează toate promovările și concedierile, iar Directorul General gestionează exclusiv pontajul.",
      "HR și conducerea gestionează certificările, indicativele, concediile și notele disciplinare, iar Directorul General efectuează promovările, retrogradările, angajările și concedierile.",
      "Orice Medic Primar poate modifica gradele și efectua angajări.",
      "Exclusiv Directorul General poate acorda certificări și indicative.",
    ],
    raspunsCorect:
      "HR și conducerea gestionează certificările, indicativele, concediile și notele disciplinare, iar Directorul General efectuează promovările, retrogradările, angajările și concedierile.",
  },
  {
    id: 23,
    intrebare:
      "Un cadru medical urmează să fie retrogradat, însă nu este conectat. În același timp, o altă persoană urmează să fie angajată.\n\nCare afirmație este corectă?",
    optiuni: [
      "Ambele operațiuni necesită prezența persoanelor vizate.",
      "Retrogradarea necesită acceptare, iar angajarea este automată.",
      "Ambele operațiuni pot fi finalizate fără acceptarea persoanelor vizate.",
      "Retrogradarea poate fi efectuată și când medicul este offline, iar persoana angajată trebuie să accepte angajarea.",
    ],
    raspunsCorect:
      "Retrogradarea poate fi efectuată și când medicul este offline, iar persoana angajată trebuie să accepte angajarea.",
  },
  {
    id: 24,
    intrebare:
      "Care dintre următoarele combinații privind achiziționarea echipamentelor este integral corectă?",
    optiuni: [
      "Tableta MDT – magazinul de echipament, 2.500 $; gipsul de mână – farmacie, 500 $.",
      "Tableta MDT – farmacie, 2.500 $; gipsul de mână – magazinul de haine, 500 $.",
      "Tableta MDT – magazinul de echipament, 500 $; gipsul de mână – farmacie, 2.500 $.",
      "Ambele produse se achiziționează din farmacie, la un cost total de 2.500 $.",
    ],
    raspunsCorect:
      "Tableta MDT – magazinul de echipament, 2.500 $; gipsul de mână – farmacie, 500 $.",
  },
  {
    id: 25,
    intrebare:
      "Un medic dorește să verifice simultan nivelul de stres al pacientului și numărul de doze rămase din tratamentul prescris. Ce instrumente trebuie să utilizeze?",
    optiuni: [
      "Harta Live și nota medicală.",
      "Secțiunea Certificate și Dispecerul.",
      "Consultația cu stetoscopul pentru nivelul de stres și fișa medicală pentru dozele rămase.",
      "Exclusiv secțiunea Overview.",
    ],
    raspunsCorect:
      "Consultația cu stetoscopul pentru nivelul de stres și fișa medicală pentru dozele rămase.",
  },
  {
    id: 26,
    intrebare:
      "Care dintre următoarele asocieri între tipurile de apeluri și statusurile acestora este corectă?",
    optiuni: [
      "Nepreluate – apeluri finalizate; Active – apeluri fără echipaj; Închise – apeluri în desfășurare.",
      "Nepreluate – apeluri fără echipaj alocat; Active – apeluri în desfășurare; Închise – apeluri finalizate și închise.",
      "Nepreluate – apeluri refuzate; Active – apeluri finalizate; Închise – apeluri fără echipaj.",
      "Nepreluate – apeluri în desfășurare; Active – apeluri fără echipaj; Închise – apeluri refuzate.",
    ],
    raspunsCorect:
      "Nepreluate – apeluri fără echipaj alocat; Active – apeluri în desfășurare; Închise – apeluri finalizate și închise.",
  },
  {
    id: 27,
    intrebare:
      "Un cadru medical deține tableta MDT și este ON-DUTY, însă nu deține certificarea necesară pentru un echipaj special.\n\nCare afirmație este corectă?",
    optiuni: [
      "Poate crea orice echipaj dacă patrulează singur.",
      "Poate crea echipajul special dacă utilizează indicativul automat.",
      "Poate crea echipajul special dacă nu preia apeluri.",
      "Accesul la MDT nu înlocuiește obligația de a deține certificarea corespunzătoare echipajului special.",
    ],
    raspunsCorect:
      "Accesul la MDT nu înlocuiește obligația de a deține certificarea corespunzătoare echipajului special.",
  },
  {
    id: 28,
    intrebare:
      "Analizează următoarele afirmații:\n1. Rezultatele testelor psihologice pentru port-armă se păstrează exclusiv în MDT.\n2. Evidența operațiilor faciale se păstrează și pe Discord.\n3. Administrarea Stresocalminului se înregistrează printr-o notă medicală.\n4. Operațiile faciale necesită adăugarea unor taxe suplimentare în MDT.\n\nCare afirmații sunt corecte?",
    optiuni: [
      "1, 2 și 3.",
      "1 și 4.",
      "2, 3 și 4.",
      "Toate afirmațiile.",
    ],
    raspunsCorect: "1, 2 și 3.",
  },
  {
    id: 29,
    intrebare:
      "Patru cadre medicale trebuie să suporte integral costul cooldown-ului MDT, conform ghidului. Care este durata individuală și costul total cumulat?",
    optiuni: [
      "3 zile pentru fiecare și 40.000 $ în total.",
      "4 zile pentru fiecare și 120.000 $ în total.",
      "3 zile pentru fiecare și 120.000 $ în total.",
      "3 zile pentru fiecare și 90.000 $ în total.",
    ],
    raspunsCorect: "3 zile pentru fiecare și 120.000 $ în total.",
  },
  {
    id: 30,
    intrebare:
      "În urma verificării activității unui medic, sunt constatate următoarele:\n1. A preluat un apel înainte de verificarea GPS-ului.\n2. A întocmit o singură fișă pentru doi pacienți tratați la același apel.\n3. A înregistrat administrarea Stresocalminului printr-o notă medicală completă.\n4. A refuzat un apel alocat fără un motiv bine întemeiat.\n5. A înregistrat rezultatul testului psihologic pentru port-armă exclusiv în MDT.\n\nCare dintre acțiuni reprezintă încălcări ale procedurilor?",
    optiuni: [
      "1, 3 și 5.",
      "1, 2 și 4.",
      "2, 3 și 4.",
      "1, 2, 4 și 5.",
    ],
    raspunsCorect: "1, 2 și 4.",
  },
];
