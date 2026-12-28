import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useState, type FormEvent } from "react";
import type { Group } from "three";
import { Boite, Cylindre, NOIR } from "./mobilier";
import { choisirLieu, dureeBureau, trouverChemin, type Lieu } from "./navigation";

export type Agent = {
  nom: string;
  statut: string;
  couleur: string;
  peau: string;
  cheveux: string;
  coiffure: "court" | "long" | "chignon";
  lunettes: boolean;
  pantalon: string;
  x: number;
  z: number;
};

type Anim = { assis: boolean; phase: number; vitesse: number };

type Etat = {
  x: number;
  z: number;
  theta: number;
  cibleTheta: number;
  phase: "marche" | "debout" | "assis";
  chemin: [number, number][];
  destination: Lieu | null;
  lieuActuel: string;
  fin: number;
};

const VITESSE = 0.8;

function lerpAngle(a: number, b: number, k: number): number {
  let d = b - a;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  return a + d * k;
}

function partir(e: Etat, t: number, agent: Agent) {
  const lieu: Lieu =
    e.lieuActuel !== "bureau" && Math.random() < 0.35
      ? {
          nom: "bureau",
          x: agent.x,
          z: agent.z + 0.75,
          dx: 0,
          dz: -1,
          assis: true,
          poids: 0,
          duree: [0, 0],
        }
      : choisirLieu(e.lieuActuel);
  const chemin = trouverChemin([e.x, e.z], [lieu.x, lieu.z]);
  if (chemin.length === 0) {
    e.fin = t + 3;
    return;
  }
  e.chemin = chemin;
  e.destination = lieu;
  e.phase = "marche";
}

function arriver(e: Etat, t: number) {
  const lieu = e.destination;
  e.destination = null;
  if (!lieu) {
    e.phase = "debout";
    e.fin = t + 3;
    return;
  }
  e.lieuActuel = lieu.nom;
  e.cibleTheta = Math.atan2(-lieu.dx, -lieu.dz);
  e.phase = lieu.assis ? "assis" : "debout";
  const duree =
    lieu.nom === "bureau"
      ? dureeBureau()
      : lieu.duree[0] + Math.random() * (lieu.duree[1] - lieu.duree[0]);
  e.fin = t + duree;
}

function Carte({ agent, onFermer }: { agent: Agent; onFermer: () => void }) {
  const [question, setQuestion] = useState("");
  const [reponse, setReponse] = useState<string | null>(null);
  const [chargement, setChargement] = useState(false);

  async function envoyer(e: FormEvent) {
    e.preventDefault();
    if (!question.trim()) return;
    setChargement(true);
    setReponse(null);
    try {
      const res = await fetch("/api/missions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          titre: question.slice(0, 60),
          consigne: question,
          agent: agent.nom,
        }),
      });
      const mission = await res.json();
      setReponse(mission.resultat ?? mission.erreur ?? "Pas de réponse.");
    } catch {
      setReponse("Erreur de connexion au serveur.");
    } finally {
      setChargement(false);
    }
  }

  return (
    <div className="w-72 rounded-xl bg-white p-3 text-sm text-stone-800 shadow-lg">
      <div className="mb-2 flex items-center justify-between">
        <b>{agent.nom}</b>
        <button type="button" onClick={onFermer} className="text-stone-500">
          ✕
        </button>
      </div>
      <form onSubmit={envoyer} className="flex gap-2">
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Pose ta question…"
          className="flex-1 rounded border px-2 py-1"
        />
        <button
          type="submit"
          disabled={chargement}
          className="rounded bg-stone-800 px-2 text-white disabled:opacity-50"
        >
          Envoyer
        </button>
      </form>
      {chargement && <p className="mt-2 text-stone-500">Réflexion en cours…</p>}
      {reponse && (
        <div className="mt-2 max-h-60 overflow-y-auto whitespace-pre-wrap">{reponse}</div>
      )}
    </div>
  );
}

