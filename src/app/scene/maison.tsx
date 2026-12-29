import { Text } from "@react-three/drei";
import {
  Bibliotheque,
  Boite,
  BOIS,
  BRUN,
  Canape,
  ChaiseBureau,
  Cylindre,
  Fauteuil,
  Lampe,
  NOIR,
  PAROI,
  Plante,
  SAUGE,
  TableBasse,
  TAPIS,
} from "./mobilier";

const SOL = "#E8C49A";
const BLANC = "#FFFFFF";
const ECRAN = "#7dd3fc";

// Îlot de développement : bureau de 3,60 m, écrans sur le côté opposé aux chaises
function Ilot({ cx, cz, sieges }: { cx: number; cz: number; sieges: number[] }) {
  return (
    <group>
      <Boite pos={[cx, 0.75, cz]} taille={[3.6, 0.05, 0.8]} couleur={BLANC} />
      <Boite pos={[cx - 1.75, 0.37, cz]} taille={[0.05, 0.73, 0.7]} couleur={BRUN} />
      <Boite pos={[cx + 1.75, 0.37, cz]} taille={[0.05, 0.73, 0.7]} couleur={BRUN} />
      {[-1.0, 0, 1.0].map((dx) => (
        <group key={`ecran-${dx}`} position={[cx + dx, 0, cz]}>
          <Boite pos={[0, 0.9, -0.25]} taille={[0.05, 0.25, 0.05]} couleur={NOIR} />
          <Boite pos={[0, 1.15, -0.27]} taille={[0.74, 0.46, 0.03]} couleur={NOIR} />
          <mesh position={[0, 1.15, -0.25]}>
            <planeGeometry args={[0.68, 0.4]} />
            <meshStandardMaterial color={ECRAN} emissive={ECRAN} emissiveIntensity={0.6} />
          </mesh>
          <Boite pos={[0, 0.79, 0.2]} taille={[0.4, 0.02, 0.15]} couleur={NOIR} />
        </group>
      ))}
      {sieges.map((x) => (
        <ChaiseBureau key={`siege-${x}`} x={x} z={cz + 0.75} rotation={0} />
      ))}
    </group>
  );
}

