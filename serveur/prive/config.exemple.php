<?php
/* À copier en « config.php » sur le serveur, puis à remplir. Ne jamais mettre config.php sur GitHub. */
return [
  'base'      => 'mysql:host=SERVEUR;dbname=BASE;charset=utf8mb4',
  'base_nom'  => 'UTILISATEUR',
  'base_mdp'  => 'MOT_DE_PASSE',
  'url'       => 'https://ADRESSE-DU-SITE/maths-college/',   // se termine par /
  'secret'    => '',   // LA CLÉ À GARDER : au moins 40 caractères au hasard ; ne plus la changer, en garder une copie ailleurs (voir README)
  'cle_installation' => '',   // au moins 16 caractères ; sert une seule fois, à créer l'administrateur ; à vider ensuite
  'mail'      => 'mail',   // « mail » : vrais e-mails ; « fichier » : écrits dans prive/mails (essais)
  'expediteur' => 'ne-pas-repondre@ADRESSE-DU-SITE',
];
