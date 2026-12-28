import { NextResponse } from "next/server";
import { prisma } from "@/lib/database/db";

export async function GET(request: Request) {
  const q = new URL(request.url).searchParams.get("q")?.trim() ?? "";
  if (q.length < 2) {
    return NextResponse.json({ erreur: "Recherche trop courte." }, { status: 400 });
  }

  const mots = q.split(/\s+/).slice(0, 5);
  const documents = await prisma.document.findMany({
    where: { AND: mots.map((mot) => ({ contenu: { contains: mot } })) },
    select: { id: true, titre: true, matiere: true, contenu: true },
    take: 10,
  });

  return NextResponse.json(
    documents.map(({ contenu, ...doc }) => {
      const index = contenu.toLowerCase().indexOf(mots[0].toLowerCase());
      const debut = Math.max(0, index - 150);
      return { ...doc, extrait: contenu.slice(debut, debut + 450) };
    })
  );
}