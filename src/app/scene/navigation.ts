import { OBSTACLES, ZONES_LIBRES } from "./disposition";

type Rect = [number, number, number, number];

// Murs et meubles sont dans le GLB. Tableaux vides gardés pour que mobilier.tsx compile encore.
// shortcut: à supprimer avec le composant Murs de mobilier.tsx
export type Zone = { x0: number; x1: number; z0: number; z1: number; verre?: boolean; h?: number };
export const MURS: Zone[] = [];
export const MEUBLES: Zone[] = [];

export type Lieu = {
  nom: string;
  x: number;
  z: number;
  dx: number; // direction du regard à l'arrivée (dx, dz)
  dz: number;
  assis: boolean;
  poids: number;
  duree: [number, number];
};

const CELLULE = 0.25;
const MARGE = 0.2;
const GX0 = -8.25; // grille de x -8,25 à 19,25 et z -6,25 à 6,25 (bâtiment, couloir et salle)
const GZ0 = -6.25;
const NX = 110;
const NZ = 50;

function centre(i: number): [number, number] {
  return [GX0 + ((i % NX) + 0.5) * CELLULE, GZ0 + (Math.floor(i / NX) + 0.5) * CELLULE];
}

function cellule(x: number, z: number): number {
  const ix = Math.min(NX - 1, Math.max(0, Math.floor((x - GX0) / CELLULE)));
  const iz = Math.min(NZ - 1, Math.max(0, Math.floor((z - GZ0) / CELLULE)));
  return iz * NX + ix;
}

function dans(x: number, z: number, [x0, x1, z0, z1]: Rect, marge = 0): boolean {
  return x > x0 - marge && x < x1 + marge && z > z0 - marge && z < z1 + marge;
}

const bloque = new Uint8Array(NX * NZ);
for (let i = 0; i < NX * NZ; i++) {
  const [x, z] = centre(i);
  const libre = ZONES_LIBRES.some((r) => dans(x, z, r));
  const obstacle = OBSTACLES.some((r) => dans(x, z, r, MARGE));
  bloque[i] = libre && !obstacle ? 0 : 1;
}

// Coordonnées Three.js du plan 16 × 12 m ; dx, dz = direction du regard à l'arrivée
const LIEUX_FIXES: Lieu[] = [
  { nom: "frigo", x: 0.7, z: -4.9, dx: 0, dz: -1, assis: false, poids: 3, duree: [20, 90] },
  { nom: "plan de travail", x: -1.0, z: -4.7, dx: 0, dz: -1, assis: false, poids: 3, duree: [20, 90] },
  { nom: "fontaine", x: 2.2, z: -4.6, dx: 0, dz: -1, assis: false, poids: 1, duree: [5, 20] },
  { nom: "accueil", x: 5.3, z: 2.0, dx: 1, dz: 0, assis: false, poids: 2, duree: [60, 300] },
  { nom: "canapé", x: -1.3, z: -3.8, dx: 0, dz: 1, assis: true, poids: 3, duree: [600, 3000] },
  { nom: "canapé", x: -0.5, z: -3.8, dx: 0, dz: 1, assis: true, poids: 2, duree: [600, 3000] },
  { nom: "canapé", x: 0.3, z: -3.8, dx: 0, dz: 1, assis: true, poids: 2, duree: [600, 3000] },
  { nom: "fauteuil", x: -2.0, z: -2.4, dx: 1, dz: 0, assis: true, poids: 2, duree: [300, 1800] },
  { nom: "fauteuil", x: 1.0, z: -2.4, dx: -1, dz: 0, assis: true, poids: 2, duree: [300, 1800] },
  { nom: "table à manger", x: 3.25, z: -3.35, dx: 0, dz: 1, assis: true, poids: 1, duree: [600, 2400] },
  { nom: "table à manger", x: 3.95, z: -3.35, dx: 0, dz: 1, assis: true, poids: 1, duree: [600, 2400] },
  { nom: "table à manger", x: 3.25, z: -1.85, dx: 0, dz: -1, assis: true, poids: 1, duree: [600, 2400] },
  { nom: "table à manger", x: 3.95, z: -1.85, dx: 0, dz: -1, assis: true, poids: 1, duree: [600, 2400] },
];

