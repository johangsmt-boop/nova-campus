export type Zone = {
  x0: number;
  x1: number;
  z0: number;
  z1: number;
  verre?: boolean;
  h?: number;
};

export type Cabine = {
  nom: string;
  x: number;
  z: number;
  porte: "N" | "S" | "E" | "W";
};

export type Lieu = {
  nom: string;
  x: number;
  z: number;
  dx: number;
  dz: number;
  assis: boolean;
  poids: number;
  duree: [number, number];
};

const TAILLE = 10;
const CELLULE = 0.25;
const N = Math.round((2 * TAILLE) / CELLULE);
const MARGE = 0.25;

export const CABINES: Cabine[] = [
  { nom: "DEV", x: -7.5, z: -7.5, porte: "S" },
  { nom: "CYBER", x: 7.5, z: -7.5, porte: "S" },
  { nom: "CEJM", x: -7.5, z: 7.5, porte: "N" },
  { nom: "CULTURE", x: 7.5, z: 7.5, porte: "N" },
  { nom: "ENGLISH", x: 0, z: -7.5, porte: "S" },
  { nom: "MATHS", x: 0, z: 7.5, porte: "N" },
];

function paroiAvecPorte(cx: number, cz: number, porte: Cabine["porte"]): Zone[] {
  const d = 2.5;
  const o = 0.6;
  const e = 0.05;
  const horizontal = (z: number): Zone[] =>
    porte === (z < cz ? "N" : "S")
      ? [
          { x0: cx - d, x1: cx - o, z0: z - e, z1: z + e },
          { x0: cx + o, x1: cx + d, z0: z - e, z1: z + e },
        ]
      : [{ x0: cx - d, x1: cx + d, z0: z - e, z1: z + e }];
  const vertical = (x: number): Zone[] =>
    porte === (x < cx ? "W" : "E")
      ? [
          { x0: x - e, x1: x + e, z0: cz - d, z1: cz - o },
          { x0: x - e, x1: x + e, z0: cz + o, z1: cz + d },
        ]
      : [{ x0: x - e, x1: x + e, z0: cz - d, z1: cz + d }];
  return [...horizontal(cz - d), ...horizontal(cz + d), ...vertical(cx - d), ...vertical(cx + d)];
}

export const MURS: Zone[] = [
  { x0: -10, x1: 10, z0: -10.06, z1: -9.94, h: 3 },
  { x0: -10.06, x1: -9.94, z0: -10, z1: 10, h: 3 },
  ...CABINES.flatMap((c) =>
    paroiAvecPorte(c.x, c.z, c.porte).map((z) => ({ ...z, verre: true, h: 2.4 }))
  ),
  { x0: -3.55, x1: -3.45, z0: -3.5, z1: -0.6, h: 2.6 },
  { x0: -3.55, x1: -3.45, z0: 0.6, z1: 3.5, h: 2.6 },
  { x0: 3.45, x1: 3.55, z0: -3.5, z1: 3.5, h: 2.6 },
  { x0: -3.5, x1: -1.3, z0: -3.55, z1: -3.45, h: 2.6 },
  { x0: -1.3, x1: 1.3, z0: -3.55, z1: -3.45, h: 2.6, verre: true },
  { x0: 1.3, x1: 3.5, z0: -3.55, z1: -3.45, h: 2.6 },
  { x0: -3.5, x1: -1.3, z0: 3.45, z1: 3.55, h: 2.6 },
  { x0: -1.3, x1: 1.3, z0: 3.45, z1: 3.55, h: 2.6, verre: true },
  { x0: 1.3, x1: 3.5, z0: 3.45, z1: 3.55, h: 2.6 },
];

export const MEUBLES: Zone[] = [
  ...CABINES.flatMap((c) => [
    { x0: c.x - 0.85, x1: c.x + 0.85, z0: c.z - 0.45, z1: c.z + 0.45 },
    { x0: c.x + 1.5, x1: c.x + 2.1, z0: c.z + 1.5, z1: c.z + 2.1 },
  ]),
  { x0: -9.5, x1: -8.7, z0: -4, z1: 4 },
  { x0: -9.55, x1: -8.65, z0: -4, z1: -3.2 },
  { x0: -7.3, x1: -5.7, z0: -1.5, z1: 1.5 },
  { x0: -7.2, x1: -5.8, z0: 2.6, z1: 4.0 },
  { x0: -1.5, x1: 1.5, z0: -1.5, z1: 1.5 },
  { x0: 5.7, x1: 8.7, z0: 3.45, z1: 3.8 },
  { x0: 5.6, x1: 5.9, z0: 2.9, z1: 3.45 },
  { x0: 8.5, x1: 8.8, z0: 2.9, z1: 3.45 },
  { x0: 5.7, x1: 8.7, z0: -3.75, z1: -3.45 },
  { x0: 5.6, x1: 5.9, z0: -3.45, z1: -2.9 },
  { x0: 8.5, x1: 8.8, z0: -3.45, z1: -2.9 },
  { x0: 5.4, x1: 5.65, z0: -1.65, z1: -0.75 },
  { x0: 5.4, x1: 5.65, z0: 0.75, z1: 1.65 },
  { x0: 6.6, x1: 7.8, z0: -0.35, z1: 0.35 },
  { x0: 9.45, x1: 9.95, z0: -0.9, z1: 0.9 },
  { x0: 9.4, x1: 9.8, z0: -4.0, z1: -2.4 },
  { x0: 8.9, x1: 9.5, z0: 2.7, z1: 3.3 },
  { x0: 5.0, x1: 5.6, z0: 3.9, z1: 4.5 },
  { x0: -4.2, x1: -3.4, z0: -7.9, z1: -7.3 },
  { x0: 3.35, x1: 4.25, z0: -7.9, z1: -7.3 },
  { x0: -4.1, x1: -3.5, z0: 7.3, z1: 7.9 },
  { x0: 3.5, x1: 4.1, z0: 7.3, z1: 7.9 },
];

