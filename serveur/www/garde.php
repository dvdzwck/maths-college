<?php
/* Pages et scripts des escape games : servis seulement si l'escape game est ouvert à ce visiteur (voir .htaccess). */
require dirname(__DIR__, 2) . '/prive/commun.php';
entetes();
$e = $_GET['e'] ?? ''; $f = $_GET['f'] ?? '';
$l = is_string($e) ? (carte()['fichiers']["escape/$e"] ?? null) : null;
if (!$l || !is_string($f)) { http_response_code(404); exit; }
if ($f === '') $f = 'index.html';
$f = str_starts_with($f, 'js/') ? $f : "escape/$e/$f";
if (!in_array($f, $l, true)) { http_response_code(404); exit; }
if (!ouvert("escape/$e")) {
  if (str_ends_with($f, '.html')) header('Location: ' . cfg('url') . '#/reserve/escape/' . rawurlencode($e), true, 302); else http_response_code(403);
  exit;
}
$p = dirname(__DIR__, 2) . "/prive/site/$f"; $t = filemtime($p);
header('Content-Type: ' . (str_ends_with($f, '.html') ? 'text/html' : 'text/javascript') . '; charset=utf-8');
header('Cache-Control: private, no-cache');
header('Last-Modified: ' . gmdate('D, d M Y H:i:s', $t) . ' GMT');
if (strtotime($_SERVER['HTTP_IF_MODIFIED_SINCE'] ?? '') === $t) { http_response_code(304); exit; }
ob_start('ob_gzhandler');
readfile($p);
