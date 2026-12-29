"use client";

import { useState, type FormEvent } from "react";
import type { Agent } from "./personnages";

type Message = { role: "user" | "assistant"; content: string; heure: string };

const maintenant = () => new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

// Tête de l'agent, dessinée avec ses couleurs et sa coiffure (même données que le personnage 3D)
function Avatar({ a, taille = 40 }: { a: Agent; taille?: number }) {
  return (
    <svg width={taille} height={taille} viewBox="0 0 40 40" className="shrink-0 rounded-full" style={{ background: a.couleur }}>
      {a.coiffure === "long" && <path d="M9 20 Q8 6 20 6 Q32 6 31 20 L31 33 Q20 36 9 33 Z" fill={a.cheveux} />}
      <circle cx="20" cy="21" r="10" fill={a.peau} />
      {a.lunettes && (
        <g fill="none" stroke="#111827" strokeWidth="1.2">
          <circle cx="16" cy="21" r="2.6" />
          <circle cx="24" cy="21" r="2.6" />
        </g>
      )}
      {a.coiffure === "chignon" && <circle cx="20" cy="7" r="4" fill={a.cheveux} />}
      {a.coiffure !== "long" && <path d="M10 19 Q10 9 20 9 Q30 9 30 19 Q25 14 20 14 Q15 14 10 19 Z" fill={a.cheveux} />}
    </svg>
  );
}

export default function OngletChat({
  agents,
  choisi,
  onChoisir,
}: {
  agents: Agent[];
  choisi: string | null;
  onChoisir: (nom: string | null) => void;
}) {
  const [fils, setFils] = useState<Record<string, Message[]>>({});
  const [texte, setTexte] = useState("");
  const [envoi, setEnvoi] = useState(false);

  const agent = agents.find((a) => a.nom === choisi);

  async function envoyer(e: FormEvent) {
    e.preventDefault();
    const question = texte.trim();
    if (!agent || !question || envoi) return;

    const nouveau: Message[] = [...(fils[agent.nom] ?? []), { role: "user", content: question, heure: maintenant() }];
    setFils((f) => ({ ...f, [agent.nom]: nouveau }));
    setTexte("");
    setEnvoi(true);

    let reponse: string;
    try {
      const r = await fetch("/api/chat-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agent: agent.nom, statut: agent.statut, messages: nouveau }),
      });
      const data = await r.json();
      reponse = data.reponse ?? data.erreur ?? "Réponse vide.";
    } catch {
      reponse = "Impossible de joindre le serveur. Vérifiez qu'Ollama tourne.";
    }
    setFils((f) => ({ ...f, [agent.nom]: [...nouveau, { role: "assistant", content: reponse, heure: maintenant() }] }));
    setEnvoi(false);
  }

  // Liste des conversations, façon Messages
  if (!agent) {
    return (
      <aside className="flex h-full w-96 shrink-0 flex-col border-l border-stone-300 bg-white font-sans text-black">
        <h2 className="px-4 pb-2 pt-4 text-2xl font-bold">Messages</h2>
        <ul className="flex-1 overflow-y-auto">
          {agents.map((a) => {
            const dernier = fils[a.nom]?.at(-1);
            return (
              <li key={a.nom}>
                <button type="button" onClick={() => onChoisir(a.nom)} className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-stone-100">
                  <Avatar a={a} taille={48} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between">
                      <b className="text-[15px]">{a.nom}</b>
                      {dernier && <span className="text-xs text-stone-400">{dernier.heure}</span>}
                    </span>
                    <span className="block truncate text-[13px] text-stone-500">{dernier?.content ?? a.statut}</span>
                  </span>
                </button>
                <div className="ml-[76px] border-b border-stone-200" />
              </li>
            );
          })}
        </ul>
      </aside>
    );
  }

  // Fil de conversation : bulles bleues pour vous, grises pour l'agent
  const fil = fils[agent.nom] ?? [];
  return (
    <aside className="flex h-full w-96 shrink-0 flex-col border-l border-stone-300 bg-white font-sans text-black">
      <header className="relative flex flex-col items-center border-b border-stone-200 py-2">
        <button type="button" onClick={() => onChoisir(null)} aria-label="Retour à la liste" className="absolute left-3 top-1/2 -translate-y-1/2 text-[17px] text-[#0A84FF]">
          ‹ Retour
        </button>
        <Avatar a={agent} taille={36} />
        <span className="mt-1 text-xs font-semibold">{agent.nom}</span>
        <span className="text-[11px] text-stone-500">{agent.statut}</span>
      </header>

      <div className="flex-1 space-y-1 overflow-y-auto px-3 py-3">
        {fil.length === 0 && <p className="pt-10 text-center text-sm text-stone-400">Envoyez un message à {agent.nom}</p>}
        {fil.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[75%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-[15px] leading-snug ${m.role === "user" ? "bg-[#0A84FF] text-white" : "bg-[#E9E9EB] text-black"}`}>
              {m.content}
            </div>
          </div>
        ))}
        {envoi && <p className="pl-2 text-xs text-stone-400">{agent.nom} écrit…</p>}
      </div>

      <form onSubmit={envoyer} className="flex items-center gap-2 border-t border-stone-200 px-3 py-2">
        <input
          value={texte}
          onChange={(e) => setTexte(e.target.value)}
          placeholder="Message"
          className="flex-1 rounded-full border border-stone-300 px-4 py-1.5 text-[15px] outline-none focus:border-[#0A84FF]"
        />
        <button
          type="submit"
          disabled={envoi || !texte.trim()}
          aria-label="Envoyer"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A84FF] text-white disabled:opacity-40"
        >
          ↑
        </button>
      </form>
    </aside>
  );
}