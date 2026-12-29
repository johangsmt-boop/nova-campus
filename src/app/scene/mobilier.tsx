import { DoubleSide } from "three";
import { RoundedBox } from "@react-three/drei";
import { MURS } from "./navigation";

export type Vec = [number, number, number];

export const CREME = "#FFF4E8";
export const SABLE = "#F8D7C4";
export const TERRACOTTA = "#FF9AA2";
export const SAUGE = "#B5EAD7";
export const BOIS = "#F6C9A0";
export const BRUN = "#8C6A5D";
export const NOIR = "#3D3450";
export const VERRE = "#DDF4FF";
export const TAPIS = "#FFD6E0";
export const FRIGO = "#EAF6FF";
export const PAROI = "#FFFFFF";
const METAL = "#C9C4DA";

export function Boite({
  pos,
  taille,
  couleur,
  verre = false,
}: {
  pos: Vec;
  taille: Vec;
  couleur: string;
  verre?: boolean;
}) {
  const rayon = Math.min(0.06, Math.min(...taille) * 0.45);
  return (
    <RoundedBox args={taille} radius={rayon} smoothness={3} position={pos}>
      <meshStandardMaterial color={couleur} transparent={verre} opacity={verre ? 0.3 : 1} />
    </RoundedBox>
  );
}

export function Cylindre({
  pos,
  rayon,
  hauteur,
  couleur,
}: {
  pos: Vec;
  rayon: number;
  hauteur: number;
  couleur: string;
}) {
  return (
    <mesh position={pos}>
      <cylinderGeometry args={[rayon, rayon, hauteur, 16]} />
      <meshStandardMaterial color={couleur} />
    </mesh>
  );
}

export function Murs() {
  return (
    <>
      {MURS.map((m, i) => {
        const h = m.h ?? 2.4;
        return (
          <Boite
            key={`mur-${i}`}
            pos={[(m.x0 + m.x1) / 2, h / 2, (m.z0 + m.z1) / 2]}
            taille={[m.x1 - m.x0, h, m.z1 - m.z0]}
            couleur={m.verre ? VERRE : CREME}
            verre={!!m.verre}
          />
        );
      })}
    </>
  );
}

export function Plante({ position }: { position: Vec }) {
  const [x, , z] = position;
  return (
    <group position={[x, 0, z]}>
      <Cylindre pos={[0, 0.2, 0]} rayon={0.22} hauteur={0.4} couleur={TERRACOTTA} />
      <Cylindre pos={[0, 0.42, 0]} rayon={0.24} hauteur={0.04} couleur="#7c4a2a" />
      {[
        [0, 0.75, 0],
        [0.2, 0.6, 0.1],
        [-0.18, 0.62, -0.1],
      ].map(([px, py, pz], i) => (
        <mesh key={`feuille-${i}`} position={[px, py, pz]}>
          <sphereGeometry args={[0.25, 10, 10]} />
          <meshStandardMaterial color="#5f8f4e" />
        </mesh>
      ))}
    </group>
  );
}

