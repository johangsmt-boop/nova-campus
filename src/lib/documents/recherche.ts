import { prisma } from "@/lib/database/db";

const EXTRAIT = 1200;
const STOP = new Set([
  "pour", "dans", "avec", "sans", "quel", "quelle", "quels", "quelles",
  "comment", "explique", "donne", "moi", "quoi", "entre", "sont", "être",
  "plan", "faire", "dont", "elle", "vous", "nous", "leur", "leurs",
]);

export type Passage = { titre: string; extrait: string };

export async function passagesPertinents(matiere: string, consigne: string): Promise<Passage[]> {
  const mots = [...new Set(consigne.toLowerCase().split(/[^\p{L}\p{N}]+/u))]
    .filter((m) => m.length > 3 && !STOP.has(m))
    .slice(0, 5);
  if (mots.length === 0) return [];

   const candidats = await prisma.document.findMany({
    where: {
      matiere,
      OR: mots.flatMap((mot) => [
        { titre: { contains: mot } },
        { contenu: { contains: mot } },
      ]),
    },
    select: { titre: true, contenu: true },
    take: 10,
  });

   const score = (d: { titre: string; contenu: string }) => {
    const titre = d.titre.toLowerCase();
    const texte = d.contenu.toLowerCase();
    return mots.reduce(
      (total, m) => total + (titre.includes(m) ? 3 : 0) + (texte.includes(m) ? 1 : 0),
      0,
    );
  };
  const meilleurs = candidats.sort((a, b) => score(b) - score(a)).slice(0, 2);

  return meilleurs.map(({ titre, contenu }) => {
    const minuscules = contenu.toLowerCase();
    const positions = mots.map((m) => minuscules.indexOf(m)).filter((i) => i >= 0);
    const debut = positions.length ? Math.max(0, Math.min(...positions) - 200) : 0;
    return { titre, extrait: contenu.slice(debut, debut + EXTRAIT) };
  });
}