<?php
/* Actions de l'administrateur. Connexion : mot de passe, puis code à 6 chiffres d'une application (TOTP, RFC 6238). */
declare(strict_types=1);
require_once __DIR__ . '/comptes.php';

const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
function totp_nouveau(): string { $s = ''; for ($i = 0; $i < 32; $i++) $s .= B32[random_int(0, 31)]; return $s; }
function totp_code(string $b32, int $pas): string {
  $bits = ''; foreach (str_split($b32) as $c) $bits .= str_pad(decbin(strpos(B32, $c)), 5, '0', STR_PAD_LEFT);
  $cle = ''; foreach (str_split($bits, 8) as $o) if (strlen($o) === 8) $cle .= chr(bindec($o));
  $h = hash_hmac('sha1', pack('J', $pas), $cle, true); $o = ord($h[19]) & 15;
  return str_pad((string)((unpack('N', substr($h, $o, 4))[1] & 0x7fffffff) % 1000000), 6, '0', STR_PAD_LEFT);
}
/* Le secret est chiffré dans la base */
function cle_coffre(): string { return hash_hmac('sha256', 'coffre', cfg('secret'), true); }
function chiffrer(string $s): string { $n = random_bytes(12); $c = openssl_encrypt($s, 'aes-256-gcm', cle_coffre(), OPENSSL_RAW_DATA, $n, $t); return base64_encode($n . $t . $c); }
function dechiffrer(string $s): string { $b = base64_decode($s); $r = openssl_decrypt(substr($b, 28), 'aes-256-gcm', cle_coffre(), OPENSSL_RAW_DATA, substr($b, 0, 12), substr($b, 12, 16)); if ($r === false) throw new RuntimeException('coffre illisible'); return $r; }
/* Un code ne sert qu'une fois : on retient le dernier intervalle utilisé */
function totp_valide(array $a, string $code): bool {
  $s = dechiffrer($a['totp']); $t = intdiv(time(), 30);
  foreach ([$t - 1, $t, $t + 1] as $p)
    if (hash_equals(totp_code($s, $p), $code)) return q('UPDATE admins SET totp_pas = ? WHERE id = ? AND totp_pas < ?', [$p, $a['id'], $p])->rowCount() === 1;
  return false;
}
function noter(string $quoi): void { q('INSERT INTO journal (quand, quoi) VALUES (?, ?)', [dans(0), mb_substr($quoi, 0, 200)]); }
function admin(): array {
  $j = $_COOKIE['mj_admin'] ?? '';
  $s = is_string($j) && $j !== '' ? un("SELECT a.* FROM sessions s JOIN admins a ON a.id = s.qui WHERE s.jeton = ? AND s.genre = 'admin' AND s.expire > ? AND a.actif = 1", [hash('sha256', $j), dans(0)]) : null;
  return $s ?? throw new Refus('Connexion nécessaire.', 401);
}
function installe(): bool {
  try { return (bool)un('SELECT 1 FROM admins WHERE actif = 1 LIMIT 1'); }
  catch (PDOException $x) { if (($x->errorInfo[1] ?? 0) === 1146) return false; throw $x; }   // tables pas encore créées
}
function cle_installation(array $e): void {
  $c = cfg('cle_installation');
  if (installe() || strlen($c) < 16) throw new Refus('Installation fermée.', 403);
  if (!hash_equals($c, texte($e, 'cle'))) { sleep(1); throw new Refus('Clé d’installation incorrecte.', 401); }
}
function parent_vise(array $e): array { return un('SELECT * FROM parents WHERE id = ?', [entier($e, 'id')]) ?? throw new Refus('Compte introuvable.', 404); }