export function Maison() {
  return (
    <group>
      {/* sol */}
      <Boite pos={[0, 0, 0]} taille={[12, 0.04, 8]} couleur={SOL} />

      {/* porte d'entrée */}
      <Boite pos={[-4.5, 1.05, 3.95]} taille={[1.0, 2.1, 0.05]} couleur="#9CA3AF" />

      {/* salon : panneau NOVA Studio sur le mur gauche */}
      <Boite pos={[-5.92, 1.9, 1.6]} taille={[0.08, 1.5, 3.2]} couleur={NOIR} />
      <Text position={[-5.87, 2.0, 1.6]} rotation={[0, Math.PI / 2, 0]} fontSize={0.2} color="#c7d2fe" anchorX="center" anchorY="middle">
        NOVA Studio
      </Text>
      <Canape x={-4.6} z={1.6} rotation={-Math.PI / 2} />
      <TableBasse x={-3.6} z={1.6} />
      <Bibliotheque x={-5.6} z={3.1} />
      <Lampe position={[-5.4, 0, -0.1]} />
      <Plante position={[-4.8, 0, 3.5]} />

      {/* salle de réunion vitrée */}
      <Boite pos={[-4.05, 0.75, -2.3]} taille={[2.4, 0.05, 1.2]} couleur={BOIS} />
      <Boite pos={[-4.05, 0.37, -2.3]} taille={[0.1, 0.7, 0.9]} couleur={BRUN} />
      {[-4.85, -4.05, -3.25].map((x) => (
        <group key={`reunion-${x}`}>
          <ChaiseBureau x={x} z={-3.2} rotation={Math.PI} />
          <ChaiseBureau x={x} z={-1.4} rotation={0} />
        </group>
      ))}
      <Plante position={[-2.7, 0, -3.4]} />

      {/* tableau « Dream. Code. Ship. » */}
      <Boite pos={[-1.25, 1.8, -3.93]} taille={[1.4, 1.1, 0.02]} couleur={NOIR} />
      <Boite pos={[-1.25, 1.8, -3.91]} taille={[1.3, 1.0, 0.02]} couleur="#1f2937" />
      <Text position={[-1.25, 1.8, -3.89]} fontSize={0.13} lineHeight={1.1} textAlign="center" color="#f8fafc" anchorX="center" anchorY="middle">
        {"Dream.\nCode.\nShip."}
      </Text>

      {/* serveur */}
      <Boite pos={[0.75, 1.0, -3.5]} taille={[0.7, 2.0, 0.6]} couleur={NOIR} />
      <Boite pos={[0.75, 1.5, -3.19]} taille={[0.5, 0.02, 0.02]} couleur="#22c55e" />

      {/* bureau de sécurité avec écran au mur */}
      <Boite pos={[2.25, 0.75, -3.3]} taille={[1.5, 0.05, 0.6]} couleur={BOIS} />
      <Boite pos={[2.25, 0.37, -3.3]} taille={[1.4, 0.7, 0.5]} couleur={BRUN} />
      <Boite pos={[2.25, 1.9, -3.91]} taille={[1.0, 0.7, 0.03]} couleur={NOIR} />
      <mesh position={[2.25, 1.9, -3.89]}>
        <planeGeometry args={[0.9, 0.6]} />
        <meshStandardMaterial color={SAUGE} emissive={SAUGE} emissiveIntensity={0.5} />
      </mesh>
      <ChaiseBureau x={2.25} z={-2.6} rotation={0} />

      {/* cuisine : plan de travail, évier, machine à café, frigo */}
      <Boite pos={[4.75, 0.45, -3.4]} taille={[2.5, 0.9, 0.8]} couleur={BLANC} />
      <Boite pos={[4.75, 0.93, -3.4]} taille={[2.5, 0.05, 0.85]} couleur={BRUN} />
      <Boite pos={[4.75, 2.0, -3.625]} taille={[2.5, 0.7, 0.35]} couleur={BLANC} />
      <Boite pos={[4.4, 0.96, -3.4]} taille={[0.5, 0.03, 0.4]} couleur={PAROI} />
      <Boite pos={[3.8, 1.1, -3.4]} taille={[0.3, 0.35, 0.25]} couleur={NOIR} />
      <Boite pos={[5.65, 1.0, -3.4]} taille={[0.7, 2.0, 0.75]} couleur="#D1D5DB" />

      {/* espace détente : coin fauteuils et pouf */}
      <Fauteuil x={1.8} z={-1.0} rotation={-Math.PI / 2} />
      <Fauteuil x={3.3} z={-1.0} rotation={Math.PI / 2} />
      <Cylindre pos={[2.55, 0.5, -1.0]} rayon={0.4} hauteur={0.05} couleur={BOIS} />
      <Cylindre pos={[2.55, 0.25, -1.0]} rayon={0.05} hauteur={0.5} couleur={BRUN} />
      <Cylindre pos={[3.6, 0.25, -2.0]} rayon={0.4} hauteur={0.5} couleur={TAPIS} />

      {/* îlots de développement, trois postes par îlot */}
      <Ilot cx={-0.7} cz={1.0} sieges={[-2.0, -1.0, 0.0]} />
      <Ilot cx={2.4} cz={2.8} sieges={[1.2, 2.4, 3.6]} />

      {/* salle à manger */}
      <Boite pos={[4.75, 0.75, 0.9]} taille={[2.5, 0.05, 1.8]} couleur={BOIS} />
      <Boite pos={[3.9, 0.37, 0.9]} taille={[0.08, 0.7, 0.08]} couleur={BRUN} />
      <Boite pos={[5.6, 0.37, 0.9]} taille={[0.08, 0.7, 0.08]} couleur={BRUN} />
      <ChaiseBureau x={4.0} z={2.0} rotation={0} />
      <ChaiseBureau x={5.5} z={2.0} rotation={0} />
      <ChaiseBureau x={4.0} z={-0.2} rotation={Math.PI} />
      <ChaiseBureau x={5.5} z={-0.2} rotation={Math.PI} />

      {/* fontaine à eau */}
      <Cylindre pos={[5.5, 0.5, -1.0]} rayon={0.2} hauteur={1.0} couleur="#dbeafe" />
      <Cylindre pos={[5.5, 1.2, -1.0]} rayon={0.15} hauteur={0.4} couleur="#60a5fa" />

      <Plante position={[5.4, 0, 3.4]} />
    </group>
  );
}