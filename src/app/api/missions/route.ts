import { prisma } from "@/lib/database/db";
import { lancerMission } from "@/lib/orchestration/director";

const MAX_CONSIGNE = 20000;

export async function GET() {
  const missions = await prisma.mission.findMany({
    orderBy: { createdAt: "desc" },
  });
  return Response.json(missions);
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const titre = typeof body.titre === "string" ? body.titre.trim() : "";
  const consigne = typeof body.consigne === "string" ? body.consigne.trim() : "";
  const agent = typeof body.agent === "string" ? body.agent : "DEV";

  if (!titre || !consigne) {
    return Response.json({ erreur: "Titre et consigne obligatoires" }, { status: 400 });
  }
  if (consigne.length > MAX_CONSIGNE) {
    return Response.json({ erreur: "Consigne trop longue" }, { status: 413 });
  }

  try {
    const mission = await lancerMission(titre, consigne, agent);
    return Response.json(mission);
  } catch (e) {
    return Response.json(
      { erreur: e instanceof Error ? e.message : "Erreur inconnue" },
      { status: 400 },
    );
  }
}