$ADMIN = [
  'debut' => function () { if (!installe()) return ['installer' => true]; admin(); return []; },
  'installer' => function (array $e) {
    cle_installation($e); $m = lire_email($e); $h = lire_mdp($e);
    foreach (array_filter(array_map('trim', explode(';', preg_replace('/^--.*$/m', '', file_get_contents(__DIR__ . '/schema.sql'))))) as $s) db()->exec($s);
    $s = totp_nouveau();
    q('DELETE FROM admins WHERE actif = 0');
    q('INSERT INTO admins (email, mdp, totp) VALUES (?, ?, ?)', [$m, $h, chiffrer($s)]);
    return ['secret' => $s, 'adresse' => 'otpauth://totp/' . rawurlencode('Maths en jeux:' . $m) . "?secret=$s&issuer=" . rawurlencode('Maths en jeux')];
  },
  'installer_fin' => function (array $e) {
    cle_installation($e);
    $a = un('SELECT * FROM admins ORDER BY id DESC LIMIT 1');
    if (!$a || !totp_valide($a, texte($e, 'code', 6))) throw new Refus('Code incorrect. Vérifie l’heure du téléphone et réessaie.', 401);
    q('UPDATE admins SET actif = 1 WHERE id = ?', [$a['id']]); ouvrir_session('admin', (int)$a['id']); noter('Installation');
    return [];
  },
  'connexion' => function (array $e) {
    $m = lire_email($e);
    essai('admin|' . $m);
    $a = un('SELECT * FROM admins WHERE email = ? AND actif = 1', [$m]);
    /* Une seule réponse, quel que soit l'élément faux */
    if (!verifier(texte($e, 'mdp'), $a['mdp'] ?? null) || !totp_valide($a, texte($e, 'code', 6))) throw new Refus('Adresse, mot de passe ou code incorrect.', 401);
    essai_reussi('admin|' . $m);
    ouvrir_session('admin', (int)$a['id']); noter('Connexion');
    return [];
  },
  'deconnexion' => function () { fermer_session(true); return []; },

  'tableau' => function () {
    admin(); $n = fn(string $s, array $v = []) => (int)un($s, $v)['n'];
    $chap = [];
    foreach (q('SELECT jeu, SUM(parties) parties, SUM(notees) notees, SUM(difficiles) difficiles FROM stats WHERE jour >= ? GROUP BY jeu', [gmdate('Y-m-d', time() - 30 * JOUR)]) as $l) {
      $c = carte()['jeux'][$l['jeu']] ?? null; if (!$c) continue;
      $chap[$c] ??= ['id' => $c, 'parties' => 0, 'notees' => 0, 'difficiles' => 0];
      foreach (['parties', 'notees', 'difficiles'] as $k) $chap[$c][$k] += (int)$l[$k];
    }
    $jours = [];
    foreach (q('SELECT jour, SUM(parties) n FROM stats WHERE jour >= ? GROUP BY jour', [gmdate('Y-m-d', time() - 29 * JOUR)]) as $l) $jours[$l['jour']] = (int)$l['n'];
    return [
      'familles' => $n('SELECT COUNT(*) n FROM parents WHERE confirme_le IS NOT NULL'), 'attente' => $n('SELECT COUNT(*) n FROM parents WHERE confirme_le IS NULL'),
      'enfants' => $n('SELECT COUNT(*) n FROM enfants'), 'actifs' => $n('SELECT COUNT(*) n FROM enfants WHERE vu_le >= ?', [dans(-7 * JOUR)]),
      'parties' => $n('SELECT COALESCE(SUM(parties), 0) n FROM stats'), 'jours' => (object)$jours, 'chapitres' => array_values($chap),
      'journal' => q('SELECT quand, quoi FROM journal ORDER BY id DESC LIMIT 15')->fetchAll(),
    ];
  },
  'comptes' => function (array $e) {
    admin(); $c = addcslashes(trim(texte($e, 'cherche', 100)), '\\%_'); $page = max(0, entier($e, 'page'));
    $ou = $c === '' ? '' : 'WHERE p.email LIKE ? OR EXISTS (SELECT 1 FROM enfants x WHERE x.parent_id = p.id AND x.pseudo LIKE ?)'; $v = $c === '' ? [] : ["%$c%", "%$c%"];
    $l = q("SELECT p.id, p.email, p.cree_le, p.confirme_le, p.vu_le, p.suspendu, p.acces, p.acces_fin FROM parents p $ou ORDER BY p.id DESC LIMIT 25 OFFSET " . $page * 25, $v)->fetchAll();
    foreach ($l as &$p) $p['enfants'] = q('SELECT pseudo, niveau, vu_le FROM enfants WHERE parent_id = ?', [$p['id']])->fetchAll();
    return ['comptes' => $l, 'total' => (int)un("SELECT COUNT(*) n FROM parents p $ou", $v)['n']];
  },
  'renvoyer' => function (array $e) { admin(); $p = parent_vise($e); if ($p['confirme_le']) throw new Refus('Ce compte est déjà confirmé.'); mail_confirmation($p); noter("E-mail renvoyé au compte n° {$p['id']}"); return []; },
  'suspendre' => function (array $e) { admin(); $p = parent_vise($e); $s = ($e['suspendu'] ?? null) === true ? 1 : 0; q('UPDATE parents SET suspendu = ? WHERE id = ?', [$s, $p['id']]); noter(($s ? 'Suspension' : 'Réactivation') . " du compte n° {$p['id']}"); return []; },
  'supprimer' => function (array $e) { admin(); $p = parent_vise($e); effacer_parent((int)$p['id']); noter("Suppression du compte n° {$p['id']}"); return []; },
  'acces' => function (array $e) {
    admin(); $p = parent_vise($e); $a = texte($e, 'acces', 20); $f = texte($e, 'fin', 10);
    if (!in_array($a, ['gratuit', 'abonne'], true)) throw new Refus('Type d’accès inconnu.');
    $d = $f === '' ? null : DateTime::createFromFormat('!Y-m-d', $f);
    if ($f !== '' && (!$d || $d->format('Y-m-d') !== $f)) throw new Refus('Date refusée.');
    q('UPDATE parents SET acces = ?, acces_fin = ? WHERE id = ?', [$a, $f ?: null, $p['id']]); noter("Accès du compte n° {$p['id']} : $a" . ($f ? " jusqu’au $f" : ', sans limite')); return [];
  },
  'libre' => function () { admin(); return ['niveaux' => carte()['niveaux'], 'libre' => libre()]; },
  'libre_regler' => function (array $e) {
    admin(); $tous = []; foreach (carte()['niveaux'] as $n) foreach ([...$n['chapitres'], ...$n['escapes']] as $c) $tous[] = $c['id'];
    $l = $e['libre'] ?? null; if (!is_array($l) || array_diff(array_map(fn($x) => is_string($x) ? $x : '', $l), $tous)) throw new Refus('Liste refusée.');
    regler('libre', array_values(array_unique($l))); noter('Libre accès modifié (' . count($l) . ' éléments)'); return [];
  },
  'annonce' => function () { admin(); return ['annonce' => reglage('annonce', '')]; },
  'annonce_regler' => function (array $e) { admin(); regler('annonce', trim(texte($e, 'annonce', 300))); noter('Annonce modifiée'); return []; },
  'sauvegarde' => function (array $e) {
    $a = admin(); essai('admin-mdp|' . $a['id']);
    if (!verifier(texte($e, 'mdp'), $a['mdp'])) throw new Refus('Mot de passe incorrect.', 401);
    essai_reussi('admin-mdp|' . $a['id']); noter('Sauvegarde téléchargée');
    return ['nom' => 'maths-en-jeux-' . gmdate('Y-m-d') . '.sql.gz', 'fichier' => base64_encode(copie_base())];
  },
];
