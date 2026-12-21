import type { Intrebare } from "./tip";

export const INTREBARI_MDT: Intrebare[] = [
  {
    id: 1,
    intrebare: "Care sunt condițiile necesare pentru accesarea MDT-ului?",
    optiuni: [
      "Medicul trebuie să se afle în spital și să apese INSERT.",
      "Medicul trebuie să fie ON-DUTY, să dețină tableta MDT și să apese DELETE.",
      "Medicul trebuie să facă parte dintr-un echipaj și să utilizeze /m.",
      "Medicul trebuie să dețină minimum gradul de Medic Stagiar.",
    ],
    raspunsCorect:
      "Medicul trebuie să fie ON-DUTY, să dețină tableta MDT și să apese DELETE.",
  },
  {
    id: 2,
    intrebare:
      "Ce se întâmplă cu fișele, certificările și indicativele din vechiul MDT?",
    optiuni: [
      "Se transferă automat la prima conectare.",
      "Se transferă exclusiv certificările și indicativele.",
      "Se transferă după aprobarea conducerii.",
      "Nu se transferă, noul sistem pornind de la zero.",
    ],
    raspunsCorect: "Nu se transferă, noul sistem pornind de la zero.",
  },
  {
    id: 3,
    intrebare:
      "Un medic nu are niciun coleg disponibil pentru formarea unui echipaj. Cum procedează?",
    optiuni: [
      "Formează un echipaj individual, cu excepția gradului M-600.",
      "Preia apeluri fără echipaj.",
      "Rămâne în spital până la sosirea unui coleg.",
      "Solicită aprobarea unui Medic Primar pentru echipaj individual.",
    ],
    raspunsCorect: "Formează un echipaj individual, cu excepția gradului M-600.",
  },
  {
    id: 4,
    intrebare: "Care este procedura corectă înaintea preluării unui apel?",
    optiuni: [
      "Preluarea apelului, deplasarea și verificarea ulterioară a locației.",
      "Contactarea apelantului, închiderea apelului și verificarea GPS-ului.",
      "Verificarea locației pe GPS, preluarea apelului și contactarea telefonică a apelantului.",
      "Preluarea apelului fără verificarea distanței.",
    ],
    raspunsCorect:
      "Verificarea locației pe GPS, preluarea apelului și contactarea telefonică a apelantului.",
  },
  {
    id: 5,
    intrebare:
      "Ce taste se utilizează pentru acceptarea sau refuzarea unui apel alocat?",
    optiuni: [
      "Y pentru acceptare și N pentru refuzare.",
      "ENTER pentru acceptare și DELETE pentru refuzare.",
      "F pentru acceptare și G pentru refuzare.",
      "N pentru acceptare și Y pentru refuzare.",
    ],
    raspunsCorect: "Y pentru acceptare și N pentru refuzare.",
  },
  {
    id: 6,
    intrebare:
      "La același apel sunt tratați trei pacienți. Cum se întocmesc fișele?",
    optiuni: [
      "O singură fișă pentru toți pacienții.",
      "O fișă pentru pacientul cu leziunile cele mai grave.",
      "Două fișe, una pentru tratamente și una pentru facturare.",
      "Câte o fișă separată pentru fiecare pacient, cu procedurile aferente.",
    ],
    raspunsCorect:
      "Câte o fișă separată pentru fiecare pacient, cu procedurile aferente.",
  },
  {
    id: 7,
    intrebare: "Cum se caută certificatul medical nr. 0912?",
    optiuni: ["F:0912", "C:0912", "N:0912", "NR:0912"],
    raspunsCorect: "C:0912",
  },
  {
    id: 8,
    intrebare:
      "Medicul nu are timp să finalizeze fișa la intervenție. Cum procedează?",
    optiuni: [
      "Renunță la fișă.",
      "Trimite fișa incompletă, fără datele pacientului.",
      "Salvează ca Draft sau completează ulterior, asigurându-se că a salvat datele pacientului.",
      "Solicită pacientului să vină la spital pentru întocmirea fișei.",
    ],
    raspunsCorect:
      "Salvează ca Draft sau completează ulterior, asigurându-se că a salvat datele pacientului.",
  },
  {
    id: 9,
    intrebare: "Cine poate aproba și edita fișele medicale?",
    optiuni: [
      "Orice cadru medical cu BLS.",
      "Exclusiv Directorul General.",
      "Orice medic din echipaj.",
      "Cadrele medicale de grad 100+.",
    ],
    raspunsCorect: "Cadrele medicale de grad 100+.",
  },
  {
    id: 10,
    intrebare:
      "Care este valabilitatea certificatului medical pentru permisul de port-armă?",
    optiuni: ["30 de zile.", "15 zile.", "60 de zile.", "90 de zile."],
    raspunsCorect: "30 de zile.",
  },
  {
    id: 11,
    intrebare:
      "Unde se păstrează rezultatele testelor psihologice pentru permisul de port-armă?",
    optiuni: [
      "Exclusiv pe Discord.",
      "Pe Discord și în MDT.",
      "Exclusiv în MDT.",
      "Într-un document separat transmis conducerii.",
    ],
    raspunsCorect: "Exclusiv în MDT.",
  },
  {
    id: 12,
    intrebare: "Cum se înregistrează administrarea Stresocalminului?",
    optiuni: [
      "Fișă de tip Teren.",
      "Notă medicală în profilul pacientului, cu denumirea, data, ora, detaliile administrării și procentul de stres.",
      "Certificat medical valabil 30 de zile.",
      "Fișă de tip Control, fără procentul de stres.",
    ],
    raspunsCorect:
      "Notă medicală în profilul pacientului, cu denumirea, data, ora, detaliile administrării și procentul de stres.",
  },
  {
    id: 13,
    intrebare: "Care este procedura privind evidența operației faciale?",
    optiuni: [
      "Exclusiv MDT, cu taxe suplimentare.",
      "Fișă de tip Teren transmisă pe Discord.",
      "Exclusiv notă medicală.",
      "Fișă de tip Consultație, fără taxe suplimentare în MDT, și evidență pe Discord.",
    ],
    raspunsCorect:
      "Fișă de tip Consultație, fără taxe suplimentare în MDT, și evidență pe Discord.",
  },
  {
    id: 14,
    intrebare:
      "Care asociere privind norma minimă zilnică de pontaj este corectă?",
    optiuni: [
      "Brancardier 120; Rezident 100; Specialist 80; Chirurg 60 minute.",
      "Brancardier 100; Rezident 120; Specialist 60; Chirurg 80 minute.",
      "Brancardier 120; Rezident 80; Specialist 100; Chirurg 60 minute.",
      "Brancardier 100; Rezident 80; Specialist 60; Chirurg 40 minute.",
    ],
    raspunsCorect:
      "Brancardier 120; Rezident 100; Specialist 80; Chirurg 60 minute.",
  },
  {
    id: 15,
    intrebare:
      "Un membru al unui echipaj de trei persoane trebuie să efectueze o admitere. Cum procedează?",
    optiuni: [
      "Rămâne în echipaj, Disponibil.",
      "Rămâne în echipaj și cere colegilor să nu preia apeluri.",
      "Părăsește temporar echipajul și setează statusul Ocupat până la finalizarea admiterii.",
      "Închide MDT-ul fără modificarea statusului.",
    ],
    raspunsCorect:
      "Părăsește temporar echipajul și setează statusul Ocupat până la finalizarea admiterii.",
  },
  {
    id: 16,
    intrebare: "Care asociere a codurilor de urgență este corectă?",
    optiuni: [
      "Cod 5 – Întăriri; Cod 78 – Medic în pericol.",
      "Cod 5 – Medic în pericol; Cod 78 – Solicitare de întăriri.",
      "Cod 5 – Echipaj indisponibil; Cod 78 – Apel finalizat.",
      "Cod 5 – Pacient inconștient; Cod 78 – Transport la spital.",
    ],
    raspunsCorect: "Cod 5 – Medic în pericol; Cod 78 – Solicitare de întăriri.",
  },
  {
    id: 17,
    intrebare:
      "Dacă pacientul nu este găsit după nume, cum poate fi căutat?",
    optiuni: [
      "După numele ultimului medic.",
      "După locația ultimei intervenții.",
      "Prin crearea unui profil nou.",
      "După numărul de telefon.",
    ],
    raspunsCorect: "După numărul de telefon.",
  },
  {
    id: 18,
    intrebare: "Care sunt cele trei tipuri de fișe de intervenție?",
    optiuni: [
      "Teren, Consultație și Control.",
      "Urgență, Transport și Internare.",
      "Consultație, Certificat și Notă Medicală.",
      "Teren, Farmacie și Operație.",
    ],
    raspunsCorect: "Teren, Consultație și Control.",
  },
  {
    id: 19,
    intrebare:
      "Ce se întâmplă dacă pacientul nu are fonduri pentru tratament?",
    optiuni: [
      "Medicul anulează fișa.",
      "Medicul suportă costul.",
      "Pacientul rămâne dator spitalului și achită la următoarea intrare pe server.",
      "Fișa este salvată automat ca Draft.",
    ],
    raspunsCorect:
      "Pacientul rămâne dator spitalului și achită la următoarea intrare pe server.",
  },
  {
    id: 20,
    intrebare:
      "Ce condiții trebuie respectate la crearea unui echipaj S.M.U.L.S.?",
    optiuni: [
      "Orice indicativ, indiferent de certificări.",
      "Certificarea corespunzătoare și indicativul atribuit automat de MDT.",
      "Indicativ nou solicitat pe Discord la fiecare tură.",
      "Este suficientă tableta MDT.",
    ],
    raspunsCorect:
      "Certificarea corespunzătoare și indicativul atribuit automat de MDT.",
  },
  {
    id: 21,
    intrebare: "Ce informație NU este afișată în Overview?",
    optiuni: [
      "Numărul apelurilor active.",
      "Numărul pacienților tratați.",
      "Numărul medicilor ON-DUTY.",
      "Lista completă a alergiilor fiecărui pacient.",
    ],
    raspunsCorect: "Lista completă a alergiilor fiecărui pacient.",
  },
  {
    id: 22,
    intrebare: "În ce condiții poate fi refuzat un apel alocat?",
    optiuni: [
      "Numai dacă există un motiv bine întemeiat.",
      "Oricând, dacă nu a fost preluat voluntar.",
      "Dacă echipajul are un singur medic.",
      "Dacă echipajul preferă un apel mai apropiat, fără altă justificare.",
    ],
    raspunsCorect: "Numai dacă există un motiv bine întemeiat.",
  },
  {
    id: 23,
    intrebare:
      "Ce informații pot fi consultate în profilul pacientului?",
    optiuni: [
      "Exclusiv numele și telefonul.",
      "Exclusiv certificatele și facturile.",
      "Alergii, afecțiuni, tratamente, note medicale, fișe, facturi și certificate.",
      "Exclusiv fișele medicului care efectuează căutarea.",
    ],
    raspunsCorect:
      "Alergii, afecțiuni, tratamente, note medicale, fișe, facturi și certificate.",
  },
  {
    id: 24,
    intrebare:
      "Ce diferență există între vizualizarea Hărții Live pentru gradele 100+ și celelalte grade?",
    optiuni: [
      "Toate gradele văd exact aceleași informații.",
      "Gradele 100+ văd echipajele, codurile 5 și informații suplimentare, iar celelalte grade văd harta cu apeluri.",
      "Numai Directorul General vede apelurile active.",
      "Celelalte grade nu pot accesa harta.",
    ],
    raspunsCorect:
      "Gradele 100+ văd echipajele, codurile 5 și informații suplimentare, iar celelalte grade văd harta cu apeluri.",
  },
  {
    id: 25,
    intrebare: "Ce informații se introduc în secțiunea Triaj?",
    optiuni: [
      "Exclusiv numele medicului și indicativul.",
      "Exclusiv costul și locația.",
      "Doar diagnosticul final.",
      "Tipul codului, numele persoanei și problema medicală.",
    ],
    raspunsCorect: "Tipul codului, numele persoanei și problema medicală.",
  },
  {
    id: 26,
    intrebare: "Cum se programează o examinare medicală viitoare?",
    optiuni: [
      "Certificate – + Programează.",
      "Dispecer – + Echipaj Nou.",
      "Fișe – Salvează Draft.",
      "Personal – Acțiune Rapidă.",
    ],
    raspunsCorect: "Certificate – + Programează.",
  },
  {
    id: 27,
    intrebare:
      "Care afirmație despre stetoscop și fișa medicală este corectă?",
    optiuni: [
      "Stetoscopul afișează exclusiv stresul, iar fișa nu conține informații despre medicamente.",
      "Numai conducerea poate verifica stresul.",
      "Stetoscopul afișează și nivelul de stres, iar fișa indică dozele rămase pentru fiecare medicament.",
      "Dozele rămase se calculează exclusiv manual de farmacist.",
    ],
    raspunsCorect:
      "Stetoscopul afișează și nivelul de stres, iar fișa indică dozele rămase pentru fiecare medicament.",
  },
  {
    id: 28,
    intrebare:
      "Cine poate efectua promovări, retrogradări, angajări și concedieri prin MDT?",
    optiuni: [
      "Orice cadru medical de grad 100+.",
      "Directorul General.",
      "Orice membru HR.",
      "Orice Medic Primar.",
    ],
    raspunsCorect: "Directorul General.",
  },
  {
    id: 29,
    intrebare: "Care este perioada de cooldown MDT și costul total?",
    optiuni: [
      "5 zile, 50.000 $.",
      "3 zile, 10.000 $.",
      "2 zile, 20.000 $.",
      "3 zile, 30.000 $.",
    ],
    raspunsCorect: "3 zile, 30.000 $.",
  },
  {
    id: 30,
    intrebare:
      "Cum finalizează documentația un medic care a tratat un pacient împreună cu un coleg?",
    optiuni: [
      "Creează fișa direct din apel, adaugă pacientul și colegul, completează locația, triajul, narativul și tratamentele, apoi trimite fișa.",
      "Creează o notă medicală fără asocierea apelului.",
      "Întocmește câte o fișă pentru fiecare medic participant.",
      "Închide apelul și înregistrează exclusiv costul tratamentului.",
    ],
    raspunsCorect:
      "Creează fișa direct din apel, adaugă pacientul și colegul, completează locația, triajul, narativul și tratamentele, apoi trimite fișa.",
  },
];
