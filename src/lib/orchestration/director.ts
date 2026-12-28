import { prisma } from "@/lib/database/db";
import { askOllama } from "@/lib/ai/ollama";
import { agents, type AgentNom } from "@/agents";
import { passagesPertinents, type Passage } from "@/lib/documents/recherche";

function construirePrompt(consigne: string, passages: Passage[]) {
  if (passages.length === 0) return consigne;
  const extraits = passages
    .map((p) => `Document : ${p.titre}\n${p.extrait}`)
    .join("\n\n---\n\n");
  return `Extraits du cours (utilise-les en priorité) :\n\n${extraits}\n\nCommence ta réponse par « Source du cours : ${passages[0].titre} ».\n\nConsigne : ${consigne}`;
}

export async function lancerMission(
  titre: string,
  consigne: string,
  agentNom: string,
) {
  if (!Object.hasOwn(agents, agentNom)) {
    throw new Error(`Agent inconnu : ${agentNom}`);
  }
  const agent = agents[agentNom as AgentNom];

  const mission = await prisma.mission.create({
    data: { titre, agent: agent.nom, consigne, statut: "En cours" },
  });

  try {
    const passages = await passagesPertinents(agentNom, consigne);
    const prompt = construirePrompt(consigne, passages);
    const resultat = await askOllama(agent.model, agent.systemPrompt, prompt);
    return prisma.mission.update({
      where: { id: mission.id },
      data: { statut: "Terminé", resultat },
    });
  } catch (e) {
    return prisma.mission.update({
      where: { id: mission.id },
      data: {
        statut: "Échec",
        erreur: e instanceof Error ? e.message : String(e),
      },
    });
  }
}