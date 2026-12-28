import { NextResponse } from "next/server";
import { prisma } from "@/lib/database/db";

const MATIERES = ["DEV", "CYBER", "CEJM", "MATHS", "ENGLISH", "CULTURE"];

export async function GET() {
  const documents = await prisma.document.findMany({
    select: { id: true, titre: true, matiere: true, createdAt: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(documents);
}

export async function POST(request: Request) {
  const corps = await request.json().catch(() => null);
  const { titre, matiere, contenu } = corps ?? {};

  if (!titre || !contenu) {
    return NextResponse.json({ erreur: "Titre et contenu obligatoires." }, { status: 400 });
  }
  if (!MATIERES.includes(matiere)) {
    return NextResponse.json({ erreur: "Matière inconnue." }, { status: 400 });
  }
  if (contenu.length > 1_000_000) {
    return NextResponse.json({ erreur: "Document trop volumineux." }, { status: 413 });
  }

  const document = await prisma.document.create({
    data: { titre, matiere, contenu },
    select: { id: true, titre: true, matiere: true, createdAt: true },
  });
  return NextResponse.json(document, { status: 201 });
}