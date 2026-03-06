
// Récupération des éléments
const selectProjets = document.getElementById("projectFilter");
const searchInput = document.getElementById("searchInput");
const tableBody = document.getElementById("tableBody");
const countTotal = document.getElementById("countTotal");
const countVisible = document.getElementById("countVisible");
const tableWrap = document.getElementById("tableWrap");
const emptyState = document.getElementById("emptyState");

// Affiche le nombre total
countTotal.textContent = tasks.length;

// Remplir le select avec les projets uniques
const projets = [];

tasks.forEach(task => {
  if (!projets.includes(task.project)) {
    projets.push(task.project);

    const option = document.createElement("option");
    option.value = task.project;
    option.textContent = task.project;
    selectProjets.appendChild(option);
  }
});

// Fonction principale d'affichage
function afficherLesTaches() {
  const recherche = searchInput.value.toLowerCase();
  const projetChoisi = selectProjets.value;

  tableBody.innerHTML = "";
  let compteur = 0;

  tasks.forEach(task => {
    const correspondNom = task.name.toLowerCase().includes(recherche);
    const correspondProjet = !projetChoisi || task.project === projetChoisi;

    if (correspondNom && correspondProjet) {

      let badge = "";
      if (task.priority === 1) {
        badge = `<span class="badge bg-danger">1</span>`;
      } else if (task.priority === 2) {
        badge = `<span class="badge bg-warning text-dark">2</span>`;
      } else {
        badge = `<span class="badge bg-info text-dark">3</span>`;
      }

      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${task.name}</td>
        <td class="text-muted">${task.project}</td>
        <td>${badge}</td>
        <td class="text-muted fst-italic">${task.block_reason}</td>
      `;

      tableBody.appendChild(row);
      compteur++;
    }
  });

  countVisible.textContent = compteur;

  tableWrap.classList.toggle("d-none", compteur === 0);
  emptyState.classList.toggle("d-none", compteur !== 0);
}

// Events
searchInput.addEventListener("input", afficherLesTaches);
selectProjets.addEventListener("change", afficherLesTaches);

// Premier affichage
afficherLesTaches();