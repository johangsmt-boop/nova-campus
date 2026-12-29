"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Link from "next/link";
import { useState } from "react";
import { Boite, CREME, SABLE } from "./mobilier";
import EnvironnementNova from "./EnvironnementNova";
import { PNJ, type Agent } from "./personnages";
import { PanneauCours } from "./salle-cours";
import { TableauMissions, type Mission } from "./tableau";
import OngletChat from "./OngletChat";

// x, z = bureau de l'agent : siège (voir disposition.ts) avec z - 0,75 m
const AGENTS: Agent[] = [
  { nom: "DEV", statut: "Refactoring", couleur: "#D97757", peau: "#f1c27d", cheveux: "#c2410c", coiffure: "court", lunettes: false, pantalon: "#1e293b", x: -1.4, z: 2.5 },
  { nom: "CYBER", statut: "Audit des logs", couleur: "#6b7fa8", peau: "#8d5524", cheveux: "#111827", coiffure: "court", lunettes: true, pantalon: "#334155", x: 1.0, z: 4.4 },
  { nom: "CEJM", statut: "Relecture du cours", couleur: "#9CAF88", peau: "#e0ac69", cheveux: "#4a2c1a", coiffure: "long", lunettes: false, pantalon: "#44403c", x: -0.2, z: 2.5 },
  { nom: "CULTURE", statut: "Analyse de texte", couleur: "#5f8f8b", peau: "#f1c27d", cheveux: "#1f1f1f", coiffure: "chignon", lunettes: false, pantalon: "#1e293b", x: 1.8, z: 0.35 },
  { nom: "ENGLISH", statut: "Vocabulaire", couleur: "#8b5e83", peau: "#c68642", cheveux: "#2a1810", coiffure: "long", lunettes: false, pantalon: "#292524", x: 3.0, z: 0.35 },
  { nom: "MATHS", statut: "Exercices", couleur: "#c9a227", peau: "#ffdbac", cheveux: "#d6a24a", coiffure: "court", lunettes: true, pantalon: "#1e3a5f", x: 1.0, z: 2.5 },
];

// Tuiles du grand tableau, dans l'ordre du blend (x = 13 + i × 0,8 m, z = -3,8)
const MATIERES = ["DEV", "CYBER", "CEJM", "MATHS", "ENGLISH", "CULTURE"];

export default function ScenePage() {
  const [ouvert, setOuvert] = useState<string | null>(null);
  const [choisi, setChoisi] = useState<string | null>(null);
  const [mission, setMission] = useState<Mission | null>(null);
  const [matiere, setMatiere] = useState<string | null>(null);

  return (
    <main className="relative flex h-screen w-full" style={{ background: CREME }}>
      <div className="relative h-full flex-1">
        <Canvas orthographic camera={{ position: [20.5, 14.9, 15], zoom: 18 }} dpr={[1, 1.5]}>
          <ambientLight intensity={0.6} />

          <EnvironnementNova />

          {/* sol extérieur */}
          <Boite pos={[5.5, -0.16, 0]} taille={[30, 0.1, 16]} couleur={SABLE} />

          {/* zones cliquables sur le grand tableau de la salle de cours */}
          {MATIERES.map((m, i) => (
            <mesh key={m} position={[13.0 + i * 0.8, 1.8, -3.8]} onClick={() => setMatiere(m)}>
              <boxGeometry args={[0.6, 0.4, 0.2]} />
              <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            </mesh>
          ))}

          {/* post-its : sous le tableau blanc. Le décalage interne est multiplié par l'échelle 0,5 ; centre visé en (15 ; 0,8 ; -3,7). */}
          <group position={[4.05, 0.0, -3.7]} rotation={[0, 0, 0]} scale={0.5}>
            <TableauMissions onChoisir={setMission} />
          </group>

          {AGENTS.map((a) => (
            <PNJ
              key={`pnj-${a.nom}`}
              agent={a}
              ouvert={ouvert === a.nom}
              onOuvrir={(nom) => {
                setOuvert(nom);
                setChoisi(nom);
              }}
              onFermer={() => setOuvert(null)}
            />
          ))}

          <OrbitControls target={[5.5, 0.5, 0]} enablePan={false} />
        </Canvas>
      </div>

      <OngletChat agents={AGENTS} choisi={choisi} onChoisir={setChoisi} />

      {matiere && <PanneauCours matiere={matiere} onFermer={() => setMatiere(null)} />}

      {mission && (
        // right-[25rem] : décalé pour ne pas passer sous l'onglet de chat (w-96 + marge)
        <div className="absolute right-[25rem] top-4 w-80 rounded-xl bg-white p-4 text-sm text-stone-800 shadow-lg">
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
        <p>Cliquez sur un personnage ou choisissez un agent à droite pour lui poser une question.</p>
        <p>Cliquez sur un post-it du mur de la salle de cours pour voir le résultat.</p>
        <p>Cliquez sur une matière du grand tableau de la salle de cours.</p>
        <Link href="/" className="mt-2 block underline">
          Version 2D
        </Link>
      </div>
    </main>
  );
}