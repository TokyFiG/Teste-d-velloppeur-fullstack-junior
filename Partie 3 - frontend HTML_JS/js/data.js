// Liste des tâches bloquées
const tasks = [
  {
    name: "Configurer le serveur",
    project: "Implémentation Client A",
    priority: 1,
    block_reason: "En attente des accès"
  },
  {
    name: "Rédiger la documentation",
    project: "Projet interne",
    priority: 3,
    block_reason: "Manque d'informations"
  },
  {
    name: "Mettre à jour le schéma de données",
    project: "Implémentation Client B",
    priority: 2,
    block_reason: "Décision métier en attente"
  },
  {
    name: "Analyser les logs d'erreur",
    project: "Implémentation Client A",
    priority: 1,
    block_reason: "Accès serveur refusé"
  },
  {
    name: "Écrire les tests d'intégration",
    project: "Projet interne",
    priority: 2,
    block_reason: "En attente de la recette client"
  }
];