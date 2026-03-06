//Exemple d'utilisation
<?php

require_once 'Task.php';
require_once 'TaskService.php';

$tasks = [
    new Task("Configurer le serveur", "Client A", 1, true, "Accès manquant"),
    new Task("Documentation", "Interne", 3, true, "Infos manquantes"),
    new Task("Schéma BDD", "Client B", 2, false),
];

// Appel de la fonction
$result = getBlockedTasksSorted($tasks);

// Affichage du résultat
echo "Tâches bloquées triées : <br>";

foreach ($result as $task) {
    echo $task->name . " - Priorité: " . $task->priority . "<br>";
}

?>