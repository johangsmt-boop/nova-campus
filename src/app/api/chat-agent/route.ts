// Copier dans src/app/api/chat-agent/route.ts (Ollama local, port 11434)
const OLLAMA = process.env.OLLAMA_URL ?? "http://localhost:11434";
const MODELE = process.env.OLLAMA_MODELE ?? "qwen2.5:3b";

export async function POST(req: Request) {
  const { agent, statut, messages } = await req.json();
  if (typeof agent !== "string" || !Array.isArray(messages)) {
    return Response.json({ erreur: "Requête invalide." }, { status: 400 });
  }

  const systeme = `Tu es ${agent}, un agent de NOVA Studio. Ton rôle actuel : ${statut}. Réponds en français, brièvement.`;

  try {
    const r = await fetch(`${OLLAMA}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODELE,
        stream: false,
        messages: [{ role: "system", content: systeme }, ...messages.slice(-10)],
      }),
    });
    if (!r.ok) return Response.json({ erreur: `Ollama a répondu ${r.status}.` }, { status: 502 });
    const data = await r.json();
    return Response.json({ reponse: data.message.content });
  } catch {
    return Response.json({ erreur: "Ollama est injoignable." }, { status: 502 });
  }
}