/* Essai complet avec de fausses familles et tentatives de contournement. Base vide nécessaire (voir lancer.sh).
   node familles.mjs DOSSIER [dossier des captures] */
import fs from 'node:fs'; import crypto from 'node:crypto'; import { createRequire } from 'node:module'; import { execFileSync } from 'node:child_process'; import zlib from 'node:zlib'; import http from 'node:http';
const { chromium } = createRequire(import.meta.url)('playwright');
const D = process.argv[2], CAP = process.argv[3], U = 'http://localhost:8090/maths-college/';
let ok = 0, ko = 0; const verif = (nom, v, plus = '') => { v ? ok++ : ko++; if (!v) console.log('ÉCHEC', nom, plus); };
const sql = s => execFileSync('mariadb', ['--no-defaults', '-uroot', '-S', `${D}-serveur/maria.sock`, 'mj', '-N', '-e', s]).toString().trim();
const secretSite = /'secret' => '([^']+)'/.exec(fs.readFileSync(`${D}/prive/config.php`, 'utf8'))[1], marque = m => crypto.createHmac('sha256', secretSite).update('email|' + m).digest('hex');
/* Petit client sans navigateur */
function client() {
  let c = ''; const f = async (chemin, o = {}) => { const r = await fetch(U + chemin, { redirect: 'manual', ...o, headers: { ...(c ? { cookie: c } : {}), ...o.headers } }); for (const s of r.headers.getSetCookie()) c = s.split(';')[0].endsWith('=deleted') ? '' : s.split(';')[0]; return r; };
  f.api = async (action, d = {}, chemin = 'api.php') => { const r = await f(chemin, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-MJ': '1' }, body: JSON.stringify({ action, ...d }) }); return { code: r.status, ...(await r.json()) }; };
  f.admin = (a, d) => f.api(a, d, 'admin/api.php'); return f;
}
const courriers = () => fs.readdirSync(`${D}/prive/mails`).sort().map(f => fs.readFileSync(`${D}/prive/mails/${f}`, 'utf8'));
const jeton = (mail, genre) => [...courriers().filter(t => t.startsWith(`À : ${mail}\n`)).join('\n').matchAll(new RegExp(`#/${genre}/([0-9a-f]{64})`, 'g'))].pop()?.[1];
function totp(b32, decal) { const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'; const bits = [...b32].map(c => A.indexOf(c).toString(2).padStart(5, '0')).join(''); const k = Buffer.from(bits.match(/.{8}/g).map(b => parseInt(b, 2))); const m = Buffer.alloc(8); m.writeBigInt64BE(BigInt(Math.floor(Date.now() / 30000) + decal)); const h = crypto.createHmac('sha1', k).update(m).digest(), o = h[19] & 15; return String((h.readUInt32BE(o) & 0x7fffffff) % 1e6).padStart(6, '0'); }

const nav = await chromium.launch(), ctx = await nav.newContext({ viewport: { width: 1200, height: 850 }, deviceScaleFactor: CAP ? 2 : 1, locale: 'fr-FR' }), p = await ctx.newPage(); p.setDefaultTimeout(8000);
const erreurs = []; p.on('pageerror', e => erreurs.push(e.message));
const photo = async (n, full = true) => CAP && p.screenshot({ path: `${CAP}/${n}.png`, fullPage: full });
try {
  /* ---------- Installation de l'administrateur ---------- */
  await p.goto(U + 'admin/');
  await p.fill('[name=cle]', 'mauvaise-cle'); await p.fill('[name=email]', 'admin@exemple.fr'); await p.fill('[name=mdp]', 'motdepasse-admin'); await p.click('form button');
  await p.waitForFunction(() => /incorrecte/.test(document.querySelector('.erreur').textContent));
  await p.fill('[name=cle]', 'cle-de-test-locale'); await p.click('form button'); await p.waitForSelector('#secret');
  const secret = await p.textContent('#secret'); await p.fill('[name=code]', totp(secret, -1)); await p.click('form button'); await p.waitForSelector('dl.chiffres'); verif('admin installé', true);
  const x = client(); verif('installation refermée', (await x.admin('installer', { cle: 'cle-de-test-locale', email: 'a@b.fr', mdp: 'motdepasse-admin' })).code === 403);

  /* ---------- Visiteur ---------- */
  const v = client();
  verif('ch. 1 libre', (await v('contenu.php?c=5e/ch01')).status === 200);
  verif('ch. 2 fermé', (await v('contenu.php?c=5e/ch02')).status === 403);
  verif('chapitre inconnu', (await v('contenu.php?c=../config')).status === 404);
  verif('tableau dans l’adresse', (await v('contenu.php?c[]=5e/ch02')).status === 404);
  for (const f of ['js/content/5e-ch02-exos.js', 'js/games/exo.js', '../prive/config.php', 'prive/config.php', 'escape/5e-p2/enigmes.js', 'garde.php?e=5e-p2&f=enigmes.js', 'garde.php?e=5e-p1&f=../5e-p2/enigmes.js', 'garde.php?e=5e-p1&f=js/content/5e-ch02-exos.js', 'escape/5e-p2/ENIGMES.JS']) { const r = await v(f); verif('fermé : ' + f, [403, 404].includes(r.status), r.status); }
  verif('escape fermé renvoie vers la page réservée', /reserve\/escape\/5e-p2/.test((await v('escape/5e-p2/')).headers.get('location') || ''));
  verif('escape libre', (await v('escape/5e-p1/')).status === 200 && (await v('escape/5e-p1/enigmes.js')).status === 200);
  verif('escape 3e-p1 : script Scratch', (await v('escape/3e-p1/')).status === 200 && (await v('garde.php?e=3e-p1&f=js/content/3e-ch04-scratch.js')).status === 200);
  verif('score sans compte refusé', (await v.api('score', { jeu: '5e/ch01/tri', score: 5 })).code === 401);
  verif('famille sans compte refusée', (await v.api('famille')).code === 401);
  for (const a of ['tableau', 'comptes', 'libre_regler', 'sauvegarde', 'supprimer']) verif('admin fermé : ' + a, (await v.admin(a, { cherche: '', page: 0, libre: [], id: 1, mdp: 'x' })).code === 401);
  verif('sans en-tête de protection', (await v('api.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"action":"etat"}' })).status === 403);
  await p.goto(U + '#/5e'); await p.waitForSelector('.cpt-ferme'); verif('un seul chapitre ouvert', (await p.$$('.chap-card:not(.cpt-ferme)')).length === 1); await photo('1-niveau-visiteur', false);
  await p.goto(U + '#/5e/ch02'); await p.waitForSelector('.cpt-verrou'); await photo('2-chapitre-reserve', false);

  /* ---------- Inscription ---------- */
  await p.click('.cpt-verrou .btn:not(.ghost)'); await p.waitForSelector('[name=accord]'); await photo('3-inscription');
  await p.fill('[name=email]', 'Famille.Un@Exemple.fr'); await p.fill('[name=mdp]', 'une-phrase-longue'); await p.check('[name=parent]'); await p.check('[name=accord]'); await p.click('.cpt-form button[type=submit]'); await p.waitForFunction(() => /Vérifie tes e-mails/.test(document.body.textContent));
  const c = client(); verif('connexion avant confirmation refusée', (await c.api('connexion', { email: 'famille.un@exemple.fr', mdp: 'une-phrase-longue' })).code === 403);
  const j = jeton('famille.un@exemple.fr', 'confirmer'); verif('e-mail reçu', !!j);
  verif('lien avec mauvais mot de passe', (await c.api('confirmer', { jeton: j, mdp: 'autre-mot-de-passe' })).code === 401);
  await p.goto(U + '#/confirmer/' + j); await p.waitForSelector('[name=mdp]'); await p.fill('[name=mdp]', 'une-phrase-longue'); await p.click('.cpt-form button[type=submit]'); await p.waitForFunction(() => /Ajoute le premier profil/.test(document.body.textContent));
  verif('lien à usage unique', (await c.api('confirmer', { jeton: j, mdp: 'une-phrase-longue' })).code === 400);
  const deja = await c.api('inscription', { email: 'famille.un@exemple.fr', mdp: 'pirate-pirate', parent: true, accord: true }); verif('inscription en double : même réponse', deja.code === 200 && deja.ok);
  verif('inscription en double : mot de passe intact', (await c.api('connexion', { email: 'famille.un@exemple.fr', mdp: 'pirate-pirate' })).code === 401);

  /* ---------- Profils ---------- */
  await p.click('.cpt-carte .btn'); await p.waitForSelector('.modal [name=pseudo]'); await p.fill('.modal [name=pseudo]', 'LoutreMaligne'); await p.selectOption('.modal [name=niveau]', '5e');
  await p.fill('.modal [name=code]', '1234'); await p.click('.modal button[type=submit]'); await p.waitForFunction(() => /trop facile/.test(document.querySelector('.modal .cpt-erreur').textContent)); await photo('4-ajouter-enfant', false);
  await p.fill('.modal [name=code]', '4827'); await p.click('.modal button[type=submit]'); await p.waitForFunction(() => /LoutreMaligne · 5e/.test(document.querySelector('#app').textContent));
  await photo('4b-ma-famille'); const a = client(), b = client();
  await a.api('connexion', { email: 'famille.un@exemple.fr', mdp: 'une-phrase-longue' });
  await b.api('inscription', { email: 'famille.deux@exemple.fr', mdp: 'seconde-phrase-longue', parent: true, accord: true }); verif('famille 2 entrée', (await b.api('confirmer', { jeton: jeton('famille.deux@exemple.fr', 'confirmer'), mdp: 'seconde-phrase-longue' })).ok);
  verif('pseudo déjà pris', /déjà pris/.test((await b.api('enfant_creer', { pseudo: 'loutremaligne', niveau: '6e', code: '7391' })).erreur));
  verif('pseudo avec balise refusé', (await b.api('enfant_creer', { pseudo: '<b>x</b>', niveau: '6e', code: '7391' })).code === 400);
  verif('pseudo créé', (await b.api('enfant_creer', { pseudo: 'RenardZen', niveau: '4e', code: '7391' })).ok);
  const id1 = (await a.api('famille')).enfants[0].id;
  verif('famille 2 ne voit que les siens', (await b.api('famille')).enfants.map(e => e.pseudo).join() === 'RenardZen');
  for (const [act, d] of [['enfant_modifier', { code: '9999' }], ['enfant_modifier', { pseudo: 'Volé' }], ['enfant_supprimer', {}], ['jouer_comme', {}]]) verif('famille 2 bloquée : ' + act, (await b.api(act, { enfant: id1, ...d })).code === 404);

  /* ---------- Enfant ---------- */
  const e = client(); verif('connexion enfant', (await e.api('connexion_enfant', { pseudo: 'loutremaligne', code: '4827' })).ok);
  verif('enfant : pas d’accès à la famille', (await e.api('famille')).code === 401 && (await e.api('supprimer_compte', { mdp: 'x' })).code === 401);
  verif('enfant : chapitre réservé ouvert', (await e('contenu.php?c=5e/ch02')).status === 200);
  verif('enfant : escape ouvert', (await e('escape/5e-p2/enigmes.js')).status === 200);
  for (const d of [{ jeu: 'nimporte', score: 1 }, { jeu: '5e/ch01/tri', score: -1 }, { jeu: '5e/ch01/tri', score: 1e9 }, { jeu: '5e/ch01/tri', score: '12' }, { jeu: '5e/ch01/tri', score: 5, etoiles: 9 }]) verif('score refusé', (await e.api('score', d)).code === 400, JSON.stringify(d));
  await e.api('score', { jeu: '5e/ch01/tri', score: 50, etoiles: 2 }); await e.api('score', { jeu: '5e/ch01/tri', score: 30, etoiles: 1 });
  const s = (await e.api('etat')).qui.scores['5e/ch01/tri']; verif('record gardé, parties comptées', s.r === 50 && s.e === 2 && s.n === 2, JSON.stringify(s));
  const etag = (await e('contenu.php?c=5e/ch02')).headers.get('etag'); verif('cache 304', (await e('contenu.php?c=5e/ch02', { headers: { 'If-None-Match': etag } })).status === 304); verif('cache sans droit : 403', (await v('contenu.php?c=5e/ch02', { headers: { 'If-None-Match': etag } })).status === 403);
  /* Vraie partie dans le navigateur : le tri, tuile par tuile */
  await p.reload(); await p.click('text=Jouer avec ce profil'); await p.waitForFunction(() => location.hash === '#/5e' && document.querySelector('.chap-card')); verif('tout ouvert', (await p.$$('.cpt-ferme')).length === 0);
  await p.goto(U + '#/5e/ch02'); await p.waitForSelector('.game-card'); await photo('5-chapitre-ouvert', false);
  await p.goto(U + '#/5e/ch02/tri'); await p.waitForSelector('.tri-coin');
  await p.evaluate(() => { MJ.Store.record('5e/ch02/tri', 84); MJ.U.endScreen({ title: 'Bravo', message: '', score: 84, best: 84, stars: 3, onReplay() {}, backHref: '#/5e/ch02' }); });
  await p.waitForTimeout(600); verif('partie du navigateur enregistrée', sql("SELECT record, etoiles, parties FROM scores WHERE jeu = '5e/ch02/tri'") === '84\t3\t1');
  /* Coupure d'Internet : la partie attend puis part */
  await ctx.setOffline(true); await p.evaluate(() => { MJ.Store.record('5e/ch02/bulles', 12); }); await p.waitForTimeout(1800); await ctx.setOffline(false); await p.waitForTimeout(700); verif('partie envoyée après une coupure', sql("SELECT record FROM scores WHERE jeu = '5e/ch02/bulles'") === '12');
  sql(`INSERT INTO scores (enfant_id, jeu, record, etoiles, parties, derniere) VALUES (${id1}, '5e/ch01/bulles', 70, 1, 4, '2026-12-28 10:00:00'), (${id1}, '5e/ch01/partie1', 90, 3, 2, '2026-12-29 10:00:00'), (${id1}, '5e/ch03/partie1', 60, 2, 3, '2026-12-30 10:00:00'), (${id1}, 'escape/5e-p1', 420, 2, 1, '2026-12-31 10:00:00')`);
  await p.goto(U + '#/progression'); await p.reload(); await p.waitForSelector('.cpt-chap'); await p.click('.cpt-chap summary'); await photo('6-ma-progression');
  { const n = await p.$$eval('.cpt-note b', l => l.map(x => x.textContent).join(' ')); verif('notes sur 5 (globale, ch. 1, 2, 3)', n === '3,7 3,3 5,0 3,3', n); }
  await p.setViewportSize({ width: 390, height: 800 }); for (const r of ['#/progression', '#/inscription', '#/confidentialite', '#/5e']) { await p.goto(U + r); await p.waitForTimeout(250); const d = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); verif('téléphone sans débordement ' + r, d <= 0, d); } await p.goto(U + '#/progression'); await p.waitForSelector('.cpt-chap'); await photo('7-progression-telephone', false); await p.setViewportSize({ width: 1200, height: 850 });

  /* ---------- Essais répétés ---------- */
  const g = client(); let bloc = 0; for (let i = 0; i < 7; i++) if ((await g.api('connexion_enfant', { pseudo: 'RenardZen', code: '0001' })).code === 429) bloc++;
  verif('code bloqué après 5 essais', bloc === 2, bloc); verif('bon code bloqué aussi', (await g.api('connexion_enfant', { pseudo: 'RenardZen', code: '7391' })).code === 429);
  const r = await Promise.all(Array.from({ length: 20 }, () => client().api('connexion_enfant', { pseudo: 'Inconnu', code: '0001' }))); verif('20 essais en même temps : 5 au plus', r.filter(y => y.code === 401).length <= 5, r.filter(y => y.code === 401).length);
  const idR = (await b.api('famille')).enfants[0].id; await b.api('enfant_modifier', { enfant: idR, code: '5162' }); verif('le parent débloque en changeant le code', (await g.api('connexion_enfant', { pseudo: 'RenardZen', code: '5162' })).ok);

  /* ---------- Mot de passe oublié ---------- */
  await c.api('oubli', { email: 'famille.deux@exemple.fr' }); const jo = jeton('famille.deux@exemple.fr', 'motdepasse'); const inconnu = await c.api('oubli', { email: 'personne@exemple.fr' }); verif('oubli : même réponse pour un inconnu', inconnu.ok && !courriers().some(t => t.includes('personne@')));
  verif('nouveau mot de passe', (await c.api('motdepasse', { jeton: jo, mdp: 'troisieme-phrase-longue' })).ok); verif('anciennes connexions fermées', (await b.api('famille')).code === 401); await b.api('connexion', { email: 'famille.deux@exemple.fr', mdp: 'troisieme-phrase-longue' });

  /* ---------- Administration ---------- */
  await p.goto(U + 'admin/'); await p.waitForSelector('dl.chiffres'); await photo('8-admin-tableau');
  const ad = client(); verif('admin : code faux', (await ad.admin('connexion', { email: 'admin@exemple.fr', mdp: 'motdepasse-admin', code: '000000' })).code === 401);
  const cd = totp(secret, 1); verif('admin : connexion', (await ad.admin('connexion', { email: 'admin@exemple.fr', mdp: 'motdepasse-admin', code: cd })).ok); verif('admin : code déjà utilisé', (await client().admin('connexion', { email: 'admin@exemple.fr', mdp: 'motdepasse-admin', code: cd })).code === 401);
  const l = await ad.admin('comptes', { cherche: 'loutre', page: 0 }); verif('admin : recherche par pseudo', l.total === 1 && !JSON.stringify(l).includes('$2y$')); const pid = l.comptes[0].id;
  await ad.admin('acces', { id: pid, acces: 'abonne', fin: '2026-01-01' }); verif('accès terminé : chapitre fermé', (await e('contenu.php?c=5e/ch02')).status === 403 && (await e('contenu.php?c=5e/ch01')).status === 200);
  await ad.admin('acces', { id: pid, acces: 'abonne', fin: '2099-01-01' }); verif('accès à jour : ouvert', (await e('contenu.php?c=5e/ch02')).status === 200);
  await ad.admin('suspendre', { id: pid, suspendu: true }); verif('suspendu : tout se ferme', (await e('contenu.php?c=5e/ch02')).status === 403 && (await a.api('famille')).code === 401); await ad.admin('suspendre', { id: pid, suspendu: false });
  await ad.admin('libre_regler', { libre: ['5e/ch02', 'escape/5e-p2'] }); verif('libre accès modifié', (await v('contenu.php?c=5e/ch02')).status === 200 && (await v('contenu.php?c=5e/ch01')).status === 403 && (await v('escape/5e-p2/enigmes.js')).status === 200); verif('libre accès : valeur inconnue', (await ad.admin('libre_regler', { libre: ['x'] })).code === 400);
  await ad.admin('annonce_regler', { annonce: '<img src=x onerror=alert(1)> Nouvel escape game en 4e' }); await p.goto(U); await p.waitForSelector('.cpt-annonce'); verif('annonce : texte seulement', (await p.$$('.cpt-annonce img')).length === 0); await ad.admin('annonce_regler', { annonce: 'Nouvel escape game en 4e !' });
  for (const [h, n] of [['comptes', '9-admin-comptes'], ['libre', '10-admin-libre-acces'], ['annonce', '11-admin-annonce'], ['sauvegarde', '12-admin-sauvegarde']]) { await p.goto(U + 'admin/#' + h); await p.waitForSelector(`nav a[href="#${h}"][aria-current]`); await photo(n, h !== 'libre'); }
  verif('sauvegarde : mauvais mot de passe', (await ad.admin('sauvegarde', { mdp: 'non' })).code === 401);
  const coffre = Buffer.from((await ad.admin('sauvegarde', { mdp: 'motdepasse-admin' })).fichier, 'base64'); fs.writeFileSync(`${D}-serveur/essai.sauvegarde`, coffre);
  await p.goto(U + 'admin/ouvrir-sauvegarde.html'); await p.setInputFiles('[name=fichier]', `${D}-serveur/essai.sauvegarde`); await p.fill('[name=cle]', 'mauvaise'); await p.click('button'); await p.waitForFunction(() => /ne correspond pas/.test(document.querySelector('#etat').textContent)); verif('sauvegarde : mauvaise clé refusée', true);
  await p.fill('[name=cle]', secretSite); await p.click('button'); await p.waitForSelector('#etat a'); await photo('13-ouvrir-sauvegarde', false); const [tele] = await Promise.all([p.waitForEvent('download'), p.click('#etat a')]);
  const sv = zlib.gunzipSync(fs.readFileSync(await tele.path())); verif('sauvegarde : aucune adresse lisible', !/@exemple\.fr/.test(sv.toString()) && !coffre.includes('parents')); execFileSync('mariadb', ['--no-defaults', '-uroot', '-S', `${D}-serveur/maria.sock`, '-e', 'DROP DATABASE IF EXISTS copie; CREATE DATABASE copie']); execFileSync('mariadb', ['--no-defaults', '-uroot', '-S', `${D}-serveur/maria.sock`, 'copie'], { input: sv });
  for (const t of ['parents', 'enfants', 'scores', 'stats']) verif('sauvegarde restaurée : ' + t, sql(`SELECT COUNT(*) FROM mj.${t}`) === sql(`SELECT COUNT(*) FROM copie.${t}`) && sql(`CHECKSUM TABLE mj.${t}`).split('\t')[1] === sql(`CHECKSUM TABLE copie.${t}`).split('\t')[1]);

  /* ---------- Adresse : chiffrée, retrouvable, modifiable ---------- */
  verif('base : aucune adresse en clair', !/@/.test(sql('SELECT email FROM parents')) && !/@/.test(sql('SELECT * FROM admins')));
  verif('admin : recherche par morceau d’adresse', (await ad.admin('comptes', { cherche: 'Famille.un', page: 0 })).comptes[0]?.email === 'famille.un@exemple.fr' && (await ad.admin('comptes', { cherche: 'rien-du-tout', page: 0 })).total === 0);
  const duree = async m => { const t = Date.now(); await client().api('oubli', { email: m }); return Date.now() - t; }; const t1 = await duree('famille.un@exemple.fr'), t2 = await duree('encore.personne@exemple.fr'); verif('oubli : même durée', Math.abs(t1 - t2) < 60, `${t1} ${t2}`);
  const vieux = jeton('famille.un@exemple.fr', 'motdepasse'); await a.api('connexion', { email: 'famille.un@exemple.fr', mdp: 'une-phrase-longue' });
  verif('nouvelle adresse : mot de passe exigé', (await a.api('changer_email', { email: 'neuve@exemple.fr', mdp: 'non' })).code === 401); verif('nouvelle adresse : pas pour l’enfant', (await e.api('changer_email', { email: 'neuve@exemple.fr', mdp: 'une-phrase-longue' })).code === 401);
  const pris = await a.api('changer_email', { email: 'famille.deux@exemple.fr', mdp: 'une-phrase-longue' }); verif('adresse déjà prise : même réponse, aucun lien', pris.ok && !jeton('famille.deux@exemple.fr', 'email'));
  await a.api('changer_email', { email: 'neuve@exemple.fr', mdp: 'une-phrase-longue' }); const je = jeton('neuve@exemple.fr', 'email'); verif('adresse inchangée avant confirmation', (await a.api('famille')).email === 'famille.un@exemple.fr');
  verif('lien d’adresse : mot de passe exigé', (await client().api('confirmer_email', { jeton: je, mdp: 'non' })).code === 401);
  await p.goto(U + '#/email/' + je); await p.waitForSelector('[name=mdp]'); await p.fill('[name=mdp]', 'une-phrase-longue'); await p.click('.cpt-form button[type=submit]'); await p.waitForFunction(() => /neuve@exemple\.fr/.test(document.querySelector('#app').textContent)); verif('adresse changée', true);
  verif('ancienne adresse prévenue', courriers().some(t => /^À : famille\.un@[\s\S]*a été changée/.test(t))); verif('anciens liens annulés', (await client().api('motdepasse', { jeton: vieux, mdp: 'encore-une-phrase' })).code === 400);
  verif('ancienne adresse refusée', (await client().api('connexion', { email: 'famille.un@exemple.fr', mdp: 'une-phrase-longue' })).code === 401); verif('scores gardés', (await e.api('etat')).qui.scores['5e/ch01/tri'].r === 50);
  { const h = await new Promise(ok => http.get({ host: '127.0.0.1', port: 8090, path: '/maths-college/admin/', headers: { Host: 'site.test' } }, ok)); verif('http renvoyé vers https', h.statusCode === 301 && h.headers.location === 'https://site.test/maths-college/admin/', h.headers.location); }

  /* ---------- Données personnelles et ménage ---------- */
  const d = JSON.stringify((await a.api('mes_donnees')).donnees ?? {}); await a.api('connexion', { email: 'neuve@exemple.fr', mdp: 'une-phrase-longue' }); const d2 = JSON.stringify((await a.api('mes_donnees')).donnees); verif('mes données', d2.includes('LoutreMaligne') && !d2.includes('$2y$'), d.slice(0, 80));
  sql(`UPDATE parents SET vu_le = '2025-01-01', averti_le = NULL WHERE marque = '${marque('famille.deux@exemple.fr')}'`); sql("INSERT INTO parents (marque, email, mdp, cree_le, vu_le, accord_version, accord_le) VALUES ('jamais', 'x', 'x', '2026-01-01', '2026-01-01', 'x', '2026-01-01')");
  const tache = () => execFileSync('php', [`${D}/prive/taches.php`]).toString(); verif('ménage', tache().includes('Terminé')); verif('jamais confirmé : effacé', sql("SELECT COUNT(*) FROM parents WHERE marque = 'jamais'") === '0'); verif('absent : prévenu, pas effacé', courriers().some(t => /deux@exemple.fr[\s\S]*bientôt effacé/.test(t)) && sql(`SELECT COUNT(*) FROM parents WHERE marque = '${marque('famille.deux@exemple.fr')}'`) === '1');
  sql(`UPDATE parents SET averti_le = '2026-06-01' WHERE marque = '${marque('famille.deux@exemple.fr')}'`); tache(); verif('absent 30 jours plus tard : effacé avec ses profils', sql(`SELECT COUNT(*) FROM parents WHERE marque = '${marque('famille.deux@exemple.fr')}'`) === '0' && sql("SELECT COUNT(*) FROM enfants WHERE pseudo = 'RenardZen'") === '0'); verif('copie du jour', fs.readdirSync(`${D}/prive/sauvegardes`).length === 1);
  verif('suppression : mauvais mot de passe', (await a.api('supprimer_compte', { mdp: 'non' })).code === 401); verif('suppression du compte', (await a.api('supprimer_compte', { mdp: 'une-phrase-longue' })).ok); verif('tout est effacé', sql('SELECT (SELECT COUNT(*) FROM parents) + (SELECT COUNT(*) FROM enfants) + (SELECT COUNT(*) FROM scores)') === '0'); verif('enfant déconnecté', (await e.api('etat')).qui === null);
} catch (x) { ko++; console.log('ARRÊT', x.message.slice(0, 500), x.stack.split('\n').find(l => l.includes('familles.mjs')), await p.evaluate(() => location.href + ' ' + document.querySelector('main').innerText.slice(0, 300)).catch(() => '')); }
verif('aucune erreur JavaScript', !erreurs.length, erreurs.join(' | ')); console.log(`${ok} vérifications réussies, ${ko} échecs`); await nav.close(); process.exit(ko ? 1 : 0);
