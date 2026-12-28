-- CreateTable
CREATE TABLE "Mission" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "titre" TEXT NOT NULL,
    "agent" TEXT NOT NULL,
    "consigne" TEXT NOT NULL,
    "statut" TEXT NOT NULL DEFAULT 'En attente',
    "resultat" TEXT,
    "erreur" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
