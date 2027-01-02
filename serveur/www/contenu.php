<?php
/* contenu.php?c=5e/ch07 : les fichiers d'un chapitre, seulement s'il est ouvert à ce visiteur. */
require dirname(__DIR__, 2) . '/prive/commun.php';
entetes();
header('Content-Type: text/javascript; charset=utf-8');
header('Cache-Control: private, no-cache');
$c = $_GET['c'] ?? ''; $l = is_string($c) ? (carte()['fichiers'][$c] ?? null) : null;
if (!$l) { http_response_code(404); exit; }
if (!ouvert($c)) { http_response_code(403); exit; }
$tag = '"' . carte()['version'] . '"';
header('ETag: ' . $tag);
if (str_contains($_SERVER['HTTP_IF_NONE_MATCH'] ?? '', carte()['version'])) { http_response_code(304); exit; }
/* Un fichier commun à plusieurs chapitres ne s'exécute qu'une fois */
if (!ini_get('zlib.output_compression') && !headers_sent()) ob_start('ob_gzhandler');
echo "window.MJ.Fichiers ??= {};\n";
foreach ($l as $f) echo 'if (!MJ.Fichiers[' . ($j = json_encode($f)) . "]) { MJ.Fichiers[$j] = 1; (function () {\n" . file_get_contents(dirname(__DIR__, 2) . "/prive/site/$f") . "\n})(); }\n";
