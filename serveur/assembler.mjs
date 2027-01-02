/* Assemble le site hébergé : node serveur/assembler.mjs DOSSIER [dossier du dépôt dvdzwck.github.io]
   Résultat : DOSSIER/www (à mettre dans le dossier web) et DOSSIER/prive (à côté, jamais visible depuis Internet).
   - les fichiers des chapitres, des jeux et des escape games vont dans prive/site : le serveur ne les donne qu'après contrôle ;
   - prive/carte.json liste, pour chaque chapitre, les fichiers dont il a besoin. La liste est calculée en chargeant le vrai site dans Chromium ;
   - config.php n'est jamais créé ici. */
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { createHash } from 'node:crypto'; import { execFileSync } from 'node:child_process';
const ICI = path.dirname(new URL(import.meta.url).pathname), SITE = path.dirname(ICI);
const DEST = path.resolve(process.argv[2] || 'dist'), PORTAIL = process.argv[3];
const lire = f => fs.readFileSync(path.join(SITE, f), 'utf8');
if (fs.existsSync(DEST) && fs.readdirSync(DEST).some(f => !['www', 'prive'].includes(f))) throw new Error(`${DEST} contient autre chose que www et prive`);

/* ---------- 1. Ce que chaque fichier définit ---------- */
let index = lire('index.html');
const ordre = [...index.matchAll(/<script src="([^"]*)"/g)].map(m => m[1]);
const { chromium } = createRequire(import.meta.url)('playwright');
const nav = await chromium.launch(), page = await nav.newPage();
await page.route('**/*', r => {
  const u = new URL(r.request().url()), f = path.join(SITE, decodeURIComponent(u.pathname));
  if (u.pathname === '/vide') return r.fulfill({ contentType: 'text/html', body: index.replace(/<script src[^>]*><\/script>/g, '').replace(/<link[^>]*>/g, '') });
  return u.host === 'site.test' && fs.existsSync(f) ? r.fulfill({ path: f }) : r.abort();
});
await page.goto('http://site.test/vide');
const { def, niveaux } = await page.evaluate(async liste => {
  const vu = new Set(), def = [];
  const cles = () => { const r = []; for (const [k, v] of Object.entries(window.MJ || {})) { r.push(k); if (v && /object|function/.test(typeof v) && !Array.isArray(v)) for (const j of Object.keys(v)) r.push(k + '.' + j); } return r; };
  for (const u of liste) {
    await new Promise((ok, non) => { const s = document.createElement('script'); s.src = '/' + u; s.onload = ok; s.onerror = () => non(new Error(u)); document.head.append(s); });
    const n = cles().filter(k => !vu.has(k)); n.forEach(k => vu.add(k)); def.push([u, n]);
  }
  return { def, niveaux: MJ.DATA.niveaux.map(n => ({ id: n.id, nom: n.nom, ouvert: !!n.ouvert, chapitres: n.chapitres.filter(c => c.games).map(c => ({ id: c.id, num: c.num, titre: c.titre, theme: c.theme, icone: MJ.ART[c.theme].chapIcon(c), jeux: c.games.map(g => [g.id, g.type]) })), escapes: (n.escapes || []).map(e => ({ url: e.url, titre: e.titre, periode: e.periode })) })) };
}, ordre.filter(u => !/js\/(app|version)\.js$/.test(u)));
await nav.close();

