import { readdir, readFile } from "node:fs/promises";
import { join, basename, extname } from "node:path";
import { extractText, getDocumentProxy } from "unpdf";

const DOSSIER = "data/cours";
const API = "http://localhost:3000/api/documents";
const EXTENSIONS = [".txt", ".md", ".pdf"];

async function lireFichier(chemin) {
  if (extname(chemin).toLowerCase() === ".pdf") {
    const pdf = await getDocumentProxy(new Uint8Array(await readFile(chemin)));
    const { text } = await extractText(pdf, { mergePages: true });
    return text;
  }
  return readFile(chemin, "utf8");
}

const existants = await (await fetch(API)).json();

for (const matiere of await readdir(DOSSIER)) {
  const chemin = join(DOSSIER, matiere);
  for (const fichier of await readdir(chemin)) {
    if (!EXTENSIONS.includes(extname(fichier).toLowerCase())) continue;
    const titre = basename(fichier, extname(fichier));

    if (existants.some((d) => d.titre === titre && d.matiere === matiere)) {
      console.log("DEJA   ", matiere, "-", titre);
      continue;
    }

    const contenu = await lireFichier(join(chemin, fichier));
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titre, matiere, contenu }),
    });
    console.log(res.ok ? "OK     " : `ERREUR ${res.status}`, matiere, "-", titre);
  }
}