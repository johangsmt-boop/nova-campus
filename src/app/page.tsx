"use client";

import { useEffect, useState } from "react";

type Mission = {
  id: number;
  titre: string;
  agent: string;
  consigne: string;
  statut: string;
  resultat: string | null;
  erreur: string | null;
};

const matieres = ["DEV", "CYBER", "CEJM", "MATHS", "ENGLISH", "CULTURE"];

const couleurs: Record<string, string> = {
  "En cours": "text-amber-400",
  "Terminé": "text-emerald-400",
  "Échec": "text-red-400",
};

export default function MissionsPage() {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [titre, setTitre] = useState("");
  const [consigne, setConsigne] = useState("");
  const [agent, setAgent] = useState("DEV");
  const [envoi, setEnvoi] = useState(false);
  const [erreurForm, setErreurForm] = useState<string | null>(null);

  async function charger() {
    const res = await fetch("/api/missions");
    setMissions(await res.json());
  }

  useEffect(() => {
    charger();
  }, []);

  async function envoyer(e: React.FormEvent) {
    e.preventDefault();
    setEnvoi(true);
    setErreurForm(null);

    const res = await fetch("/api/missions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titre, consigne, agent }),
    });
    const data = await res.json();

    if (res.ok) {
      setTitre("");
      setConsigne("");
    } else {
      setErreurForm(data.erreur ?? "Erreur inconnue");
    }
    setEnvoi(false);
    charger();
  }

  return (
    <main className="min-h-screen bg-slate-950 p-8 text-slate-100">
      <h1 className="text-2xl font-semibold">Missions</h1>

      <form onSubmit={envoyer} className="mt-6 grid max-w-2xl gap-3">
        <label className="grid gap-1 text-sm">
          Matière
          <select
            value={agent}
            onChange={(e) => setAgent(e.target.value)}
            className="rounded border border-slate-700 bg-slate-900 p-2"
          >
            {matieres.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-sm">
          Titre
          <input
            required
            value={titre}
            onChange={(e) => setTitre(e.target.value)}
            className="rounded border border-slate-700 bg-slate-900 p-2"
          />
        </label>
        <label className="grid gap-1 text-sm">
          Consigne
          <textarea
            required
            rows={4}
            value={consigne}
            onChange={(e) => setConsigne(e.target.value)}
            className="rounded border border-slate-700 bg-slate-900 p-2"
          />
        </label>
        <button
          disabled={envoi}
          className="w-fit rounded bg-slate-200 px-4 py-2 text-slate-900 disabled:opacity-50"
        >
          {envoi ? `${agent} travaille (plusieurs minutes)...` : `Lancer la mission avec ${agent}`}
        </button>
        {erreurForm && <p className="text-red-400">{erreurForm}</p>}
      </form>

      <ul className="mt-10 grid max-w-3xl gap-4">
        {missions.map((m) => (
          <li key={m.id} className="rounded-lg border border-slate-800 bg-slate-900 p-4">
            <div className="flex justify-between gap-4">
              <p className="font-medium">
                {m.titre} <span className="text-sm text-slate-400">({m.agent})</span>
              </p>
              <span className={couleurs[m.statut] ?? "text-slate-400"}>{m.statut}</span>
            </div>
            <p className="mt-1 text-sm text-slate-400">{m.consigne}</p>
            {m.resultat && <p className="mt-3 whitespace-pre-wrap">{m.resultat}</p>}
            {m.erreur && <p className="mt-3 text-red-400">{m.erreur}</p>}
          </li>
        ))}
      </ul>
    </main>
  );
}