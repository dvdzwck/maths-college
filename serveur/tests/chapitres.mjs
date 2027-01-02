/* Ouvre chaque chapitre seul (page neuve : seuls ses fichiers sont chargés), son carnet et tous ses jeux, puis signale toute erreur.
   node chapitres.mjs DOSSIER [3e/ch01,3e/ch02…] ; serveur de lancer.sh en marche, administrateur déjà installé.
   Met tout le site d'essai en libre accès, et le laisse ainsi. */
import fs from 'node:fs'; import { createRequire } from 'node:module'; import { execFileSync } from 'node:child_process';
const { chromium } = createRequire(import.meta.url)('playwright'), D = process.argv[2], U = 'http://localhost:8090/maths-college/';
const carte = JSON.parse(fs.readFileSync(`${D}/prive/carte.json`)), tout = Object.keys(carte.fichiers);
execFileSync('mariadb', ['--no-defaults', '-uroot', '-S', `${D}-serveur/maria.sock`, 'mj', '-N', '-e', `REPLACE INTO reglages VALUES ('libre', '${JSON.stringify(tout)}')`]);
const nav = await chromium.launch(), choix = process.argv[3], file = tout.filter(x => !choix || choix.split(',').includes(x)), pb = []; let jeux = 0;
await Promise.all(Array.from({ length: 6 }, async () => {
  while (file.length) {
    const id = file.shift(), ctx = await nav.newContext(), p = await ctx.newPage(); let ou = id;
    await p.route(/\.(png|jpg|mp3|ogg|woff2)$/, r => r.abort());
    p.on('pageerror', e => pb.push(`${ou} : ${e.message}`));
    p.on('response', r => { if (r.status() >= 400) pb.push(`${ou} : ${r.status()} ${r.url().slice(U.length)}`); });
    try {
      if (id.startsWith('escape/')) { await p.goto(U + id + '/'); await p.waitForSelector('#escape button'); await p.waitForTimeout(200); }
      else {
        await p.goto(`${U}#/${id}`); await p.waitForSelector('.game-card');
        for (const b of await p.$$('.carnet-card-tabs button')) { await b.evaluate(x => x.click()); await p.waitForTimeout(20); }
        for (const j of Object.keys(carte.jeux).filter(k => carte.jeux[k] === id)) {
          ou = j; await p.evaluate(h => { location.hash = h; }, '#/' + j); await p.waitForTimeout(60); jeux++;
          const vide = await p.evaluate(async () => {
            const z = document.querySelector('#app > div'); if (!z || z.children.length === 0) return true;
            /* quelques gestes au hasard, comme un élève pressé */
            for (let i = 0; i < 12; i++) {
              const b = [...document.querySelectorAll('#app button:not([disabled]), #app [role=button]')], c = b[Math.floor(Math.random() * b.length)];
              if (c) c.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
              for (const x of document.querySelectorAll('#app input[type=text]')) x.value = '12';
              await new Promise(r => setTimeout(r, 8));
            }
            return false;
          });
          if (vide) pb.push(`${j} : page vide`);
        }
      }
    } catch (e) { pb.push(`${ou} : ${e.message.split('\n')[0]}`); }
    await ctx.close();
  }
}));
await nav.close();
console.log(`${choix ? choix.split(',').length : tout.length} chapitres et escape games, ${jeux} jeux ouverts, ${pb.length} problèmes`);
[...new Set(pb)].slice(0, 40).forEach(x => console.log(x));
process.exit(pb.length ? 1 : 0);