export function Lampe({ position }: { position: Vec }) {
  const [x, , z] = position;
  return (
    <group position={[x, 0, z]}>
      <Boite pos={[0, 0.8, 0]} taille={[0.06, 1.6, 0.06]} couleur={NOIR} />
      <Boite pos={[0, 0.02, 0]} taille={[0.4, 0.04, 0.4]} couleur={NOIR} />
      <mesh position={[0, 1.7, 0]}>
        <cylinderGeometry args={[0.2, 0.25, 0.3, 16]} />
        <meshStandardMaterial color="#fde68a" emissive="#fde68a" emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

export function ChaiseBureau({
  x = 0,
  z = 0,
  rotation = 0,
}: {
  x?: number;
  z?: number;
  rotation?: number;
}) {
  return (
    <group position={[x, 0, z]} rotation={[0, rotation, 0]}>
      <Boite pos={[0, 0.46, 0]} taille={[0.5, 0.08, 0.5]} couleur={NOIR} />
      <Boite pos={[0, 0.88, 0.24]} taille={[0.46, 0.64, 0.05]} couleur={NOIR} />
      <Boite pos={[-0.3, 0.66, 0]} taille={[0.04, 0.18, 0.3]} couleur="#1f2937" />
      <Boite pos={[0.3, 0.66, 0]} taille={[0.04, 0.18, 0.3]} couleur="#1f2937" />
      <Cylindre pos={[0, 0.22, 0]} rayon={0.03} hauteur={0.4} couleur="#1f2937" />
      <Cylindre pos={[0, 0.03, 0]} rayon={0.27} hauteur={0.04} couleur="#1f2937" />
    </group>
  );
}

export function PosteTravail({ x, z, couleur }: { x: number; z: number; couleur: string }) {
  return (
    <group position={[x, 0, z]}>
      <Boite pos={[0, 0.75, 0]} taille={[1.7, 0.05, 0.8]} couleur={BOIS} />
      <Boite pos={[-0.78, 0.37, 0]} taille={[0.05, 0.74, 0.75]} couleur={BRUN} />
      <Boite pos={[0.6, 0.37, 0]} taille={[0.38, 0.74, 0.75]} couleur={BRUN} />
      {[0.6, 0.36, 0.12].map((y) => (
        <Boite key={`tiroir-${y}`} pos={[0.8, y, 0]} taille={[0.02, 0.18, 0.68]} couleur="#2a1f17" />
      ))}
      <Boite pos={[0, 0.79, -0.25]} taille={[0.3, 0.02, 0.2]} couleur={NOIR} />
      <Boite pos={[0, 0.95, -0.25]} taille={[0.05, 0.28, 0.05]} couleur={NOIR} />
      <Boite pos={[0, 1.2, -0.27]} taille={[0.72, 0.42, 0.03]} couleur={NOIR} />
      <mesh position={[0, 1.2, -0.25]}>
        <planeGeometry args={[0.66, 0.36]} />
        <meshStandardMaterial
          color={couleur}
          emissive={couleur}
          emissiveIntensity={0.45}
          side={DoubleSide}
        />
      </mesh>
      <Boite pos={[0, 0.8, 0.12]} taille={[0.42, 0.02, 0.14]} couleur="#334155" />
      <Boite pos={[0.33, 0.8, 0.12]} taille={[0.06, 0.02, 0.1]} couleur="#334155" />
      <Cylindre pos={[-0.6, 0.85, 0.2]} rayon={0.04} hauteur={0.1} couleur={PAROI} />
      <Cylindre pos={[-0.6, 0.84, -0.2]} rayon={0.07} hauteur={0.1} couleur={TERRACOTTA} />
      <mesh position={[-0.6, 0.98, -0.2]}>
        <sphereGeometry args={[0.08, 10, 10]} />
        <meshStandardMaterial color="#6b8f5e" />
      </mesh>
      <ChaiseBureau z={0.75} />
    </group>
  );
}

export function Canape({ x, z, rotation }: { x: number; z: number; rotation: number }) {
  return (
    <group position={[x, 0, z]} rotation={[0, rotation, 0]}>
      <Boite pos={[0, 0.2, 0]} taille={[3, 0.25, 0.9]} couleur="#b65f40" />
      {[-1, 0, 1].map((k) => (
        <group key={`coussin-${k}`}>
          <Boite pos={[k, 0.44, 0.05]} taille={[0.98, 0.14, 0.8]} couleur={TERRACOTTA} />
          <Boite pos={[k, 0.75, 0.35]} taille={[0.98, 0.6, 0.2]} couleur={TERRACOTTA} />
        </group>
      ))}
      <Boite pos={[-1.4, 0.5, 0]} taille={[0.2, 0.55, 0.9]} couleur="#b65f40" />
      <Boite pos={[1.4, 0.5, 0]} taille={[0.2, 0.55, 0.9]} couleur="#b65f40" />
    </group>
  );
}

export function Fauteuil({ x, z, rotation }: { x: number; z: number; rotation: number }) {
  return (
    <group position={[x, 0, z]} rotation={[0, rotation, 0]}>
      <Boite pos={[0, 0.2, 0]} taille={[0.9, 0.25, 0.9]} couleur={SAUGE} />
      <Boite pos={[0, 0.44, 0.02]} taille={[0.8, 0.14, 0.8]} couleur={SAUGE} />
      <Boite pos={[0, 0.78, 0.36]} taille={[0.8, 0.6, 0.18]} couleur={SAUGE} />
      <Boite pos={[-0.42, 0.5, 0]} taille={[0.12, 0.5, 0.9]} couleur={SAUGE} />
      <Boite pos={[0.42, 0.5, 0]} taille={[0.12, 0.5, 0.9]} couleur={SAUGE} />
    </group>
  );
}

export function TableBasse({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      <Boite pos={[0, 0.42, 0]} taille={[1.2, 0.05, 0.7]} couleur={BOIS} />
      <Boite pos={[0, 0.12, 0]} taille={[1.0, 0.03, 0.6]} couleur={BRUN} />
      {[
        [-0.55, -0.3],
        [0.55, -0.3],
        [-0.55, 0.3],
        [0.55, 0.3],
      ].map(([px, pz], i) => (
        <Boite key={`pied-tb-${i}`} pos={[px, 0.2, pz]} taille={[0.05, 0.4, 0.05]} couleur={BRUN} />
      ))}
      <Boite pos={[0.25, 0.47, 0.05]} taille={[0.3, 0.03, 0.22]} couleur="#334155" />
      <Cylindre pos={[-0.3, 0.5, 0.1]} rayon={0.05} hauteur={0.1} couleur={PAROI} />
    </group>
  );
}

export function Television({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      <Boite pos={[0, 0.25, 0]} taille={[0.5, 0.5, 1.8]} couleur={BRUN} />
      <Boite pos={[0.15, 1.0, 0]} taille={[0.06, 0.9, 1.6]} couleur={NOIR} />
      <mesh position={[0.11, 1.0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[1.5, 0.8]} />
        <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.5} side={DoubleSide} />
      </mesh>
    </group>
  );
}

export function Bibliotheque({ x, z }: { x: number; z: number }) {
  const couleurs = ["#9a3412", "#1e3a5f", "#4d7c0f", "#78350f", "#581c87", "#334155"];
  return (
    <group position={[x, 0, z]}>
      <Boite pos={[-0.18, 1, 0]} taille={[0.04, 2, 1.6]} couleur={BRUN} />
      <Boite pos={[0, 1, -0.8]} taille={[0.4, 2, 0.04]} couleur={BRUN} />
      <Boite pos={[0, 1, 0.8]} taille={[0.4, 2, 0.04]} couleur={BRUN} />
      {[0.25, 0.75, 1.25, 1.75].map((y, s) => (
        <Boite key={`etagere-${s}`} pos={[0, y, 0]} taille={[0.36, 0.03, 1.56]} couleur={BOIS} />
      ))}
      {[0.25, 0.75, 1.25].map((y, s) =>
        [-0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6].map((dz, k) => (
          <Boite
            key={`livre-${s}-${k}`}
            pos={[0, y + 0.15, dz]}
            taille={[0.2, 0.3, 0.1]}
            couleur={couleurs[(s + k) % couleurs.length]}
          />
        ))
      )}
    </group>
  );
}

export function Cuisine() {
  const portes = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.2];
  const feux: [number, number][] = [
    [-9.3, -1.2],
    [-8.9, -1.2],
    [-9.3, -0.8],
    [-8.9, -0.8],
  ];
  return (
    <group>
      {/* plan de travail et placards bas */}
      <Boite pos={[-9.1, 0.45, 0]} taille={[0.8, 0.9, 8]} couleur={CREME} />
      <Boite pos={[-9.1, 0.93, 0]} taille={[0.85, 0.05, 8]} couleur={BRUN} />
      {portes.map((z) => (
        <group key={`bas-${z}`}>
          <Boite pos={[-8.68, 0.45, z]} taille={[0.02, 0.8, 0.9]} couleur={BOIS} />
          <Boite pos={[-8.64, 0.8, z + 0.35]} taille={[0.03, 0.08, 0.02]} couleur={METAL} />
        </group>
      ))}

      {/* placards hauts */}
      <Boite pos={[-9.5, 2.0, 0.5]} taille={[0.4, 0.7, 7]} couleur={BOIS} />
      {portes.map((z) => (
        <Boite key={`haut-${z}`} pos={[-9.28, 2.0, z]} taille={[0.02, 0.6, 0.9]} couleur="#9a6b44" />
      ))}

      {/* frigo */}
      <Boite pos={[-9.1, 1, -3.6]} taille={[0.9, 2, 0.8]} couleur={FRIGO} />
      <Boite pos={[-8.63, 1.35, -3.6]} taille={[0.02, 0.02, 0.8]} couleur={METAL} />
      <Boite pos={[-8.57, 1.65, -3.9]} taille={[0.03, 0.5, 0.04]} couleur={METAL} />

      {/* plaque de cuisson */}
      <Boite pos={[-9.1, 0.955, -1]} taille={[0.7, 0.02, 0.7]} couleur={NOIR} />
      {feux.map(([x, z], i) => (
        <Cylindre key={`feu-${i}`} pos={[x, 0.97, z]} rayon={0.07} hauteur={0.01} couleur="#374151" />
      ))}

      {/* évier et machine à café */}
      <Boite pos={[-9.1, 0.955, 1.2]} taille={[0.55, 0.03, 0.45]} couleur={PAROI} />
      <Cylindre pos={[-9.42, 1.12, 1.2]} rayon={0.02} hauteur={0.3} couleur={METAL} />
      <Boite pos={[-9.1, 1.13, 2.2]} taille={[0.3, 0.35, 0.25]} couleur={NOIR} />
      <Cylindre pos={[-9.0, 1.0, 2.6]} rayon={0.04} hauteur={0.08} couleur={PAROI} />

      {/* îlot et tabourets */}
      <Boite pos={[-6.5, 0.45, 0]} taille={[1.5, 0.9, 3]} couleur={CREME} />
      <Boite pos={[-6.5, 0.93, 0]} taille={[1.6, 0.05, 3.1]} couleur={BRUN} />
      {[-0.9, 0, 0.9].map((z) => (
        <Boite key={`ilot-${z}`} pos={[-5.74, 0.45, z]} taille={[0.02, 0.7, 0.7]} couleur={BOIS} />
      ))}
      {[-1, 0, 1].map((z) => (
        <Cylindre key={`tabouret-${z}`} pos={[-5.2, 0.25, z]} rayon={0.2} hauteur={0.5} couleur={NOIR} />
      ))}

      {/* table à manger */}
      <Cylindre pos={[-6.5, 0.75, 3.3]} rayon={0.7} hauteur={0.06} couleur={BOIS} />
      <Cylindre pos={[-6.5, 0.37, 3.3]} rayon={0.07} hauteur={0.7} couleur={BRUN} />
      <ChaiseBureau x={-7.6} z={3.3} rotation={-Math.PI / 2} />
      <ChaiseBureau x={-5.4} z={3.3} rotation={Math.PI / 2} />
      <ChaiseBureau x={-6.5} z={2.2} rotation={Math.PI} />
      <ChaiseBureau x={-6.5} z={4.4} rotation={0} />

      {/* suspensions au-dessus de l'îlot */}
      {[-0.6, 0.6].map((z) => (
        <group key={`suspension-${z}`}>
          <Cylindre pos={[-6.5, 2.3, z]} rayon={0.01} hauteur={0.6} couleur={NOIR} />
          <Cylindre pos={[-6.5, 1.95, z]} rayon={0.18} hauteur={0.15} couleur={TERRACOTTA} />
        </group>
      ))}

      <Plante position={[-9.2, 0, 4.2]} />
    </group>
  );
}

export function Salon() {
  return (
    <group>
      <Cylindre pos={[7.2, 0.01, 0]} rayon={2.8} hauteur={0.02} couleur={TAPIS} />
      <Canape x={7.2} z={3.2} rotation={0} />
      <Canape x={7.2} z={-3.2} rotation={Math.PI} />
      <Fauteuil x={5.9} z={-1.2} rotation={-Math.PI / 2} />
      <Fauteuil x={5.9} z={1.2} rotation={-Math.PI / 2} />
      <TableBasse x={7.2} z={0} />
      <Television x={9.7} z={0} />
      <Bibliotheque x={9.6} z={-3.2} />
      <Lampe position={[9.2, 0, -1.8]} />
      <Plante position={[9.2, 0, 3]} />
      <Plante position={[5.3, 0, 4.2]} />
    </group>
  );
}

export function Reunion() {
  return (
    <group>
      <Cylindre pos={[0, 0.75, 0]} rayon={1.5} hauteur={0.06} couleur={BOIS} />
      <Cylindre pos={[0, 0.37, 0]} rayon={0.12} hauteur={0.7} couleur={BRUN} />
      {Array.from({ length: 8 }, (_, k) => {
        const a = (k * Math.PI) / 4;
        return (
          <ChaiseBureau
            key={`chaise-r-${k}`}
            x={Math.cos(a) * 2.6}
            z={Math.sin(a) * 2.6}
            rotation={Math.atan2(Math.cos(a), Math.sin(a))}
          />
        );
      })}
      <Boite pos={[3.4, 1.5, 0]} taille={[0.04, 1.2, 2.4]} couleur={NOIR} />
      <mesh position={[3.36, 1.5, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[2.3, 1.0]} />
        <meshStandardMaterial color={SAUGE} emissive={SAUGE} emissiveIntensity={0.5} side={DoubleSide} />
      </mesh>
      <Plante position={[2.8, 0, -2.8]} />
      <Plante position={[-2.8, 0, 2.8]} />
    </group>
  );
}

export function Couloir() {
  return (
    <group>
      <Boite pos={[-3.8, 0.9, -7.6]} taille={[0.8, 1.8, 0.6]} couleur="#020617" />
      {[0.4, 0.8, 1.2, 1.5].map((y) => (
        <mesh key={`led-${y}`} position={[-3.55, y, -7.28]}>
          <boxGeometry args={[0.06, 0.06, 0.02]} />
          <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={1} />
        </mesh>
      ))}
      <Boite pos={[3.8, 0.45, -7.6]} taille={[0.9, 0.9, 0.6]} couleur={PAROI} />
      <Boite pos={[3.8, 0.93, -7.6]} taille={[0.7, 0.05, 0.5]} couleur="#cbd5e1" />
      <Boite pos={[-3.8, 0.45, 7.6]} taille={[0.5, 0.9, 0.5]} couleur={PAROI} />
      <Cylindre pos={[-3.8, 1.3, 7.6]} rayon={0.2} hauteur={0.6} couleur="#7dd3fc" />
      <Plante position={[3.8, 0, 7.6]} />
    </group>
  );
}