// Salles de réunion : chaises de part et d'autre des deux grandes tables
const LIEUX_REUNION: Lieu[] = [-4.0, 0].flatMap((zc): Lieu[] =>
  [-0.8, 0, 0.8].flatMap((d): Lieu[] => [
    { nom: "réunion", x: -6.95, z: zc + d, dx: 1, dz: 0, assis: true, poids: 0.6, duree: [600, 1800] },
    { nom: "réunion", x: -5.25, z: zc + d, dx: -1, dz: 0, assis: true, poids: 0.6, duree: [600, 1800] },
  ])
);

// Postes de travail : bureau partagé, bureau double, deux bureaux individuels
const LIEUX_POSTES: Lieu[] = [
  { nom: "bureau partagé", x: -1.4, z: 3.25, dx: 0, dz: 1, assis: true, poids: 1, duree: [600, 2400] },
  { nom: "bureau partagé", x: -0.2, z: 3.25, dx: 0, dz: 1, assis: true, poids: 1, duree: [600, 2400] },
  { nom: "bureau partagé", x: 1.0, z: 3.25, dx: 0, dz: 1, assis: true, poids: 1, duree: [600, 2400] },
  { nom: "bureau partagé", x: -1.4, z: 5.15, dx: 0, dz: -1, assis: true, poids: 1, duree: [600, 2400] },
  { nom: "bureau partagé", x: -0.2, z: 5.15, dx: 0, dz: -1, assis: true, poids: 1, duree: [600, 2400] },
  { nom: "bureau partagé", x: 1.0, z: 5.15, dx: 0, dz: -1, assis: true, poids: 1, duree: [600, 2400] },
  { nom: "bureau double", x: 1.8, z: 1.1, dx: 0, dz: 1, assis: true, poids: 1, duree: [600, 2400] },
  { nom: "bureau double", x: 3.0, z: 1.1, dx: 0, dz: 1, assis: true, poids: 1, duree: [600, 2400] },
  { nom: "bureau double", x: 1.8, z: 2.9, dx: 0, dz: -1, assis: true, poids: 1, duree: [600, 2400] },
  { nom: "bureau double", x: 3.0, z: 2.9, dx: 0, dz: -1, assis: true, poids: 1, duree: [600, 2400] },
  { nom: "bureau individuel", x: -1.8, z: -0.45, dx: 0, dz: 1, assis: true, poids: 1, duree: [600, 2400] },
  { nom: "bureau individuel", x: 4.8, z: 1.95, dx: 0, dz: -1, assis: true, poids: 1, duree: [600, 2400] },
];

// Salle de cours : élèves face au tableau, formateur devant, tableau à consulter
const LIEUX_SALLE: Lieu[] = [
  ...[13.2, 15.0, 16.8].map((x): Lieu => ({ nom: "salle de cours", x, z: 0.75, dx: 0, dz: -1, assis: true, poids: 1, duree: [600, 2400] })),
  ...[13.2, 15.0, 16.8].map((x): Lieu => ({ nom: "salle de cours", x, z: -1.25, dx: 0, dz: -1, assis: true, poids: 1, duree: [600, 2400] })),
  { nom: "formateur", x: 15.0, z: 1.4, dx: 0, dz: -1, assis: false, poids: 1, duree: [60, 300] },
  { nom: "tableau de la salle", x: 15.0, z: -3.2, dx: 0, dz: -1, assis: false, poids: 1, duree: [30, 300] },
];

const LIEUX = [...LIEUX_FIXES, ...LIEUX_REUNION, ...LIEUX_POSTES, ...LIEUX_SALLE];

export function pointLibre(): [number, number] {
  for (let k = 0; k < 60; k++) {
    const [x0, x1, z0, z1] = ZONES_LIBRES[Math.floor(Math.random() * ZONES_LIBRES.length)];
    const i = cellule(x0 + Math.random() * (x1 - x0), z0 + Math.random() * (z1 - z0));
    if (!bloque[i]) return centre(i);
  }
  return [0, 0];
}

