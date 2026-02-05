import { getAllEtudiants } from "./models/etudiant.model.js";

async function main() {
  try {
    console.log("Connexion\n");

    const etudiants = await getAllEtudiants();
    console.log(etudiants);

  } catch (error) {
    console.error("Erreur :", error.message);
  }
}

main();


