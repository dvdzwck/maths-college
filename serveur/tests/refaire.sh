#!/bin/bash
# Réassemble dans DOSSIER, vide la base et relance les essais. Usage : refaire.sh DOSSIER [captures]
set -e
cd "$(dirname "$0")/../.."; D=$(realpath "$1")
node serveur/assembler.mjs "$D" ../dvdzwck.github.io
mariadb --no-defaults -uroot -S "$D-serveur/maria.sock" -e "DROP DATABASE mj; CREATE DATABASE mj CHARACTER SET utf8mb4"
rm -rf "$D/prive/mails/"* "$D/prive/sauvegardes"
node serveur/tests/familles.mjs "$D" $2
