import { Text } from "@react-three/drei";
import { useEffect, useState } from "react";
import { Boite, ChaiseBureau, Plante, BOIS, BRUN, CREME, NOIR } from "./mobilier";

export const MATIERES: { nom: string; couleur: string }[] = [
  { nom: "DEV", couleur: "#D97757" },
  { nom: "CYBER", couleur: "#6b7fa8" },
  { nom: "CEJM", couleur: "#9CAF88" },
  { nom: "MATHS", couleur: "#c9a227" },
  { nom: "ENGLISH", couleur: "#8b5e83" },
  { nom: "CULTURE", couleur: "#5f8f8b" },
];

const CX = 18;

export function SalleCours({ onChoisir }: { onChoisir: (matiere: string) => void }) {
  return (
    <group>
      {/* couloir de 4 m entre la maison et la salle */}
      <Boite pos={[12, -0.04, 0]} taille={[4, 0.08, 2.4]} couleur="#F3E3D3" />
      <Boite pos={[12, 1.2, -1.2]} taille={[4, 2.4, 0.12]} couleur={CREME} />
      <Boite pos={[12, 1.2, 1.2]} taille={[4, 2.4, 0.12]} couleur={CREME} />

      {/* salle de cours, entrée ouverte au centre du mur ouest */}
      <Boite pos={[CX, -0.04, 0]} taille={[8, 0.08, 10]} couleur="#F3E3D3" />
      <Boite pos={[CX, 1.2, -5]} taille={[8, 2.4, 0.15]} couleur={CREME} />
      <Boite pos={[CX, 1.2, 5]} taille={[8, 2.4, 0.15]} couleur={CREME} />
      <Boite pos={[22, 1.2, 0]} taille={[0.15, 2.4, 10]} couleur={CREME} />
      <Boite pos={[14, 1.2, -3.1]} taille={[0.15, 2.4, 3.8]} couleur={CREME} />
      <Boite pos={[14, 1.2, 3.1]} taille={[0.15, 2.4, 3.8]} couleur={CREME} />

      {/* grand tableau avec une case par matière */}
      <Boite pos={[CX, 1.6, -4.9]} taille={[6.4, 1.9, 0.03]} couleur="#FFFFFF" />
      <Text position={[CX, 2.3, -4.86]} fontSize={0.2} color="#3D3450" anchorX="center" anchorY="middle">
        COURS
      </Text>
      {MATIERES.map((m, i) => (
        <group key={m.nom} position={[CX - 2.5 + i * 1.0, 1.5, -4.84]}>
          <mesh
            onClick={(e) => {
              e.stopPropagation();
              onChoisir(m.nom);
            }}
          >
            <boxGeometry args={[0.85, 0.7, 0.04]} />
            <meshStandardMaterial color={m.couleur} />
          </mesh>
          <Text position={[0, 0, 0.03]} fontSize={0.11} maxWidth={0.8} color="#3D3450" anchorX="center" anchorY="middle">
            {m.nom}
          </Text>
        </group>
      ))}

      {/* bureau du professeur */}
      <Boite pos={[CX, 0.75, -3.2]} taille={[1.6, 0.05, 0.7]} couleur={BOIS} />
      <Boite pos={[CX, 0.37, -3.2]} taille={[1.4, 0.7, 0.6]} couleur={BRUN} />

      {/* bureaux des élèves */}
      {[15.5, 17.5, 19.5].flatMap((x) =>
        [0, 2].map((z) => (
          <group key={`${x}-${z}`} position={[x, 0, z]}>
            <Boite pos={[0, 0.75, 0]} taille={[1.2, 0.05, 0.6]} couleur={BOIS} />
            <Boite pos={[0, 0.37, 0]} taille={[0.05, 0.75, 0.5]} couleur={NOIR} />
            <ChaiseBureau z={0.6} />
          </group>
        ))
      )}

      <Plante position={[21.3, 0, -4.3]} />
      <Plante position={[14.6, 0, 4.3]} />
    </group>
  );
}
type DocResume = { id: number; titre: string; matiere: string };
type DocComplet = DocResume & { contenu: string };

export function PanneauCours({ matiere, onFermer }: { matiere: string; onFermer: () => void }) {
  const [docs, setDocs] = useState<DocResume[] | null>(null);
  const [lecture, setLecture] = useState<DocComplet | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);

  useEffect(() => {
    let actif = true;
    fetch("/api/documents")
      .then((r) => r.json())
      .then((liste: DocResume[]) => {
        if (actif) setDocs(liste.filter((d) => d.matiere === matiere));
      })
      .catch(() => {
        if (actif) setErreur("Impossible de charger les cours.");
      });
    return () => {
      actif = false;
    };
  }, [matiere]);

  async function lire(id: number) {
    setErreur(null);
    try {
      const res = await fetch(`/api/documents/${id}`);
      const doc = await res.json();
      if (!res.ok) throw new Error(doc.erreur);
      setLecture(doc);
    } catch {
      setErreur("Impossible d'ouvrir ce cours.");
    }
  }

  return (
    <div className="absolute left-4 top-4 flex max-h-[60vh] w-96 flex-col rounded-xl bg-white p-4 text-sm text-stone-800 shadow-lg">
      <div className="mb-2 flex items-center justify-between">
        {lecture ? (
          <button type="button" onClick={() => setLecture(null)} className="text-stone-600 underline">
            ← Retour
          </button>
        ) : (
          <b>Cours {matiere}</b>
        )}
        <button type="button" onClick={onFermer} className="text-stone-500">
          ✕
        </button>
      </div>

      {erreur && <p className="mb-2 text-red-600">{erreur}</p>}

      {lecture ? (
        <>
          <p className="mb-2 font-medium">{lecture.titre}</p>
          <div className="overflow-y-auto whitespace-pre-wrap">{lecture.contenu}</div>
        </>
      ) : docs === null ? (
        <p className="text-stone-500">Chargement…</p>
      ) : docs.length === 0 ? (
        <p className="text-stone-500">Aucun cours importé pour {matiere}.</p>
      ) : (
        <ul className="overflow-y-auto">
          {docs.map((d) => (
            <li key={d.id}>
              <button
                type="button"
                onClick={() => lire(d.id)}
                className="w-full rounded px-2 py-1 text-left hover:bg-stone-100"
              >
                {d.titre}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}