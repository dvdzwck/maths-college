<?php
/* À lancer une fois par jour par le planificateur de tâches de l'hébergeur : ménage et sauvegarde. */
declare(strict_types=1);
require_once __DIR__ . '/comptes.php';
if (PHP_SAPI !== 'cli' && isset($_SERVER['REQUEST_METHOD'])) { http_response_code(403); exit; }

/* Effacements : inscription jamais confirmée au bout de 7 jours ; famille absente depuis 12 mois, prévenue 30 jours avant */
foreach (q('SELECT id FROM parents WHERE confirme_le IS NULL AND cree_le < ?', [dans(-7 * JOUR)])->fetchAll() as $p) effacer_parent((int)$p['id']);
foreach (q('SELECT id FROM parents WHERE vu_le < ? AND averti_le < ?', [dans(-365 * JOUR), dans(-30 * JOUR)])->fetchAll() as $p) effacer_parent((int)$p['id']);
foreach (q('SELECT id, email FROM parents WHERE vu_le < ? AND averti_le IS NULL', [dans(-335 * JOUR)])->fetchAll() as $p) {
  envoyer($p['email'], 'Votre compte Maths en jeux sera bientôt effacé', "Bonjour,\n\nPersonne ne s'est connecté à votre compte depuis 11 mois. Sans connexion d'ici 30 jours, il sera effacé avec les profils et les scores.\n\nPour le garder, connectez-vous une fois :\n" . cfg('url') . '#/connexion');
  q('UPDATE parents SET averti_le = ? WHERE id = ?', [dans(0), $p['id']]);
}
q('DELETE FROM sessions WHERE expire < ?', [dans(0)]);
q('DELETE FROM liens WHERE expire < ?', [dans(0)]);
q('DELETE FROM essais WHERE maj < ?', [dans(-30 * JOUR)]);
q('DELETE FROM journal WHERE quand < ?', [dans(-365 * JOUR)]);

/* Sauvegarde : une par jour, les 14 dernières */
$d = __DIR__ . '/sauvegardes'; if (!is_dir($d)) mkdir($d, 0700);
file_put_contents("$d/base-" . gmdate('Y-m-d') . '.sql.gz', copie_base()); chmod("$d/base-" . gmdate('Y-m-d') . '.sql.gz', 0600);
foreach (array_slice(array_reverse(glob("$d/base-*.sql.gz")), 14) as $f) unlink($f);
echo "Terminé\n";