const TOUS = [...MURS, ...MEUBLES];

function centre(i: number): [number, number] {
  const ix = i % N;
  const iz = Math.floor(i / N);
  return [-TAILLE + (ix + 0.5) * CELLULE, -TAILLE + (iz + 0.5) * CELLULE];
}

function cellule(x: number, z: number): number {
  const ix = Math.min(N - 1, Math.max(0, Math.floor((x + TAILLE) / CELLULE)));
  const iz = Math.min(N - 1, Math.max(0, Math.floor((z + TAILLE) / CELLULE)));
  return iz * N + ix;
}

const bloque = new Uint8Array(N * N);
for (let i = 0; i < N * N; i++) {
  const [x, z] = centre(i);
  bloque[i] = TOUS.some(
    (r) => x > r.x0 - MARGE && x < r.x1 + MARGE && z > r.z0 - MARGE && z < r.z1 + MARGE
  )
    ? 1
    : 0;
}

const LIEUX_FIXES: Lieu[] = [
  { nom: "frigo", x: -7.9, z: -3.6, dx: -1, dz: 0, assis: false, poids: 3, duree: [20, 90] },
  { nom: "plan de travail", x: -7.9, z: -0.5, dx: -1, dz: 0, assis: false, poids: 3, duree: [20, 90] },
  { nom: "tabouret", x: -5.2, z: -1, dx: -1, dz: 0, assis: true, poids: 2, duree: [300, 1500] },
  { nom: "table à manger", x: -6.5, z: 2.2, dx: 0, dz: 1, assis: true, poids: 1, duree: [600, 2400] },
  { nom: "canapé", x: 7.2, z: 3, dx: 0, dz: -1, assis: true, poids: 3, duree: [600, 3000] },
  { nom: "canapé nord", x: 7.2, z: -2.9, dx: 0, dz: 1, assis: true, poids: 2, duree: [600, 3000] },
  { nom: "fauteuil", x: 5.9, z: -1.2, dx: 1, dz: 0, assis: true, poids: 2, duree: [300, 1800] },
  { nom: "télé", x: 8.6, z: -0.8, dx: 1, dz: 0, assis: false, poids: 2, duree: [30, 300] },
  { nom: "imprimante", x: 3.8, z: -6.2, dx: 0, dz: -1, assis: false, poids: 1, duree: [5, 20] },
  { nom: "fontaine", x: -3.8, z: 6.2, dx: 0, dz: 1, assis: false, poids: 1, duree: [5, 20] },
  { nom: "serveur", x: -3.8, z: -6.2, dx: 0, dz: -1, assis: false, poids: 1, duree: [10, 40] },
];

const LIEUX_REUNION: Lieu[] = Array.from({ length: 8 }, (_, k): Lieu => {
  const a = (k * Math.PI) / 4;
  return {
    nom: "réunion",
    x: Math.cos(a) * 2.6,
    z: Math.sin(a) * 2.6,
    dx: -Math.cos(a),
    dz: -Math.sin(a),
    assis: true,
    poids: 0.6,
    duree: [600, 1800],
  };
});

const LIEUX = [...LIEUX_FIXES, ...LIEUX_REUNION];

export function pointLibre(): [number, number] {
  for (let k = 0; k < 60; k++) {
    const i = cellule(-8.5 + Math.random() * 17, -8.5 + Math.random() * 17);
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
  const dx = Math.abs((i % N) - (g % N));
  const dz = Math.abs(Math.floor(i / N) - Math.floor(g / N));
  return (dx + dz + (Math.SQRT2 - 2) * Math.min(dx, dz)) * CELLULE;
}

export function trouverChemin(depart: [number, number], arrivee: [number, number]): [number, number][] {
  const s = cellule(depart[0], depart[1]);
  const g = cellule(arrivee[0], arrivee[1]);
  if (s === g) return [];

  const ouvert = new Tas();
  const coutG = new Float64Array(N * N).fill(Infinity);
  const parent = new Int32Array(N * N).fill(-1);
  const ferme = new Uint8Array(N * N);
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
    const ix = i % N;
    const iz = Math.floor(i / N);
    for (const [dx, dz, c] of voisins) {
      const jx = ix + dx;
      const jz = iz + dz;
      if (jx < 0 || jz < 0 || jx >= N || jz >= N) continue;
      const j = jz * N + jx;
      if (ferme[j] || (bloque[j] && j !== g)) continue;
      if (dx !== 0 && dz !== 0) {
        const a = iz * N + jx;
        const b = jz * N + ix;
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