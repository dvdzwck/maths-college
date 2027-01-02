<?php
/* Actions des familles : inscription, connexion, profils, scores, données personnelles. */
declare(strict_types=1);
require_once __DIR__ . '/commun.php';

function lire_pseudo(array $e): string {
  $p = trim(texte($e, 'pseudo', 40));
  if (!preg_match('/^[\p{L}\p{N}_-]{3,20}$/u', $p)) throw new Refus('Le pseudo doit avoir entre 3 et 20 lettres ou chiffres, sans espace.');
  return $p;
}
function lire_code(array $e): string {
  $c = texte($e, 'code', 4);
  if (!preg_match('/^\d{4}$/', $c)) throw new Refus('Le code secret doit avoir 4 chiffres.');
  return $c;
}
function code_neuf(array $e): string {
  $c = lire_code($e);
  if (preg_match('/^(\d)\1{3}$/', $c) || str_contains('0123456789', $c) || str_contains('9876543210', $c)) throw new Refus('Ce code est trop facile à deviner. Choisis-en un autre.');
  return hacher($c);
}
function lire_niveau(array $e): string {
  $n = texte($e, 'niveau', 8);
  if (!in_array($n, array_column(carte()['niveaux'], 'id'), true)) throw new Refus('Choisis une classe.');
  return $n;
}
function mon_enfant(array $e): array {
  $p = parent_connecte();
  return un('SELECT * FROM enfants WHERE id = ? AND parent_id = ?', [entier($e, 'enfant'), $p['id']]) ?? throw new Refus('Profil introuvable.', 404);
}
function pseudo_pris(callable $f): void {
  try { $f(); } catch (PDOException $x) { if (($x->errorInfo[1] ?? 0) === 1062) throw new Refus('Ce pseudo est déjà pris. Choisis-en un autre.'); throw $x; }
}

function etat(): array {
  $q = qui();
  $r = ['libre' => libre(), 'complet' => acces_complet($q), 'annonce' => reglage('annonce', ''), 'qui' => null];
  if ($q && $q['genre'] === 'enfant') $r['qui'] = ['genre' => 'enfant', 'pseudo' => $q['enfant']['pseudo'], 'niveau' => $q['enfant']['niveau'], 'scores' => (object)scores((int)$q['enfant']['id'])];
  if ($q && $q['genre'] === 'parent') $r['qui'] = ['genre' => 'parent', 'email' => email_de($q['parent'])];
  return $r;
}

