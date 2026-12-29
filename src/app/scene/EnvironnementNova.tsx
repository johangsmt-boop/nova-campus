"use client";

import { useGLTF } from "@react-three/drei";

// Le fichier doit être exactement public/nova_studio16.glb (underscore, comme généré par Blender)
const CHEMIN = "/nova_studio16.glb";

export default function EnvironnementNova() {
  const { scene } = useGLTF(CHEMIN);
  // Les lumières du GLB (puissances Blender) surexposent la scène : on garde l'éclairage de la page
  scene.traverse((o) => {
    if (o.type.endsWith("Light")) o.visible = false;
  });
  return <primitive object={scene} />;
}

useGLTF.preload(CHEMIN);