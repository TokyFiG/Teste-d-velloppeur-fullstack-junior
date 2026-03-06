<?php

require_once 'Task.php';

function getBlockedTasksSorted($tasks)
{
    $blockedTasks = [];
    
     // Filtrage manuel
    foreach ($tasks as $task) {
        if ($task->is_blocked == true) {
            $blockedTasks[] = $task;
        }
    }
    
    //tri personnalisé
    usort($blockedTasks, function ($a, $b) {

        // 1. Trier par priorité
        if ($a->priority < $b->priority) {
            return -1;
        } elseif ($a->priority > $b->priority) {
            return 1;
        } else {
            // 2. Si priorité égale → trier par nom
            return strcmp($a->name, $b->name);
        }
    });

    return $blockedTasks;
}

?>