$ACTIONS = [
  'etat' => fn() => etat(),

  'inscription' => function (array $e) {
    $m = lire_email($e); $h = lire_mdp($e);
    if (($e['accord'] ?? false) !== true || ($e['parent'] ?? false) !== true) throw new Refus('Coche les deux cases pour continuer.');
    if (!par_heure('inscription|' . adresse(), 20)) throw new Refus('Trop d’inscriptions depuis cette connexion. Réessaie dans une heure.', 429);
    /* Même réponse que l'adresse soit connue ou non : on ne révèle pas qui est inscrit */
    q('INSERT INTO parents (marque, email, mdp, cree_le, vu_le, accord_version, accord_le) VALUES (?, ?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE mdp = IF(confirme_le IS NULL, VALUES(mdp), mdp)', [marque($m), chiffrer($m), $h, dans(0), dans(0), ACCORD_VERSION, dans(0)]);
    plus_tard(function () use ($m) {
      if (!par_heure('mail|' . $m, 3)) return;
      $p = un('SELECT * FROM parents WHERE marque = ?', [marque($m)]);
      if (!$p['confirme_le']) mail_confirmation($p); else mail_deja($m);
    });
    return [];
  },
  'confirmer' => function (array $e) {
    /* Le mot de passe est redemandé : personne ne peut préparer un compte avec l'adresse d'un autre et garder la main dessus */
    $p = un("SELECT p.* FROM liens l JOIN parents p ON p.id = l.parent_id WHERE l.jeton = ? AND l.genre = 'confirmer' AND l.expire > ?", [hash('sha256', texte($e, 'jeton')), dans(0)]) ?? throw new Refus('Ce lien n’est plus valable. Connecte-toi pour en recevoir un nouveau.');
    essai('parent|' . $p['marque'], 8);
    if (!verifier(texte($e, 'mdp'), $p['mdp'])) throw new Refus('Mot de passe incorrect.', 401);
    essai_reussi('parent|' . $p['marque']);
    $id = prendre_lien(texte($e, 'jeton'), 'confirmer');
    ouvrir_session('parent', $id);
    q('UPDATE parents SET confirme_le = COALESCE(confirme_le, ?) WHERE id = ?', [dans(0), $id]);
    return [];
  },
  'connexion' => function (array $e) {
    $m = lire_email($e); $mdp = texte($e, 'mdp');
    if (!par_heure('connexion|' . adresse(), 200)) throw new Refus('Trop d’essais depuis cette connexion. Réessaie dans une heure.', 429);
    essai('parent|' . marque($m), 8);
    $p = un('SELECT * FROM parents WHERE marque = ?', [marque($m)]);
    if (!verifier($mdp, $p['mdp'] ?? null)) throw new Refus('Adresse ou mot de passe incorrect.', 401);
    essai_reussi('parent|' . marque($m));
    if ($p['suspendu']) throw new Refus('Ce compte est suspendu.', 403);
    if (!$p['confirme_le']) { if (par_heure('mail|' . $m, 3)) mail_confirmation($p); throw new Refus('Ouvre d’abord le lien reçu par e-mail. Nous venons de te le renvoyer.', 403); }
    ouvrir_session('parent', (int)$p['id']);
    q('UPDATE parents SET vu_le = ?, averti_le = NULL WHERE id = ?', [dans(0), $p['id']]);
    return [];
  },
  'connexion_enfant' => function (array $e) {
    $pseudo = lire_pseudo($e); $code = lire_code($e);
    if (!par_heure('connexion|' . adresse(), 200)) throw new Refus('Trop d’essais depuis cette connexion. Réessaie dans une heure.', 429);
    $f = un('SELECT e.id, e.code, p.suspendu FROM enfants e JOIN parents p ON p.id = e.parent_id WHERE e.pseudo = ?', [$pseudo]);
    $cle = 'enfant|' . ($f['id'] ?? mb_strtolower($pseudo));   // par profil : changer les majuscules ou les accents ne donne pas de nouveaux essais
    essai($cle);
    if (!verifier($code, $f['code'] ?? null)) throw new Refus('Pseudo ou code secret incorrect.', 401);
    essai_reussi($cle);
    if ($f['suspendu']) throw new Refus('Ce compte est suspendu.', 403);
    ouvrir_session('enfant', (int)$f['id']);
    return [];
  },
  'deconnexion' => function () { fermer_session(); return []; },
  'oubli' => function (array $e) {
    $m = lire_email($e);
    if (!par_heure('oubli|' . adresse(), 20)) throw new Refus('Trop de demandes. Réessaie dans une heure.', 429);
    plus_tard(function () use ($m) {
      $p = un('SELECT * FROM parents WHERE marque = ?', [marque($m)]);
      if ($p && par_heure('mail|' . $m, 3)) envoyer($m, 'Nouveau mot de passe pour Maths en jeux', "Bonjour,\n\nPour choisir un nouveau mot de passe, ouvrez ce lien (valable 1 heure) :\n\n" . lien((int)$p['id'], 'motdepasse', 3600) . "\n\nSi vous n'avez rien demandé, ignorez ce message.");
    });
    return [];
  },
  'motdepasse' => function (array $e) {
    $h = lire_mdp($e);
    $id = prendre_lien(texte($e, 'jeton'), 'motdepasse');
    q('UPDATE parents SET mdp = ?, confirme_le = COALESCE(confirme_le, ?) WHERE id = ?', [$h, dans(0), $id]);
    fermer_toutes('parent', $id);
    essai_reussi('parent|' . un('SELECT marque FROM parents WHERE id = ?', [$id])['marque']);
    return [];
  },

  'famille' => function () {
    $p = parent_connecte(); $r = [];
    foreach (q('SELECT * FROM enfants WHERE parent_id = ? ORDER BY id', [$p['id']])->fetchAll() as $f) $r[] = ['id' => (int)$f['id'], 'pseudo' => $f['pseudo'], 'niveau' => $f['niveau'], 'scores' => (object)scores((int)$f['id'])];
    return ['enfants' => $r, 'email' => email_de($p), 'acces' => $p['acces'], 'acces_fin' => $p['acces_fin']];
  },
  'enfant_creer' => function (array $e) {
    $p = parent_connecte(); $pseudo = lire_pseudo($e); $niveau = lire_niveau($e); $code = code_neuf($e);
    if ((int)un('SELECT COUNT(*) n FROM enfants WHERE parent_id = ?', [$p['id']])['n'] >= 8) throw new Refus('Un compte peut avoir 8 profils au maximum.');
    pseudo_pris(fn() => q('INSERT INTO enfants (parent_id, pseudo, niveau, code, cree_le) VALUES (?, ?, ?, ?, ?)', [$p['id'], $pseudo, $niveau, $code, dans(0)]));
    return [];
  },
  'enfant_modifier' => function (array $e) {
    $f = mon_enfant($e);
    if (isset($e['code'])) { q('UPDATE enfants SET code = ? WHERE id = ?', [code_neuf($e), $f['id']]); essai_reussi('enfant|' . $f['id']); fermer_toutes('enfant', (int)$f['id']); }
    if (isset($e['niveau'])) q('UPDATE enfants SET niveau = ? WHERE id = ?', [lire_niveau($e), $f['id']]);
    if (isset($e['pseudo'])) pseudo_pris(fn() => q('UPDATE enfants SET pseudo = ? WHERE id = ?', [lire_pseudo($e), $f['id']]));
    return [];
  },
  'enfant_supprimer' => function (array $e) { $f = mon_enfant($e); fermer_toutes('enfant', (int)$f['id']); q('DELETE FROM enfants WHERE id = ?', [$f['id']]); return []; },
  'jouer_comme' => function (array $e) { $f = mon_enfant($e); ouvrir_session('enfant', (int)$f['id']); return []; },

  'score' => function (array $e) {
    $q = qui();
    if (!$q || $q['genre'] !== 'enfant') throw new Refus('Aucun profil connecté.', 401);
    $jeu = texte($e, 'jeu', 60); $s = entier($e, 'score'); $et = $e['etoiles'] ?? null;
    $c = carte()['jeux'][$jeu] ?? throw new Refus('Jeu inconnu.');
    if (!ouvert($c)) throw new Refus('Ce chapitre est réservé.', 403);
    if ($s < 0 || $s > 1000000 || !in_array($et, [null, 1, 2, 3], true)) throw new Refus('Score refusé.');
    if (!par_heure('score|' . $q['enfant']['id'], 300)) throw new Refus('Trop de parties.', 429);
    q('INSERT INTO scores (enfant_id, jeu, record, etoiles, parties, derniere) VALUES (?, ?, ?, ?, 1, ?)
       ON DUPLICATE KEY UPDATE record = GREATEST(record, VALUES(record)), etoiles = NULLIF(GREATEST(COALESCE(etoiles, 0), COALESCE(VALUES(etoiles), 0)), 0), parties = parties + 1, derniere = VALUES(derniere)', [$q['enfant']['id'], $jeu, $s, $et, dans(0)]);
    q('INSERT INTO stats (jour, jeu, parties, notees, difficiles) VALUES (?, ?, 1, ?, ?) ON DUPLICATE KEY UPDATE parties = parties + 1, notees = notees + VALUES(notees), difficiles = difficiles + VALUES(difficiles)', [gmdate('Y-m-d'), $jeu, $et === null ? 0 : 1, $et === 1 ? 1 : 0]);
    return [];
  },

  'changer_mdp' => function (array $e) {
    $p = parent_connecte(); $h = lire_mdp($e, 'nouveau');
    essai('parent|' . $p['marque'], 8);
    if (!verifier(texte($e, 'mdp'), $p['mdp'])) throw new Refus('Le mot de passe actuel est incorrect.', 401);
    essai_reussi('parent|' . $p['marque']);
    q('UPDATE parents SET mdp = ? WHERE id = ?', [$h, $p['id']]);
    fermer_toutes('parent', (int)$p['id']); ouvrir_session('parent', (int)$p['id']);
    return [];
  },
  /* Nouvelle adresse : mot de passe demandé, puis lien envoyé à la nouvelle adresse. Rien ne change avant la confirmation. */
  'changer_email' => function (array $e) {
    $p = parent_connecte(); $m = lire_email($e);
    essai('parent|' . $p['marque'], 8);
    if (!verifier(texte($e, 'mdp'), $p['mdp'])) throw new Refus('Mot de passe incorrect.', 401);
    essai_reussi('parent|' . $p['marque']);
    if (marque($m) === $p['marque']) throw new Refus('C’est déjà ton adresse.');
    if (!par_heure('changer|' . $p['id'], 5)) throw new Refus('Trop de demandes. Réessaie dans une heure.', 429);
    plus_tard(function () use ($m, $p) {
      if (!par_heure('mail|' . $m, 3)) return;
      if (un('SELECT id FROM parents WHERE marque = ?', [marque($m)])) mail_deja($m);
      else envoyer($m, 'Confirmez votre nouvelle adresse pour Maths en jeux', "Bonjour,\n\nPour utiliser cette adresse avec votre compte parent, ouvrez ce lien (valable 24 heures) :\n\n" . lien((int)$p['id'], 'email', JOUR, chiffrer($m)) . "\n\nVotre mot de passe sera redemandé. Si vous n'avez rien demandé, ignorez ce message.");
    });
    return [];
  },
  'confirmer_email' => function (array $e) {
    $p = un("SELECT p.*, l.valeur FROM liens l JOIN parents p ON p.id = l.parent_id WHERE l.jeton = ? AND l.genre = 'email' AND l.expire > ?", [hash('sha256', texte($e, 'jeton')), dans(0)]) ?? throw new Refus('Ce lien n’est plus valable. Refais la demande depuis « Ma famille ».');
    essai('parent|' . $p['marque'], 8);
    if (!verifier(texte($e, 'mdp'), $p['mdp'])) throw new Refus('Mot de passe incorrect.', 401);
    essai_reussi('parent|' . $p['marque']);
    if ($p['suspendu']) throw new Refus('Ce compte est suspendu.', 403);
    $id = prendre_lien(texte($e, 'jeton'), 'email');
    try { q('UPDATE parents SET marque = ?, email = ? WHERE id = ?', [marque(dechiffrer($p['valeur'])), $p['valeur'], $id]); }
    catch (PDOException $x) { if (($x->errorInfo[1] ?? 0) === 1062) throw new Refus('Cette adresse a déjà un compte.'); throw $x; }
    q('DELETE FROM liens WHERE parent_id = ?', [$id]);   // un lien « mot de passe oublié » parti à l'ancienne adresse ne sert plus
    fermer_toutes('parent', $id); ouvrir_session('parent', $id);
    $vieille = email_de($p);
    plus_tard(fn() => envoyer($vieille, 'Votre adresse a été changée sur Maths en jeux', "Bonjour,\n\nVotre compte parent utilise maintenant une autre adresse e-mail.\n\nSi ce n'est pas vous, écrivez-nous : l'adresse de contact est dans les mentions légales du site."));
    return [];
  },
  'mes_donnees' => function () {
    $p = parent_connecte(); $f = [];
    foreach (q('SELECT * FROM enfants WHERE parent_id = ?', [$p['id']])->fetchAll() as $x) $f[] = ['pseudo' => $x['pseudo'], 'classe' => $x['niveau'], 'cree_le' => $x['cree_le'], 'derniere_visite' => $x['vu_le'], 'scores' => q('SELECT jeu, record, etoiles, parties, derniere FROM scores WHERE enfant_id = ?', [$x['id']])->fetchAll()];
    return ['donnees' => ['email' => email_de($p), 'cree_le' => $p['cree_le'], 'confirme_le' => $p['confirme_le'], 'derniere_visite' => $p['vu_le'], 'accord' => $p['accord_le'] . ' (version ' . $p['accord_version'] . ')', 'acces' => $p['acces'], 'acces_fin' => $p['acces_fin'], 'enfants' => $f]];
  },
  'supprimer_compte' => function (array $e) {
    $p = parent_connecte();
    essai('parent|' . $p['marque'], 8);
    if (!verifier(texte($e, 'mdp'), $p['mdp'])) throw new Refus('Mot de passe incorrect.', 401);
    essai_reussi('parent|' . $p['marque']);
    effacer_parent((int)$p['id']);
    fermer_session();
    return [];
  },
];
function mail_deja(string $m): void {
  envoyer($m, 'Vous avez déjà un compte Maths en jeux', "Bonjour,\n\nQuelqu'un vient d'utiliser votre adresse sur le site, mais vous avez déjà un compte.\n\nMot de passe oublié ? Choisissez « Mot de passe oublié » sur la page de connexion :\n" . cfg('url') . '#/connexion');
}
function effacer_parent(int $id): void {
  foreach (q('SELECT id FROM enfants WHERE parent_id = ?', [$id])->fetchAll() as $f) fermer_toutes('enfant', (int)$f['id']);
  fermer_toutes('parent', $id);
  q('DELETE FROM parents WHERE id = ?', [$id]);   // profils, scores et liens partent avec lui
}
