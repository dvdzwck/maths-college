#!/bin/bash
# Serveur de test local : Apache + PHP + MariaDB, sans rien installer dans le système. Usage : lancer.sh DOSSIER (assemblé par assembler.mjs)
# Arrêt : lancer.sh DOSSIER stop
set -e
D=$(realpath "$1"); T="$D-serveur"
if [ "$2" = stop ]; then for p in apache maria; do [ -f "$T/$p.pid" ] && kill "$(cat "$T/$p.pid")" || true; done; exit; fi
mkdir -p "$T"; chmod 755 "$T"
if [ ! -d "$T/base" ]; then mariadb-install-db --no-defaults --datadir="$T/base" --auth-root-authentication-method=normal --user=root >/dev/null; fi
mariadbd --no-defaults --user=root --datadir="$T/base" --socket="$T/maria.sock" --pid-file="$T/maria.pid" --skip-networking >"$T/maria.log" 2>&1 &
for i in $(seq 40); do mariadb-admin --no-defaults -uroot -S "$T/maria.sock" ping >/dev/null 2>&1 && break; sleep .25; done
mariadb --no-defaults -uroot -S "$T/maria.sock" -e "CREATE DATABASE IF NOT EXISTS mj CHARACTER SET utf8mb4; CREATE USER IF NOT EXISTS mj@localhost IDENTIFIED BY 'essai'; GRANT ALL ON mj.* TO mj@localhost;"
[ -f "$D/prive/config.php" ] || cat > "$D/prive/config.php" <<P
<?php return ['base' => 'mysql:unix_socket=$T/maria.sock;dbname=mj;charset=utf8mb4', 'base_nom' => 'mj', 'base_mdp' => 'essai', 'url' => 'http://localhost:8090/maths-college/', 'secret' => '$(head -c 32 /dev/urandom | base64)', 'cle_installation' => 'cle-de-test-locale', 'mail' => 'fichier', 'expediteur' => 'test@localhost'];
P
mkdir -p "$D/prive/mails"; chmod 777 "$D/prive/mails"
cat > "$T/apache.conf" <<A
ServerRoot $T
ServerName localhost
Listen 127.0.0.1:8090
PidFile $T/apache.pid
ErrorLog $T/erreurs.log
User www-data
Group www-data
$(for m in mpm_prefork authz_core authz_host dir mime rewrite headers expires deflate filter; do f=/usr/lib/apache2/modules/mod_$m.so; [ -f $f ] && echo "LoadModule ${m}_module $f"; done)
LoadModule php_module $(ls /usr/lib/apache2/modules/libphp*.so | head -1)
TypesConfig /etc/mime.types
<FilesMatch "\.php$">
  SetHandler application/x-httpd-php
</FilesMatch>
DocumentRoot $D/www
<Directory $D/www>
  AllowOverride All
  Require all granted
</Directory>
A
apache2 -f "$T/apache.conf"
echo "http://localhost:8090/maths-college/"
