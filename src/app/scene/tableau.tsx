import { Text } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import type { Mesh } from "three";
import { Boite } from "./mobilier";

export type Mission = {
  id: number;
  titre: string;
  agent: string;
  consigne: string;
  statut: string;
  resultat: string | null;
  erreur: string | null;
};

const COULEURS: Record<string, string> = {
  "En attente": "#CFCBE0",
  "En cours": "#FFE4A8",
  "Terminé": "#B5EAD7",
  "Échec": "#FFB3BA",
};

const MAX = 8;

function PostIt({
  mission,
  x,
  y,
  onChoisir,
}: {
  mission: Mission;
  x: number;
  y: number;
  onChoisir: (m: Mission) => void;
}) {
  const ref = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    const g = ref.current;
    if (!g) return;
    const pulse = mission.statut === "En cours" ? 1 + 0.08 * Math.sin(clock.elapsedTime * 4) : 1;
    g.scale.setScalar(pulse);
  });

  return (
    <group position={[x, y, 0.05]}>
      <mesh
        ref={ref}
        onClick={(e) => {
          e.stopPropagation();
          onChoisir(mission);
        }}
      >
        <boxGeometry args={[0.6, 0.45, 0.03]} />
        <meshStandardMaterial color={COULEURS[mission.statut] ?? "#EEEEEE"} />
      </mesh>
      <Text
        position={[0, 0, 0.03]}
        fontSize={0.075}
        maxWidth={0.55}
        color="#3D3450"
        anchorX="center"
        anchorY="middle"
      >
        {mission.agent}
      </Text>
    </group>
  );
}

export function TableauMissions({ onChoisir }: { onChoisir: (m: Mission) => void }) {
  const [missions, setMissions] = useState<Mission[]>([]);

  useEffect(() => {
    let actif = true;

    async function charger() {
      try {
        const res = await fetch("/api/missions");
        const liste: Mission[] = await res.json();
        if (actif) setMissions([...liste].sort((a, b) => b.id - a.id).slice(0, MAX));
      } catch {
        // serveur indisponible : on garde la dernière liste affichée
      }
    }

    charger();
    const minuteur = setInterval(charger, 5000);
    return () => {
      actif = false;
      clearInterval(minuteur);
    };
  }, []);

  // Tableau sur le mur est de la salle de cours, face vers l'intérieur.
  return (
    <group position={[21.9, 1.6, 0]} rotation={[0, -Math.PI / 2, 0]}>
      <Boite pos={[0, 0, 0]} taille={[6, 1.6, 0.04]} couleur="#FFFFFF" />
      {missions.map((m, i) => (
        <PostIt
          key={m.id}
          mission={m}
          x={-1.2 + (i % 4) * 0.8}
          y={0.4 - Math.floor(i / 4) * 0.55}
          onChoisir={onChoisir}
        />
      ))}
    </group>
  );
}