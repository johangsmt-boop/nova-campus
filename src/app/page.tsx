"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Link from "next/link";
import { useState } from "react";
import {
  Boite,
  Couloir,
  Cuisine,
  CREME,
  Murs,
  Plante,
  PosteTravail,
  Reunion,
  SABLE,
  Salon,
} from "./mobilier";
import { CABINES } from "./navigation";
import { PNJ, type Agent } from "./personnages";
import { PanneauCours, SalleCours } from "./salle-cours";
import { TableauMissions, type Mission } from "./tableau";

const AGENTS: Agent[] = [
  { nom: "DEV", statut: "Refactoring", couleur: "#D97757", peau: "#f1c27d", cheveux: "#c2410c", coiffure: "court", lunettes: false, pantalon: "#1e293b", x: -7.5, z: -7.5 },
  { nom: "CYBER", statut: "Audit des logs", couleur: "#6b7fa8", peau: "#8d5524", cheveux: "#111827", coiffure: "court", lunettes: true, pantalon: "#334155", x: 7.5, z: -7.5 },
  { nom: "CEJM", statut: "Relecture du cours", couleur: "#9CAF88", peau: "#e0ac69", cheveux: "#4a2c1a", coiffure: "long", lunettes: false, pantalon: "#44403c", x: -7.5, z: 7.5 },
  { nom: "CULTURE", statut: "Analyse de texte", couleur: "#5f8f8b", peau: "#f1c27d", cheveux: "#1f1f1f", coiffure: "chignon", lunettes: false, pantalon: "#1e293b", x: 7.5, z: 7.5 },
  { nom: "ENGLISH", statut: "Vocabulaire", couleur: "#8b5e83", peau: "#c68642", cheveux: "#2a1810", coiffure: "long", lunettes: false, pantalon: "#292524", x: 0, z: -7.5 },
  { nom: "MATHS", statut: "Exercices", couleur: "#c9a227", peau: "#ffdbac", cheveux: "#d6a24a", coiffure: "court", lunettes: true, pantalon: "#1e3a5f", x: 0, z: 7.5 },
];

export default function ScenePage() {
  const [ouvert, setOuvert] = useState<string | null>(null);
  const [mission, setMission] = useState<Mission | null>(null);
  const [matiere, setMatiere] = useState<string | null>(null);

  return (
    <main className="relative h-screen w-full" style={{ background: CREME }}>
      <Canvas orthographic camera={{ position: [24, 20, 24], zoom: 16 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[6, 12, 6]} intensity={0.6} />

        <Boite pos={[0, -0.05, 0]} taille={[20, 0.1, 20]} couleur={SABLE} />
        <Murs />

        <Cuisine />
        <Salon />
        <Reunion />
        <Couloir />
        <SalleCours onChoisir={setMatiere} />
        <TableauMissions onChoisir={setMission} />

        {CABINES.map((c) => (
          <Plante key={`plante-${c.nom}`} position={[c.x + 1.8, 0, c.z + 1.8]} />
        ))}
        {AGENTS.map((a) => (
          <PosteTravail key={`poste-${a.nom}`} x={a.x} z={a.z} couleur={a.couleur} />
        ))}
        {AGENTS.map((a) => (
          <PNJ
            key={`pnj-${a.nom}`}
            agent={a}
            ouvert={ouvert === a.nom}
            onOuvrir={setOuvert}
            onFermer={() => setOuvert(null)}
          />
        ))}

        <OrbitControls target={[6, 0.5, 0]} enablePan={false} />
      </Canvas>

      {matiere && <PanneauCours matiere={matiere} onFermer={() => setMatiere(null)} />}

      {mission && (
        <div className="absolute right-4 top-4 w-80 rounded-xl bg-white p-4 text-sm text-stone-800 shadow-lg">
          <div className="mb-2 flex items-center justify-between">
            <b>
              {mission.agent} · {mission.statut}
            </b>
            <button type="button" onClick={() => setMission(null)} className="text-stone-500">
              ✕
            </button>
          </div>
          <p className="mb-2 font-medium">{mission.titre}</p>
          <div className="max-h-72 overflow-y-auto whitespace-pre-wrap">
            {mission.resultat ?? mission.erreur ?? "Pas encore de réponse."}
          </div>
        </div>
      )}

      <div className="absolute bottom-4 left-4 rounded-xl bg-white/90 p-4 text-stone-800 shadow">
        <p>Cliquez sur un personnage pour lui poser une question.</p>
        <p>Cliquez sur un post-it du mur est de la salle de cours pour voir le résultat.</p>
        <p>Cliquez sur une matière du grand tableau de la salle de cours.</p>
        <Link href="/" className="mt-2 block underline">
          Version 2D
        </Link>
      </div>
    </main>
  );
}