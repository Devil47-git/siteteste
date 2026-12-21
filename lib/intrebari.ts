import type { Intrebare } from "@/intrebari/tip";
import { getTest } from "./config";
import { INTREBARI_SMULS } from "@/intrebari/smuls";
import { INTREBARI_REZIDENTIAT } from "@/intrebari/rezidentiat";
import { INTREBARI_BLS } from "@/intrebari/bls";
import { INTREBARI_RADIO } from "@/intrebari/radio";
import { INTREBARI_MDT } from "@/intrebari/mdt";

const BANCOURI: Record<string, Intrebare[]> = {
  smuls: INTREBARI_SMULS,
  rezidentiat: INTREBARI_REZIDENTIAT,
  bls: INTREBARI_BLS,
  radio: INTREBARI_RADIO,
  mdt: INTREBARI_MDT,
};

/** Indexul raspunsului corect, sau -1 daca `raspunsCorect` nu se potriveste. */
export function indexCorect(q: Intrebare): number {
  return q.optiuni.indexOf(q.raspunsCorect);
}

/** Verifica daca intrebarea e utilizabila (cel putin 2 optiuni + raspuns corect valid). */
export function intrebareValida(q: Intrebare): boolean {
  if (!q || typeof q.intrebare !== "string" || !q.intrebare.trim()) return false;
  if (!Array.isArray(q.optiuni) || q.optiuni.length < 2) return false;
  return indexCorect(q) >= 0;
}

export function intrebariPentru(testId: string): Intrebare[] {
  return BANCOURI[testId] ?? [];
}

/** Numarul de intrebari rulate efectiv intr-o tentativa (poate fi mai mic decat banca totala). */
export function totalIntrebari(testId: string): number {
  const bankLen = intrebariPentru(testId).length;
  const t = getTest(testId);
  if (t && "numarIntrebari" in t && typeof t.numarIntrebari === "number") {
    return Math.min(bankLen, t.numarIntrebari);
  }
  return bankLen;
}

/** Pozitiile intrebarilor problematice din banca (pentru /api/health). */
export function intrebariProbleme(testId: string): number[] {
  return intrebariPentru(testId)
    .map((q, i) => (intrebareValida(q) ? -1 : i))
    .filter((i) => i >= 0);
}

export function intrebareLa(testId: string, index: number): Intrebare | null {
  return intrebariPentru(testId)[index] ?? null;
}

/** hash numeric determinist, in [0, 2^32) */
export function hashInt(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

/** Shuffle determinist pe baza attemptId, ca reluarea aceleiasi intrebari sa difere. */
export function shuffleDeterministic<T>(arr: T[], seed: string): T[] {
  const out = [...arr];
  let h = hashInt(seed);
  const rnd = () => {
    h ^= h << 13;
    h >>>= 0;
    h ^= h >> 17;
    h ^= h << 5;
    h >>>= 0;
    return h / 4294967296;
  };
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function ordineIntrebari(testId: string, attemptId: string): number[] {
  const toate = shuffleDeterministic(
    intrebariPentru(testId).map((_, i) => i),
    `${attemptId}:${testId}`,
  );
  const limita = totalIntrebari(testId);
  return toate.slice(0, limita);
}

/**
 * Returneaza optiunile intrebarii amestecate si pozitia raspunsului corect.
 * Totul e determinist pe baza attemptId + indexul intrebarii in banca, deci:
 *  - la aceeasi intrebare, optiunile au mereu aceeasi ordine (reload nu schimba nimic),
 *  - intre doua tentative diferite, ordinea variantelor si pozitia raspunsului corect difera.
 */
export function optiuniAmestecate(
  testId: string,
  index: number,
  attemptId: string,
): { optiuni: string[]; indexCorect: number } | null {
  const p = permutare(testId, index, attemptId);
  if (!p) return null;
  return { optiuni: p.elemente.map((e) => e.text), indexCorect: p.pozCorect };
}

/** Permutarea optiunilor unei intrebari, pastrand indicii originali.
 *
 * Ordinea variantelor este amestecata, iar pozitia raspunsului corect este
 * aleasa dintr-o distributie uniforma pe variante, ca sa nu se poata ghici
 * raspunsul dupa o pozitie fixa.
 */
function permutare(
  testId: string,
  index: number,
  attemptId: string,
): { elemente: { text: string; i: number }[]; pozCorect: number } | null {
  const q = intrebareLa(testId, index);
  if (!q) return null;
  const corect = indexCorect(q);
  if (corect < 0) return null;

  const etichete = q.optiuni.map((text, i) => ({ text, i }));
  const amestecate = shuffleDeterministic(etichete, `${attemptId}:${testId}:opt:${index}`);

  // Pozitia afisata a raspunsului corect: aleatorie dar fara a repeta
  // consecutiv aceeasi pozitie, ca variantele sa alterneze constant.
  // `index` e indexul intrebarii in banca; pozitia ei in tentativa se afla
  // din ordinea intrebarilor.
  const pozAlesa = alegePozCorect(amestecate.length, index, attemptId, testId);

  const baza = amestecate.findIndex((e) => e.i === corect);
  if (baza < 0) return null;
  const element = amestecate.splice(baza, 1)[0];
  amestecate.splice(pozAlesa, 0, element);
  return { elemente: amestecate, pozCorect: pozAlesa };
}

/**
 * Alege pozitia raspunsului corect pentru intrebarea `indexBanca` din tentativa
 * cu `attemptId`. Distribuie raspunsurile uniform pe variante, iar doua intrebari
 * consecutive nu primesc niciodata aceeasi pozitie corecta (variantele "se
 * alterneaza constant").
 */
function alegePozCorect(
  numarVariante: number,
  indexBanca: number,
  attemptId: string,
  testId: string,
): number {
  if (numarVariante <= 1) return 0;
  const rnd = seedRng(`${attemptId}:${testId}:poz-intrebare`);
  const ordine = ordineIntrebari(testId, attemptId);
  const pozitie = ordine.indexOf(indexBanca);
  if (pozitie < 0) return 0;

  let precedenta = -1;
  let ales = -1;
  for (let p = 0; p <= pozitie; p++) {
    const qIdx = ordine[p];
    const n = intrebareLa(testId, qIdx)?.optiuni.length ?? numarVariante;
    const val = alege(rnd, n, precedenta);
    if (p === pozitie) ales = val;
    precedenta = val;
  }
  return ales >= 0 ? ales : 0;
}

/** PRNG determinist (mulberry32) dintr-un seed text. */
function seedRng(seed: string): () => number {
  let h = hashInt(seed) || 1;
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Alege o pozitie uniforma diferita de precedenta, pentru alternanta continua. */
function alege(rnd: () => number, n: number, precedenta: number): number {
  const disponibile = [...Array(n).keys()].filter((k) => k !== precedenta);
  return disponibile[Math.floor(rnd() * disponibile.length)];
}

/**
 * Translateaza pozitia afisata de client in indexul original din banca.
 * Fiecare element e o pozitie distincta, deci maparea e bijectiva si reversibila.
 */
export function pozitieLaOriginal(
  testId: string,
  index: number,
  attemptId: string,
  pozitie: number,
): number {
  const p = permutare(testId, index, attemptId);
  if (!p || pozitie < 0 || pozitie >= p.elemente.length) return -1;
  return p.elemente[pozitie].i;
}

/** Verifica daca pozitia afisata de client este cea corecta. */
export function variantaCorecta(
  testId: string,
  index: number,
  attemptId: string,
  pozitie: number,
): boolean {
  const p = permutare(testId, index, attemptId);
  return !!p && p.pozCorect === pozitie;
}