function Jambe({
  cote,
  anim,
  pantalon,
}: {
  cote: number;
  anim: { current: Anim };
  pantalon: string;
}) {
  const hanche = useRef<Group>(null);
  const genou = useRef<Group>(null);

  useFrame(() => {
    const a = anim.current;
    const h = hanche.current;
    const k = genou.current;
    if (!h || !k) return;
    const balance = Math.sin(a.phase + (cote > 0 ? Math.PI : 0)) * 0.5 * a.vitesse;
    const cibleH = a.assis ? Math.PI / 2 : balance;
    const cibleK = a.assis ? -Math.PI / 2 : -0.05 - Math.max(0, balance) * 1.0;
    h.rotation.x += (cibleH - h.rotation.x) * 0.2;
    k.rotation.x += (cibleK - k.rotation.x) * 0.2;
  });

  return (
    <group position={[cote * 0.12, 0.95, 0]}>
      <group ref={hanche}>
        <Boite pos={[0, -0.22, 0]} taille={[0.16, 0.45, 0.16]} couleur={pantalon} />
        <group ref={genou} position={[0, -0.45, 0]}>
          <Boite pos={[0, -0.22, 0]} taille={[0.15, 0.45, 0.15]} couleur={pantalon} />
          <Boite pos={[0, -0.47, -0.05]} taille={[0.16, 0.07, 0.28]} couleur="#111827" />
        </group>
      </group>
    </group>
  );
}

