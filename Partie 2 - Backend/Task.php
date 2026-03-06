<?php

class Task {

    public $name;
    public $project;
    public $priority;
    public $is_blocked;
    public $block_reason;

    public function __construct($name, $project, $priority, $is_blocked = false, $block_reason = null)
    {
        $this->name = $name;
        $this->project = $project;
        $this->priority = $priority;
        $this->is_blocked = $is_blocked;
        $this->block_reason = $block_reason;
    }
    
    // Méthode pour mettre à jour le statut de blocage
    public function updateBlockStatus($is_blocked, $block_reason = null)
    {
        //la raison doit être rempli si la tache est bloquée
        if ($is_blocked == true) {

            if ($block_reason == null || trim($block_reason) == "") {
                throw new Exception("La raison du blocage ne peut pas être vide.");
            }
        }

        $this->is_blocked = $is_blocked;
        $this->block_reason = $block_reason;
    }
}

?>