/* ---------- 2. Fichiers de chaque chapitre ---------- */
const public_ = u => /^js\/(art\/|[^/]*$)|^sons\/|jungle-sons\.js$/.test(u);
const source = Object.fromEntries(def.map(([u]) => [u, lire(u).replace(/\/\*[\s\S]*?\*\//g, '')]));
const modules = {}, jeux = {}, arts = {};
for (const [u, noms] of def) for (const k of noms) {
  const [m, s] = k.split('.');
  if (m === 'GAMES') { if (s) jeux[s] = u; } else if (m === 'ART') { if (s) arts[s] ??= u; }
  else if (!['U', 'CONTENT', 'DATA', 'Store', 'Sons'].includes(m)) (modules[m] ??= {})[u] = [...(modules[m][u] || []), ...(s ? [s] : [])];
}
const mot = k => new RegExp('\\b' + k.replace(/\$/g, '\\$') + '\\b');
const besoins = {};
for (const [u] of def) {
  const r = new Set(), t = source[u];
  for (const [m, par] of Object.entries(modules)) if (mot('MJ\\.' + m).test(t) || new RegExp('MJ\\.' + m + '\\b').test(t))
    for (const [f, noms] of Object.entries(par)) if (Object.keys(par).length === 1 || /-outils|content\/(?!ce)/.test(f) || noms.some(k => mot(k).test(t))) r.add(f);
  for (const m of t.matchAll(/GAMES(?:\.([\w$]+)|\[['"]([^'"]+)['"]\])/g)) if (jeux[m[1] || m[2]]) r.add(jeux[m[1] || m[2]]);
  r.delete(u); besoins[u] = [...r];
}
function fermer(depart) { const s = new Set(), pile = [...depart]; while (pile.length) { const u = pile.pop(); if (!s.has(u)) { s.add(u); pile.push(...besoins[u]); } } return ordre.filter(u => s.has(u) && !public_(u)); }

const carte = { niveaux: [], fichiers: {}, jeux: {} };
for (const n of niveaux.filter(x => x.ouvert)) {
  const N = { id: n.id, nom: n.nom, chapitres: [], escapes: [] };
  for (const c of n.chapitres) {
    const id = `${n.id}/${c.id}`, pre = `js/content/${n.id}-${c.id}`, depart = ordre.filter(u => u.startsWith(pre + '-') || u === pre + '.js');
    if (!depart.length) throw new Error(`Aucun contenu pour ${id}`);
    for (const [g, type] of c.jeux) { if (!jeux[type]) throw new Error(`Jeu sans fichier : ${id}/${g}`); depart.push(jeux[type]); carte.jeux[`${id}/${g}`] = id; }
    if (arts[c.theme]) depart.push(...besoins[arts[c.theme]]);
    carte.fichiers[id] = fermer(depart); N.chapitres.push({ id, titre: `${c.num}. ${c.titre}` });
  }
  for (const e of n.escapes) {
    const d = path.dirname(e.url), id = d, html = lire(`${d}/index.html`);
    carte.fichiers[id] = [`${d}/index.html`, ...[...html.matchAll(/<script src="([^"]*)"/g)].map(m => path.posix.join(d, m[1])).filter(f => f.startsWith(d + '/') || f.startsWith('js/content/'))];
    carte.jeux[id] = id; N.escapes.push({ id, titre: `${e.periode} : ${e.titre}` });
  }
  carte.niveaux.push(N);
}
/* Icônes de chapitre dessinées avec l'outil d'un fichier protégé : une copie toute faite sert tant que le chapitre n'est pas ouvert */
const icones = {};
for (const n of niveaux) for (const c of n.chapitres) if (arts[c.theme] && besoins[arts[c.theme]].some(f => !public_(f))) icones[c.theme] = c.icone;
const proteges = new Set([...ordre.filter(u => !public_(u)), ...Object.values(carte.fichiers).flat()]);

/* ---------- 3. Copie ---------- */
const W = path.join(DEST, 'www'), P = path.join(DEST, 'prive'), M = path.join(W, 'maths-college');
fs.rmSync(W, { recursive: true, force: true }); fs.rmSync(path.join(P, 'site'), { recursive: true, force: true });
fs.mkdirSync(M, { recursive: true }); fs.mkdirSync(path.join(P, 'site'), { recursive: true });
const copier = (de, vers, garder = () => true) => fs.cpSync(de, vers, { recursive: true, filter: s => garder(path.relative(de, s).split(path.sep).join('/')) });
if (PORTAIL) copier(PORTAIL, W, f => !/^(\.git|README)/.test(f));
/* Tout fichier de jeu ou de contenu non prévu reste hors du site public */
copier(SITE, M, f => !/^(\.|serveur|plan|README)/.test(f) && !proteges.has(f) && !/^js\/(content|games)\/(?!jungle-sons\.js)/.test(f) && !/^escape\/[^/]+\/[^/]+\.(js|html)$/.test(f));
copier(path.join(ICI, 'www'), M);
copier(path.join(ICI, 'prive'), P, f => !/^(config\.php|mails|sauvegardes)/.test(f));
const empreinte = createHash('sha256');
for (const f of proteges) { let t = lire(f);
  if (f.endsWith('.html')) { const e = path.dirname(f).split('/')[1]; t = t.replace(/src="\.\.\/\.\.\/(js\/content\/[^"]*)"/g, (_, x) => `src="../../garde.php?e=${e}&amp;f=${x}"`).replace('<script src="enigmes.js">', '<script src="../../js/comptes-escape.js"></script>\n  <script src="enigmes.js">'); }
  empreinte.update(f + '\0' + t); fs.mkdirSync(path.dirname(path.join(P, 'site', f)), { recursive: true }); fs.writeFileSync(path.join(P, 'site', f), t); }
carte.version = empreinte.digest('hex').slice(0, 20);
fs.writeFileSync(path.join(P, 'carte.json'), JSON.stringify(carte));

fs.writeFileSync(path.join(M, 'js/icones.js'), `(function (A) { const I = ${JSON.stringify(icones)};\n  for (const t in I) { const f = A[t].chapIcon; A[t].chapIcon = c => { try { return f(c); } catch { return I[t]; } }; } })(window.MJ.ART);\n`);

/* ---------- 4. Page principale ---------- */
const remplacer = (de, vers) => { if (!index.includes(de)) throw new Error('Texte introuvable dans index.html : ' + de); index = index.replace(de, vers); };
index = index.replace(/ *<link [^>]*fonts\.(googleapis|gstatic)\.com[^>]*>\n/g, '').replace(/ *<script src="([^"]*)"><\/script>\n/g, (l, u) => (proteges.has(u) ? '' : l));
remplacer('</head>', '  <link rel="stylesheet" href="css/comptes.css">\n</head>');
remplacer('<script src="js/store.js"></script>\n', '<script src="js/store.js"></script>\n  <script src="js/comptes.js"></script>\n');
remplacer('  <script src="js/app.js">', '  <script src="js/icones.js"></script>\n  <script src="js/app.js">');
remplacer('aucune donnée envoyée : les scores restent sur cet appareil.', '<a href="#/confidentialite">Tes données</a> · <a href="#/mentions">Mentions légales</a>');
fs.writeFileSync(path.join(M, 'index.html'), index);
let git = ''; try { git = execFileSync('git', ['-C', SITE, 'rev-parse', '--short', 'HEAD']).toString().trim(); } catch {}
console.log(`Site assemblé (${git}) : ${Object.keys(carte.fichiers).length} chapitres et escape games, ${proteges.size} fichiers protégés, ${(index.match(/<script src/g) || []).length} scripts au démarrage.`);
