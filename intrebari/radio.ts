import type { Intrebare } from "./tip";

export const INTREBARI_RADIO: Intrebare[] = [
  {
    id: 1,
    intrebare:
      "Ești M-512 și ai preluat ultimul apel. În timpul deplasării suferi un accident care te împiedică să ajungi la pacient. Care este comunicarea corectă?",
    optiuni: [
      "M-512, 10-50, nu mai pot ajunge la apelul preluat.",
      "M-512, 10-99, 10-55.",
      "M-512, 10-11, solicit 10-78.",
      "M-512, 10-50, 10-55.",
    ],
    raspunsCorect: "M-512, 10-50, nu mai pot ajunge la apelul preluat.",
  },
  {
    id: 2,
    intrebare:
      "Poliția solicită un BK. Sunt activi M-105, M-214, M-315 și M-421. Gradul superior nu răspunde nici după 10 secunde. Cine trebuie să preia comunicarea?",
    optiuni: [
      "M-421, fiind primul disponibil.",
      "M-315, dacă se află cel mai aproape.",
      "M-214, fiind următorul în ierarhie.",
      "Toate unitățile trebuie să răspundă simultan.",
    ],
    raspunsCorect: "M-214, fiind următorul în ierarhie.",
  },
  {
    id: 3,
    intrebare:
      "Care dintre următoarele grupuri conține exclusiv coduri care trebuie comunicate pe dispecerul medical, nu verbal pe stație?",
    optiuni: [
      "10-41, 10-42, 10-39.",
      "10-41, 10-42, 10-100.",
      "10-41, 10-33, 10-100.",
      "10-42, 10-55, 10-100.",
    ],
    raspunsCorect: "10-41, 10-42, 10-100.",
  },
  {
    id: 4,
    intrebare:
      "Ajungi la locația unui apel, însă accesul către pacient este blocat. Nu ai verificat încă posibilitatea unei rute alternative. Cum procedezi?",
    optiuni: [
      "Comunici imediat 10-99.",
      "Comunici 10-11 și revii în patrulare.",
      "Comunici 10-55, deoarece ai ajuns la locație.",
      "Încerci variantele de acces disponibile și utilizezi 10-99 numai dacă intervenția rămâne imposibilă.",
    ],
    raspunsCorect:
      "Încerci variantele de acces disponibile și utilizezi 10-99 numai dacă intervenția rămâne imposibilă.",
  },
  {
    id: 5,
    intrebare:
      "Transporți către Eclipse Medical Tower un pacient inconștient aflat în custodia poliției. Care este transmisia corectă?",
    optiuni: [
      "M-312, 10-95 inconștient, 10-76 Eclipse Medical Tower.",
      "M-312, 10-95 inconștient, 10-20 Eclipse Medical Tower.",
      "M-312, 10-13 inconștient, 10-76 Eclipse Medical Tower.",
      "M-312, 10-55 inconștient, 10-95 Eclipse Medical Tower.",
    ],
    raspunsCorect: "M-312, 10-95 inconștient, 10-76 Eclipse Medical Tower.",
  },
  {
    id: 6,
    intrebare:
      "Ești Medic Rezident M-315 și ai nevoie de intervenția unui mecanic. Care este procedura completă?",
    optiuni: [
      "Anunți COD 7 pe stația medicală și aștepți.",
      "Intri pe frecvența 7 și comunici exclusiv locația.",
      "Intri pe frecvența 7, comunici callsign-ul, gradul, numele și detaliile solicitării.",
      "Comunici 10-78 pe dispecerul poliției.",
    ],
    raspunsCorect:
      "Intri pe frecvența 7, comunici callsign-ul, gradul, numele și detaliile solicitării.",
  },
  {
    id: 7,
    intrebare:
      "Un coleg transmite un mesaj pe care nu l-ai înțeles. Imediat după retransmitere, înțelegi informația. Ce succesiune de coduri utilizezi?",
    optiuni: [
      "10-4, apoi 10-9.",
      "10-9, apoi 10-4.",
      "10-33, apoi 10-1.",
      "10-9, apoi 10-55.",
    ],
    raspunsCorect: "10-9, apoi 10-4.",
  },
  {
    id: 8,
    intrebare:
      "Poliția solicită COD 0. Care este interpretarea completă și corectă?",
    optiuni: [
      "O singură unitate intervine cu sirenele pornite.",
      "Toate unitățile intervin cu sirenele pornite.",
      "Doar unitățile SMULS și ISULS intervin fără sirene.",
      "Toate unitățile solicitate se deplasează fără sirene.",
    ],
    raspunsCorect: "Toate unitățile solicitate se deplasează fără sirene.",
  },
  {
    id: 9,
    intrebare:
      "Ești M-523 și ai nevoie de un echipaj de poliție. Poți utiliza personal COD 5?",
    optiuni: [
      "Da, dacă deții certificatul RADIO.",
      "Nu, utilizarea COD 5 este permisă începând cu gradul M-400.",
      "Da, dacă transmiți locația prin 10-20.",
      "Nu, COD 5 este rezervat exclusiv conducerii.",
    ],
    raspunsCorect: "Nu, utilizarea COD 5 este permisă începând cu gradul M-400.",
  },
  {
    id: 10,
    intrebare:
      "Ești M-412, ai preluat un apel, te deplasezi către pacient și, după evaluarea situației, constați că ai nevoie de încă un echipaj medical. Care este succesiunea logică a codurilor?",
    optiuni: [
      "10-1 → 10-76 → 10-78.",
      "10-13 → 10-20 → 10-78.",
      "10-1 → 10-20 → COD 5.",
      "10-4 → 10-76 → 10-55.",
    ],
    raspunsCorect: "10-1 → 10-76 → 10-78.",
  },
  {
    id: 11,
    intrebare: "Care este diferența dintre codurile 10-20 și 10-76?",
    optiuni: [
      "10-20 indică destinația, iar 10-76 confirmă sosirea.",
      "Ambele indică poziția curentă.",
      "10-20 indică locul intervenției, iar 10-76 solicită sprijin.",
      "10-20 indică poziția actuală, iar 10-76 indică deplasarea către o destinație.",
    ],
    raspunsCorect:
      "10-20 indică poziția actuală, iar 10-76 indică deplasarea către o destinație.",
  },
  {
    id: 12,
    intrebare:
      "Dispecerul anunță regruparea la helipad. Care dintre următoarele transmisii identifică explicit atât regruparea, cât și locația?",
    optiuni: [
      "M-215, 10-33, 10-76 helipad.",
      "M-215, 10-78, 10-20 helipad.",
      "M-215, 10-39, 10-20 helipad.",
      "M-215, 10-39, 10-55 helipad.",
    ],
    raspunsCorect: "M-215, 10-39, 10-20 helipad.",
  },
  {
    id: 13,
    intrebare:
      "Ajungi la un apel și, după verificarea situației, constați că acesta este fals. Ce cod trebuie utilizat?",
    optiuni: ["10-11.", "10-99.", "10-55.", "10-100."],
    raspunsCorect: "10-11.",
  },
  {
    id: 14,
    intrebare:
      "În cadrul unui jaf, coordonatorul are un grad medical inferior unui membru ISULS prezent. Cum se aplică disciplina pe stație?",
    optiuni: [
      "Membrul ISULS preia automat coordonarea.",
      "Gradul medical superior poate ignora coordonatorul.",
      "Coordonatorul conduce, dar callsign-urile și codurile rămân obligatorii pe tot parcursul jafului.",
      "Se respectă autoritatea coordonatorului, cu excepția conducerii, iar comunicarea pe durata jafului se adaptează procedurii fără callsign-uri și coduri.",
    ],
    raspunsCorect:
      "Se respectă autoritatea coordonatorului, cu excepția conducerii, iar comunicarea pe durata jafului se adaptează procedurii fără callsign-uri și coduri.",
  },
  {
    id: 15,
    intrebare:
      "Un cadru medical M-315 efectuează următoarele comunicări:\n• Transmite 10-41 verbal pe stație.\n• Solicită COD 5, oferind detaliile necesare pe dispecer.\n• Anunță M-315 +1 pentru patrula cu un coleg.\nCâte dintre aceste trei comunicări respectă regulamentul?",
    optiuni: ["Una singură.", "Două.", "Toate trei.", "Niciuna."],
    raspunsCorect: "Două.",
  },
];