function Bras({
  cote,
  anim,
  couleur,
  peau,
}: {
  cote: number;
  anim: { current: Anim };
  couleur: string;
  peau: string;
}) {
  const epaule = useRef<Group>(null);
  const coude = useRef<Group>(null);

  useFrame(() => {
    const a = anim.current;
    const e = epaule.current;
    const c = coude.current;
    if (!e || !c) return;
    const balance = Math.sin(a.phase + (cote > 0 ? 0 : Math.PI)) * 0.4 * a.vitesse;
    e.rotation.x += ((a.assis ? 1.2 : balance) - e.rotation.x) * 0.2;
    c.rotation.x += ((a.assis ? 0.5 : -0.1) - c.rotation.x) * 0.2;
  });

  return (
    <group position={[cote * 0.3, 1.5, 0]}>
      <group ref={epaule}>
        <Boite pos={[0, -0.22, 0]} taille={[0.12, 0.45, 0.12]} couleur={couleur} />
        <group ref={coude} position={[0, -0.45, 0]}>
          <Boite pos={[0, -0.2, 0]} taille={[0.11, 0.4, 0.11]} couleur={couleur} />
          <mesh position={[0, -0.44, 0]}>
            <sphereGeometry args={[0.06, 10, 10]} />
            <meshStandardMaterial color={peau} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function Corps({
  agent,
  anim,
  ouvert,
  onOuvrir,
  onFermer,
}: {
  agent: Agent;
  anim: { current: Anim };
  ouvert: boolean;
  onOuvrir: (nom: string) => void;
  onFermer: () => void;
}) {
  const haut = useRef<Group>(null);
  const [survol, setSurvol] = useState(false);

  useFrame(() => {
    const g = haut.current;
    if (!g) return;
    const cible = anim.current.assis ? -0.45 : 0;
    g.position.y += (cible - g.position.y) * 0.15;
  });

  const tissu = {
    color: agent.couleur,
    emissive: agent.couleur,
    emissiveIntensity: survol ? 0.4 : 0,
  };
  const peau = agent.peau;
  const cheveux = agent.cheveux;

  return (
    <group
      onClick={() => onOuvrir(agent.nom)}
      onPointerOver={() => setSurvol(true)}
      onPointerOut={() => setSurvol(false)}
    >
      <group ref={haut}>
        <Jambe cote={-1} anim={anim} pantalon={agent.pantalon} />
        <Jambe cote={1} anim={anim} pantalon={agent.pantalon} />
        <Boite pos={[0, 0.95, 0]} taille={[0.46, 0.2, 0.3]} couleur={agent.pantalon} />

        <mesh position={[0, 1.3, 0]}>
          <boxGeometry args={[0.5, 0.6, 0.3]} />
          <meshStandardMaterial {...tissu} />
        </mesh>

        <Bras cote={-1} anim={anim} couleur={agent.couleur} peau={peau} />
        <Bras cote={1} anim={anim} couleur={agent.couleur} peau={peau} />

        <Cylindre pos={[0, 1.66, 0]} rayon={0.07} hauteur={0.12} couleur={peau} />

        <group position={[0, 1.85, 0]}>
          <mesh scale={[0.95, 1.1, 0.95]}>
            <sphereGeometry args={[0.17, 20, 20]} />
            <meshStandardMaterial color={peau} />
          </mesh>
          {[-1, 1].map((s) => (
            <mesh key={`oreille-${s}`} position={[s * 0.16, 0, 0]}>
              <sphereGeometry args={[0.04, 10, 10]} />
              <meshStandardMaterial color={peau} />
            </mesh>
          ))}
          <mesh position={[0, -0.03, -0.165]} scale={[1, 1, 1.4]}>
            <sphereGeometry args={[0.03, 10, 10]} />
            <meshStandardMaterial color={peau} />
          </mesh>
          <Boite pos={[0, -0.08, -0.16]} taille={[0.07, 0.015, 0.02]} couleur="#9a3412" />
          {[-1, 1].map((s) => (
            <group key={`oeil-${s}`}>
              <mesh position={[s * 0.06, 0.02, -0.15]}>
                <sphereGeometry args={[0.028, 10, 10]} />
                <meshStandardMaterial color="#ffffff" />
              </mesh>
              <mesh position={[s * 0.06, 0.02, -0.175]}>
                <sphereGeometry args={[0.014, 8, 8]} />
                <meshStandardMaterial color={NOIR} />
              </mesh>
              <Boite pos={[s * 0.06, 0.07, -0.155]} taille={[0.07, 0.016, 0.02]} couleur={cheveux} />
            </group>
          ))}
          {agent.lunettes &&
            [-1, 1].map((s) => (
              <mesh key={`lunette-${s}`} position={[s * 0.06, 0.02, -0.165]}>
                <torusGeometry args={[0.04, 0.008, 6, 12]} />
                <meshStandardMaterial color={NOIR} />
              </mesh>
            ))}
          <mesh position={[0, 0.12, 0.02]} scale={[1, 0.6, 1.03]}>
            <sphereGeometry args={[0.18, 20, 20]} />
            <meshStandardMaterial color={cheveux} />
          </mesh>
          {agent.coiffure === "long" && (
            <Boite pos={[0, -0.15, 0.1]} taille={[0.32, 0.5, 0.1]} couleur={cheveux} />
          )}
          {agent.coiffure === "chignon" && (
            <mesh position={[0, 0.3, -0.02]}>
              <sphereGeometry args={[0.09, 12, 12]} />
              <meshStandardMaterial color={cheveux} />
            </mesh>
          )}
        </group>

        <Html center position={[0, ouvert ? 2.75 : 2.3, 0]}>
          {ouvert ? (
            <Carte agent={agent} onFermer={onFermer} />
          ) : (
            <div
              onClick={() => onOuvrir(agent.nom)}
              className="cursor-pointer whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs text-stone-800 shadow"
            >
              <b>{agent.nom}</b> · {agent.statut}
            </div>
          )}
        </Html>
      </group>
    </group>
  );
}
export function PNJ({
  agent,
  ouvert,
  onOuvrir,
  onFermer,
}: {
  agent: Agent;
  ouvert: boolean;
  onOuvrir: (nom: string) => void;
  onFermer: () => void;
}) {
  const racine = useRef<Group>(null);
  const ouvertRef = useRef(ouvert);
  ouvertRef.current = ouvert;
  const anim = useRef<Anim>({ assis: true, phase: 0, vitesse: 0 });
  const etat = useRef<Etat>({
    x: agent.x,
    z: agent.z + 0.75,
    theta: 0,
    cibleTheta: 0,
    phase: "assis",
    chemin: [],
    destination: null,
    lieuActuel: "bureau",
    fin: -1,
  });

  useFrame((horloge, delta) => {
    const groupe = racine.current;
    if (!groupe || ouvertRef.current) return;
    const e = etat.current;
    const a = anim.current;
    const t = horloge.clock.elapsedTime;
    if (e.fin < 0) e.fin = t + 5 + Math.random() * 235;

    if (e.phase === "marche") {
      const prochain = e.chemin[0];
      if (prochain) {
        const dx = prochain[0] - e.x;
        const dz = prochain[1] - e.z;
        const d = Math.hypot(dx, dz);
        const pas = VITESSE * delta;
        if (d <= pas) {
          e.x = prochain[0];
          e.z = prochain[1];
          e.chemin.shift();
        } else {
          e.x += (dx / d) * pas;
          e.z += (dz / d) * pas;
          e.cibleTheta = Math.atan2(-dx, -dz);
        }
      } else {
        arriver(e, t);
      }
    } else if (t >= e.fin) {
      partir(e, t, agent);
    }

    e.theta = lerpAngle(e.theta, e.cibleTheta, 0.15);
    a.assis = e.phase === "assis";
    a.vitesse += ((e.phase === "marche" ? 1 : 0) - a.vitesse) * 0.1;
    a.phase += delta * a.vitesse * 7;
    groupe.position.set(e.x, 0, e.z);
    groupe.rotation.y = e.theta;
  });

  return (
    <group ref={racine}>
      <Corps
        agent={agent}
        anim={anim}
        ouvert={ouvert}
        onOuvrir={onOuvrir}
        onFermer={onFermer}
      />
    </group>
  );
}