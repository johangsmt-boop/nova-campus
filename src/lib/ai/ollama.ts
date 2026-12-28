const OLLAMA_URL = "http://127.0.0.1:11434";

export async function askOllama(
  model: string,
  system: string,
  prompt: string,
): Promise<string> {
  const res = await fetch(`${OLLAMA_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      stream: true,
      think: false,
      messages: [
        { role: "system", content: system },
        { role: "user", content: prompt },
      ],
    }),
  });

  if (!res.ok || !res.body) throw new Error(`Ollama a répondu ${res.status}`);

  // En mode flux, la réponse commence tout de suite : pas de délai de cinq minutes
  const lecteur = res.body.getReader();
  const decodeur = new TextDecoder();
  let reste = "";
  let texte = "";

  const lireLigne = (ligne: string) => {
    if (!ligne.trim()) return;
    const data = JSON.parse(ligne) as { message?: { content?: string } };
    texte += data.message?.content ?? "";
  };

  while (true) {
    const { done, value } = await lecteur.read();
    if (done) break;
    reste += decodeur.decode(value, { stream: true });
    const lignes = reste.split("\n");
    reste = lignes.pop() ?? "";
    lignes.forEach(lireLigne);
  }
  lireLigne(reste);

  // Qwen3 écrit parfois son raisonnement avant la réponse, séparé par </think>
  const content = (texte.split("</think>").pop() ?? texte).trim();
  if (!content) throw new Error("Réponse vide d'Ollama");
  return content;
}