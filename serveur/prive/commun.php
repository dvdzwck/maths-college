<?php
/* Outils communs : configuration, base, sessions, limites d'essais, e-mails, droits d'accès. */
declare(strict_types=1);
ini_set('display_errors', '0');
date_default_timezone_set('UTC');

const ACCORD_VERSION = '2027-01';
const JOUR = 86400;

class Refus extends Exception {
  public function __construct(string $message, public int $http = 400, public array $plus = []) { parent::__construct($message); }
}

function cfg(string $k): string {
  static $c = null;
  $c ??= require (getenv('MJ_CONFIG') ?: __DIR__ . '/config.php');
  if ($k === 'secret' && strlen($c['secret'] ?? '') < 40) throw new RuntimeException('config.php : secret trop court');
  return (string)($c[$k] ?? '');
}
function db(): PDO {
  static $p = null;
  if (!$p) {
    $p = new PDO(cfg('base'), cfg('base_nom'), cfg('base_mdp'), [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, PDO::ATTR_EMULATE_PREPARES => false]);
    $p->exec("SET time_zone = '+00:00'");
  }
  return $p;
}
function q(string $sql, array $v = []): PDOStatement { $s = db()->prepare($sql); $s->execute($v); return $s; }
function un(string $sql, array $v = []): ?array { return q($sql, $v)->fetch() ?: null; }
function dans(int $s): string { return gmdate('Y-m-d H:i:s', time() + $s); }
function empreinte(string $s): string { return hash_hmac('sha256', $s, cfg('secret')); }

/* Catalogue fabriqué par assembler.mjs : fichiers et jeux de chaque chapitre et escape game */
function carte(): array { static $c = null; return $c ??= json_decode(file_get_contents(__DIR__ . '/carte.json'), true, 32, JSON_THROW_ON_ERROR); }

/* ---------- Requêtes JSON ---------- */
/* Travail qui ne doit pas changer la durée de la réponse : elle révélerait si une adresse est inscrite.
   Il se fait après l'envoi de la réponse, ou, si le serveur ne le permet pas, dans un temps fixe. */
