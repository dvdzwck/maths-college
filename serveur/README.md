# Version hébergée : comptes des familles et suivi des scores

Version de test. Le site de GitHub Pages n'utilise rien de ce dossier, sauf deux lignes sans effet dans `js/app.js` et `escape/moteur.js` (`if (MJ.Comptes)`).

## Ce que contient le dossier

| Dossier | Rôle |
| --- | --- |
| `assembler.mjs` | fabrique `www/` (visible sur Internet) et `prive/` (jamais visible) à partir du site |
| `www/` | `api.php` (comptes), `contenu.php` (chapitres après contrôle), `garde.php` (escape games après contrôle), `admin/` |
| `prive/` | base de données, sessions, e-mails, règles d'accès, tâches du jour |
| `tests/` | serveur local et essais |

**Aucun secret ici : le dépôt est public.** `config.php` se crée seulement sur le serveur.

Les fichiers des jeux et des chapitres sont dans `prive/site`. Le serveur ne les envoie qu'après contrôle du compte. Limite connue : un chapitre ouvert emporte aussi les fichiers d'outils qu'il partage avec d'autres chapitres (par exemple `6e-ch08-decimaux.js`), mais jamais leurs exercices ni leurs carnets.

## Installer (hébergement avec PHP 8.1 ou plus, MySQL ou MariaDB, Apache ; sans SSH)

1. `node serveur/assembler.mjs dist ../dvdzwck.github.io`
2. Copier `prive/config.exemple.php` en `prive/config.php`, sur le serveur, et le remplir.
3. Envoyer `dist/www` dans le dossier web et `dist/prive` **à côté** de lui. Vérifier que `https://ADRESSE/prive/config.php` ne répond pas.
4. Ouvrir `https://ADRESSE/maths-college/admin/`, taper la clé d'installation, créer l'administrateur et scanner le code. Vider ensuite `cle_installation`.
5. Dans le planificateur de l'hébergeur, lancer `prive/taches.php` une fois par jour (effacement des comptes inactifs, sauvegarde).
6. Compléter les pages « Tes données » et « Mentions légales » (`[à compléter]` dans `www/js/comptes.js`).

Mise à jour : refaire l'étape 1, puis renvoyer `www` et `prive` sans toucher à `config.php` ni à `sauvegardes/`.

## La clé à garder

La ligne `secret` de `config.php` protège les mots de passe, les adresses des parents et les sauvegardes. Elle n'est jamais dans la base. En garder une copie ailleurs que chez l'hébergeur : sans elle, tout est illisible, et personne ne peut la refaire.

Restaurer une copie : l'ouvrir avec `admin/ouvrir-sauvegarde.html` (fonctionne aussi depuis l'ordinateur, sans le site, avec `ouvrir-sauvegarde.js` à côté), importer le fichier `.sql.gz` obtenu dans phpMyAdmin, et remettre le même `secret` dans `config.php`. Une restauration ramène aussi les comptes supprimés depuis la copie : les supprimer de nouveau.

## Essais

```
export NODE_PATH=$(npm root -g)
node serveur/assembler.mjs /tmp/dist ../dvdzwck.github.io
serveur/tests/lancer.sh /tmp/dist          # Apache, PHP et MariaDB en local
serveur/tests/refaire.sh /tmp/dist         # base remise à zéro, fausses familles, contournements
node serveur/tests/chapitres.mjs /tmp/dist # tous les chapitres et tous les jeux
serveur/tests/lancer.sh /tmp/dist stop
```