export function choisirLieu(actuel: string): Lieu {
  if (Math.random() < 0.2) {
    const [x, z] = pointLibre();
    const a = Math.random() * Math.PI * 2;
    return { nom: "promenade", x, z, dx: Math.cos(a), dz: Math.sin(a), assis: false, poids: 0, duree: [5, 30] };
  }
  const candidats = LIEUX.filter((l) => l.nom !== actuel);
  const total = candidats.reduce((s, l) => s + l.poids, 0);
  let r = Math.random() * total;
  for (const l of candidats) {
    r -= l.poids;
    if (r <= 0) return l;
  }
  return candidats[0];
}

export function dureeBureau(): number {
  return Math.random() < 0.25 ? 900 + Math.random() * 2700 : 60 + Math.random() * 240;
}

class Tas {
  private cles: number[] = [];
  private vals: number[] = [];

  get taille() {
    return this.vals.length;
  }

  push(cle: number, val: number) {
    this.cles.push(cle);
    this.vals.push(val);
    let k = this.vals.length - 1;
    while (k > 0) {
      const p = (k - 1) >> 1;
      if (this.cles[p] <= this.cles[k]) break;
      this.echange(p, k);
      k = p;
    }
  }

  pop(): number {
    const haut = this.vals[0];
    const dc = this.cles.pop()!;
    const dv = this.vals.pop()!;
    if (this.vals.length > 0) {
      this.cles[0] = dc;
      this.vals[0] = dv;
      let k = 0;
      const n = this.vals.length;
      for (;;) {
        const l = 2 * k + 1;
        const r = l + 1;
        let m = k;
        if (l < n && this.cles[l] < this.cles[m]) m = l;
        if (r < n && this.cles[r] < this.cles[m]) m = r;
        if (m === k) break;
        this.echange(m, k);
        k = m;
      }
    }
    return haut;
  }

  private echange(a: number, b: number) {
    [this.cles[a], this.cles[b]] = [this.cles[b], this.cles[a]];
    [this.vals[a], this.vals[b]] = [this.vals[b], this.vals[a]];
  }
}

function heuristique(i: number, g: number): number {
  const dx = Math.abs((i % NX) - (g % NX));
  const dz = Math.abs(Math.floor(i / NX) - Math.floor(g / NX));
  return (dx + dz + (Math.SQRT2 - 2) * Math.min(dx, dz)) * CELLULE;
}

export function trouverChemin(depart: [number, number], arrivee: [number, number]): [number, number][] {
  const s = cellule(depart[0], depart[1]);
  const g = cellule(arrivee[0], arrivee[1]);
  if (s === g) return [];

  const ouvert = new Tas();
  const coutG = new Float64Array(NX * NZ).fill(Infinity);
  const parent = new Int32Array(NX * NZ).fill(-1);
  const ferme = new Uint8Array(NX * NZ);
  coutG[s] = 0;
  ouvert.push(heuristique(s, g), s);

  const voisins: [number, number, number][] = [
    [1, 0, 1],
    [-1, 0, 1],
    [0, 1, 1],
    [0, -1, 1],
    [1, 1, Math.SQRT2],
    [1, -1, Math.SQRT2],
    [-1, 1, Math.SQRT2],
    [-1, -1, Math.SQRT2],
  ];

  while (ouvert.taille > 0) {
    const i = ouvert.pop();
    if (i === g) break;
    if (ferme[i]) continue;
    ferme[i] = 1;
    const ix = i % NX;
    const iz = Math.floor(i / NX);
    for (const [dx, dz, c] of voisins) {
      const jx = ix + dx;
      const jz = iz + dz;
      if (jx < 0 || jz < 0 || jx >= NX || jz >= NZ) continue;
      const j = jz * NX + jx;
      if (ferme[j] || (bloque[j] && j !== g)) continue;
      if (dx !== 0 && dz !== 0) {
        const a = iz * NX + jx;
        const b = jz * NX + ix;
        if ((bloque[a] && a !== g) || (bloque[b] && b !== g)) continue;
      }
      const nouveau = coutG[i] + c * CELLULE;
      if (nouveau < coutG[j]) {
        coutG[j] = nouveau;
        parent[j] = i;
        ouvert.push(nouveau + heuristique(j, g), j);
      }
    }
  }

  if (parent[g] === -1) return [];
  const chemin: [number, number][] = [];
  for (let k = g; k !== s; k = parent[k]) chemin.push(centre(k));
  return chemin.reverse();
}