function plus_tard(?callable $f = null): array { static $l = []; if ($f) { $l[] = $f; return []; } $r = $l; $l = []; return $r; }
function faire_plus_tard(): void {
  foreach (plus_tard() as $f) try { $f(); } catch (Throwable $x) { error_log('Maths en jeux : ' . $x::class . ' ' . $x->getMessage()); }
}
function entetes(): void {
  header('Cache-Control: no-store');
  header('X-Content-Type-Options: nosniff');
  header('Referrer-Policy: same-origin');
}
function servir(array $actions): never {
  entetes();
  header('Content-Type: application/json; charset=utf-8');
  try {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') throw new Refus('Méthode refusée', 405);
    /* Un autre site ne peut pas envoyer cet en-tête : il protège des requêtes forgées */
    if (($_SERVER['HTTP_X_MJ'] ?? '') !== '1' || !str_starts_with($_SERVER['CONTENT_TYPE'] ?? '', 'application/json')) throw new Refus('Requête refusée', 403);
    $brut = file_get_contents('php://input', false, null, 0, 100001);
    if (strlen($brut) > 100000) throw new Refus('Requête trop longue', 413);
    $e = json_decode($brut, true);
    $a = is_array($e) ? ($e['action'] ?? '') : '';
    if (!is_string($a) || !isset($actions[$a])) throw new Refus('Action inconnue', 404);
    $debut = microtime(true); $r = $actions[$a]($e);
    $apres = function_exists('fastcgi_finish_request');
    if (!$apres && ($l = plus_tard())) { foreach ($l as $f) plus_tard($f); faire_plus_tard(); usleep((int)max(0, 1e6 * (1 - microtime(true) + $debut))); }
    echo json_encode(['ok' => true] + ($r ?? []), JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    if ($apres) { ignore_user_abort(true); fastcgi_finish_request(); faire_plus_tard(); }
  } catch (Refus $x) {
    http_response_code($x->http);
    echo json_encode(['ok' => false, 'erreur' => $x->getMessage()] + $x->plus, JSON_UNESCAPED_UNICODE);
  } catch (Throwable $x) {
    error_log('Maths en jeux : ' . $x::class . ' ' . $x->getMessage() . ' ' . basename($x->getFile()) . ':' . $x->getLine());
    http_response_code(500);
    echo json_encode(['ok' => false, 'erreur' => 'Le serveur a un problème. Réessaie dans quelques minutes.'], JSON_UNESCAPED_UNICODE);
  }
  exit;
}
function texte(array $e, string $k, int $max = 200): string {
  $v = $e[$k] ?? '';
  if (!is_string($v) || !mb_check_encoding($v, 'UTF-8') || mb_strlen($v) > $max) throw new Refus('Valeur refusée');
  return $v;
}
function entier(array $e, string $k): int { $v = $e[$k] ?? null; if (!is_int($v)) throw new Refus('Valeur refusée'); return $v; }
function lire_email(array $e): string {
  $m = mb_strtolower(trim(texte($e, 'email', 190)));
  if (!filter_var($m, FILTER_VALIDATE_EMAIL)) throw new Refus('Cette adresse e-mail n’est pas valide.');
  return $m;
}
function lire_mdp(array $e, string $k = 'mdp'): string {
  $m = texte($e, $k, 200);
  if (mb_strlen($m) < 10) throw new Refus('Le mot de passe doit avoir au moins 10 caractères.');
  return hacher($m);
}
/* Le secret du serveur est mêlé à chaque mot de passe : une copie de la base seule ne suffit pas à les deviner */
function hacher(string $m): string { return password_hash(base64_encode(hash_hmac('sha256', $m, cfg('secret'), true)), PASSWORD_BCRYPT); }
function verifier(string $m, ?string $h): bool {
  $ok = password_verify(base64_encode(hash_hmac('sha256', $m, cfg('secret'), true)), $h ?? '$2y$10$UE3ffMqDOCAxKplG9ZroC.M.adDc7UJJQh36LBi5JEznJ/SicJnw2');
  return $ok && $h !== null;
}

/* ---------- Chiffrement ---------- */
/* Adresses et secret de l'administrateur sont chiffrés dans la base (AES-256-GCM). La clé vient de « secret », dans config.php. */
function cle_coffre(): string { return hash_hmac('sha256', 'coffre', cfg('secret'), true); }
function chiffrer(string $s): string { $n = random_bytes(12); $c = openssl_encrypt($s, 'aes-256-gcm', cle_coffre(), OPENSSL_RAW_DATA, $n, $t); return base64_encode($n . $t . $c); }
function dechiffrer(string $s): string { $b = base64_decode($s); $r = openssl_decrypt(substr($b, 28), 'aes-256-gcm', cle_coffre(), OPENSSL_RAW_DATA, substr($b, 0, 12), substr($b, 12, 16)); if ($r === false) throw new RuntimeException('coffre illisible'); return $r; }
/* Empreinte à clé d'une adresse : sert à retrouver le compte */
function marque(string $m): string { return empreinte('email|' . $m); }
function email_de(array $p): string { return dechiffrer($p['email']); }
/* Sauvegarde chiffrée : « MJS1 », 12 octets aléatoires, puis données et contrôle. S'ouvre avec admin/ouvrir-sauvegarde.html. */
function copie_chiffree(): string {
  $n = random_bytes(12);
  $c = openssl_encrypt(copie_base(), 'aes-256-gcm', hash_hmac('sha256', 'sauvegarde', cfg('secret'), true), OPENSSL_RAW_DATA, $n, $t);
  if ($c === false) throw new RuntimeException('sauvegarde non chiffrée');
  return 'MJS1' . $n . $c . $t;
}

/* ---------- Limites d'essais ---------- */
/* À appeler AVANT de vérifier un code : compte l'essai, puis refuse si la limite est atteinte.
   Tous les $pas essais, blocage de plus en plus long : 15 min, 1 h, puis 24 h. Un succès remet à zéro (essai_reussi). */
function essai(string $quoi, int $pas = 5): void {
  $cle = empreinte('essai|' . $quoi);
  q('INSERT IGNORE INTO essais (cle, n, maj) VALUES (?, 0, ?)', [$cle, dans(0)]);
  db()->beginTransaction();
  $l = un('SELECT n, bloque FROM essais WHERE cle = ? FOR UPDATE', [$cle]);
  if ($l && $l['bloque'] && $l['bloque'] > dans(0)) {
    db()->commit();
    $m = (int)ceil((strtotime($l['bloque']) - time()) / 60);
    throw new Refus('Trop d’essais. Réessaie dans ' . ($m > 90 ? ceil($m / 60) . ' heures.' : $m . ' min.'), 429);
  }
  $n = ($l['n'] ?? 0) + 1;
  $b = $n % $pas ? null : dans($n >= 4 * $pas ? JOUR : ($n >= 2 * $pas ? 3600 : 900));
  q('UPDATE essais SET n = ?, bloque = ?, maj = ? WHERE cle = ?', [$n, $b, dans(0), $cle]);
  db()->commit();
}
function essai_reussi(string $quoi): void { q('DELETE FROM essais WHERE cle = ?', [empreinte('essai|' . $quoi)]); }
/* Limite simple : au plus $max fois par heure */
function par_heure(string $quoi, int $max): bool {
  $cle = empreinte('heure|' . $quoi . '|' . intdiv(time(), 3600));
  q('INSERT INTO essais (cle, n, maj) VALUES (?, 1, ?) ON DUPLICATE KEY UPDATE n = n + 1', [$cle, dans(0)]);
  return (int)un('SELECT n FROM essais WHERE cle = ?', [$cle])['n'] <= $max;
}
function adresse(): string { return $_SERVER['REMOTE_ADDR'] ?? '?'; }

/* ---------- Sessions ---------- */
function chemin(): string { return parse_url(cfg('url'), PHP_URL_PATH) ?: '/'; }
function poser(string $nom, string $v, int $exp, bool $admin): void {
  setcookie($nom, $v, ['expires' => $exp, 'path' => chemin() . ($admin ? 'admin/' : ''), 'secure' => str_starts_with(cfg('url'), 'https:'), 'httponly' => true, 'samesite' => $admin ? 'Strict' : 'Lax']);
}
const DUREES = ['parent' => 12 * 3600, 'enfant' => 60 * JOUR, 'admin' => 2 * 3600];
function ouvrir_session(string $genre, int $qui): void {
  $admin = $genre === 'admin';
  fermer_session($admin);
  $j = bin2hex(random_bytes(32));
  q('INSERT INTO sessions (jeton, genre, qui, expire) VALUES (?, ?, ?, ?)', [hash('sha256', $j), $genre, $qui, dans(DUREES[$genre])]);
  poser($admin ? 'mj_admin' : 'mj_session', $j, time() + DUREES[$genre], $admin);
}
function fermer_session(bool $admin = false): void {
  $nom = $admin ? 'mj_admin' : 'mj_session';
  $j = $_COOKIE[$nom] ?? '';
  if (is_string($j) && $j !== '') { q('DELETE FROM sessions WHERE jeton = ?', [hash('sha256', $j)]); poser($nom, '', 1, $admin); }
}
function fermer_toutes(string $genre, int $qui): void { q('DELETE FROM sessions WHERE genre = ? AND qui = ?', [$genre, $qui]); }

/* Qui est connecté : null, ou ['genre', 'parent' => ligne, 'enfant' => ligne ou null] */
function qui(): ?array {
  static $fait = false, $r = null;
  if ($fait) return $r;
  $fait = true;
  $j = $_COOKIE['mj_session'] ?? '';
  if (!is_string($j) || $j === '') return null;
  $s = un("SELECT * FROM sessions WHERE jeton = ? AND genre IN ('parent', 'enfant') AND expire > ?", [hash('sha256', $j), dans(0)]);
  if (!$s) return null;
  $enfant = $s['genre'] === 'enfant' ? un('SELECT * FROM enfants WHERE id = ?', [$s['qui']]) : null;
  if ($s['genre'] === 'enfant' && !$enfant) return null;
  $parent = un('SELECT * FROM parents WHERE id = ?', [$enfant['parent_id'] ?? $s['qui']]);
  if (!$parent || $parent['suspendu'] || !$parent['confirme_le']) return null;
  if ($enfant && ($enfant['vu_le'] ?? '') < dans(-3600)) q('UPDATE enfants SET vu_le = ? WHERE id = ?', [dans(0), $enfant['id']]);
  if ($parent['vu_le'] < dans(-3600)) q('UPDATE parents SET vu_le = ?, averti_le = NULL WHERE id = ?', [dans(0), $parent['id']]);
  return $r = ['genre' => $s['genre'], 'parent' => $parent, 'enfant' => $enfant];
}
function parent_connecte(): array { $q = qui(); if (!$q || $q['genre'] !== 'parent') throw new Refus('Connecte-toi avec le compte du parent.', 401); return $q['parent']; }

/* ---------- Droits d'accès ---------- */
function reglage(string $k, mixed $defaut): mixed { $l = un('SELECT valeur FROM reglages WHERE cle = ?', [$k]); return $l ? json_decode($l['valeur'], true) : $defaut; }
function regler(string $k, mixed $v): void { q('REPLACE INTO reglages (cle, valeur) VALUES (?, ?)', [$k, json_encode($v, JSON_UNESCAPED_UNICODE)]); }
/* Libre accès : chapitres « 5e/ch01 » et escape games « escape/5e-p1 ». Au départ, le chapitre 1 et le premier escape game de chaque niveau. */
function libre(): array {
  static $l = null;
  if ($l !== null) return $l;
  $l = reglage('libre', null);
  if ($l === null) {
    $l = [];
    foreach (carte()['niveaux'] as $n) { if ($n['chapitres']) $l[] = $n['chapitres'][0]['id']; if ($n['escapes']) $l[] = $n['escapes'][0]['id']; }
  }
  return $l;
}
function acces_complet(?array $q): bool {
  if (!$q) return false;
  $fin = $q['parent']['acces_fin'];
  return $fin === null || $fin >= gmdate('Y-m-d');
}
function ouvert(string $id): bool { return in_array($id, libre(), true) || acces_complet(qui()); }

/* ---------- E-mails ---------- */
function envoyer(string $a, string $sujet, string $corps): void {
  $corps .= "\n\nMaths en jeux\n" . cfg('url') . "\n";
  if (cfg('mail') === 'fichier') {
    $d = __DIR__ . '/mails'; if (!is_dir($d)) mkdir($d, 0700);
    file_put_contents("$d/" . sprintf('%.6f', microtime(true)) . '.txt', "À : $a\nSujet : $sujet\n\n$corps");
    return;
  }
  $ok = mail($a, mb_encode_mimeheader($sujet, 'UTF-8', 'B', "\r\n"), chunk_split(base64_encode($corps)), ['From' => 'Maths en jeux <' . cfg('expediteur') . '>', 'MIME-Version' => '1.0', 'Content-Type' => 'text/plain; charset=UTF-8', 'Content-Transfer-Encoding' => 'base64']);
  if (!$ok) error_log('Maths en jeux : e-mail non envoyé');
}
function lien(int $parent, string $genre, int $duree, ?string $valeur = null): string {
  q('DELETE FROM liens WHERE parent_id = ? AND genre = ?', [$parent, $genre]);
  $j = bin2hex(random_bytes(32));
  q('INSERT INTO liens (jeton, parent_id, genre, valeur, expire) VALUES (?, ?, ?, ?, ?)', [hash('sha256', $j), $parent, $genre, $valeur, dans($duree)]);
  return cfg('url') . "#/$genre/$j";   // après le #, le jeton n'est envoyé à aucun serveur
}
/* Le parent d'un lien encore valable ; le lien ne sert qu'une fois */
function prendre_lien(string $jeton, string $genre): int {
  $h = hash('sha256', $jeton);
  $l = un('SELECT parent_id FROM liens WHERE jeton = ? AND genre = ? AND expire > ?', [$h, $genre, dans(0)]);
  if (!$l || !q('DELETE FROM liens WHERE jeton = ?', [$h])->rowCount()) throw new Refus('Ce lien n’est plus valable. Demandes-en un nouveau.');
  return (int)$l['parent_id'];
}
function mail_confirmation(array $p): void {
  envoyer(email_de($p), 'Confirmez votre inscription à Maths en jeux', "Bonjour,\n\nPour activer votre compte parent, ouvrez ce lien (valable 7 jours) :\n\n" . lien((int)$p['id'], 'confirmer', 7 * JOUR) . "\n\nVous pourrez ensuite créer le profil de votre enfant. Si vous n'avez rien demandé, ignorez ce message : le compte sera effacé.");
}

/* ---------- Scores d'un enfant ---------- */
function scores(int $enfant): array {
  $r = [];
  foreach (q('SELECT jeu, record, etoiles, parties, derniere FROM scores WHERE enfant_id = ?', [$enfant]) as $l)
    $r[$l['jeu']] = ['r' => (int)$l['record'], 'e' => $l['etoiles'] === null ? null : (int)$l['etoiles'], 'n' => (int)$l['parties'], 'd' => substr($l['derniere'], 0, 10)];
  return $r;
}

/* ---------- Copie de la base ---------- */
function copie_base(): string {
  $s = "-- Maths en jeux, copie du " . gmdate('Y-m-d H:i') . " UTC\nSET NAMES utf8mb4;\nSET FOREIGN_KEY_CHECKS=0;\n" . file_get_contents(__DIR__ . '/schema.sql') . "\n";
  db()->exec('SET TRANSACTION ISOLATION LEVEL REPEATABLE READ'); db()->beginTransaction();
  foreach (['parents', 'enfants', 'scores', 'stats', 'reglages', 'admins', 'journal'] as $t) {
    $s .= "DELETE FROM $t;\n";
    foreach (q("SELECT * FROM $t") as $l) $s .= "INSERT INTO $t (" . implode(',', array_keys($l)) . ') VALUES (' . implode(',', array_map(fn($v) => $v === null ? 'NULL' : db()->quote((string)$v), $l)) . ");\n";
  }
  db()->commit();
  return gzencode($s . "SET FOREIGN_KEY_CHECKS=1;\n", 6);
}
