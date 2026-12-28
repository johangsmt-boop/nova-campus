import { NextResponse } from "next/server";
import { prisma } from "@/lib/database/db";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const numero = Number(id);
  if (!Number.isInteger(numero)) {
    return NextResponse.json({ erreur: "Identifiant invalide." }, { status: 400 });
  }

  const doc = await prisma.document.findUnique({
    where: { id: numero },
    select: { id: true, titre: true, matiere: true, contenu: true },
  });
  if (!doc) {
    return NextResponse.json({ erreur: "Document introuvable." }, { status: 404 });
  }
  return NextResponse.json(doc);
}