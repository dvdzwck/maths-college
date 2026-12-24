/* Toujours la dernière version du site.
   GitHub Pages laisse le navigateur garder les fichiers 10 minutes, et un onglet resté ouvert ne recharge jamais rien.
   À l'ouverture et à chaque changement de page (une fois par minute au plus), on compare la date de mise en ligne
   aux fichiers gardés. S'ils sont plus anciens, on les télécharge en arrière-plan, puis on recharge la page :
   tout de suite si l'élève n'a encore rien touché, sinon à son prochain changement de page, jamais pendant un exercice.
   Aucune donnée n'est envoyée. Sans connexion ou en ouvrant le fichier directement, il ne se passe rien. */
(function () {
  if (!/^https?:$/.test(location.protocol) || !window.fetch) return;
  const ECART = 30000;   // les fichiers d'une même mise en ligne ont quelques secondes d'écart
  const PAGE = location.pathname, CLE = 'mj.version';
  const dateDe = r => Date.parse(r.headers.get('Last-Modified') || '') || 0;
  const lire = s => { try { return Number(s.getItem(CLE)) || 0; } catch { return 0; } };
  const ecrire = (s, v) => { try { s.setItem(CLE, v); } catch {} };
  const fichiers = () => [...document.querySelectorAll('script[src], link[rel="stylesheet"]')].map(e => e.src || e.href).filter(u => u.startsWith(location.origin));
  const page = Date.parse(document.lastModified) || Date.now();
  let touche = false, pret = false, enCours = false, dernier = 0;

  /* Par petits groupes, pour ne pas saturer la connexion */
  async function parGroupes(liste, action, n = 12) {
    const file = liste.slice();
    await Promise.all(Array.from({ length: n }, async () => { while (file.length) await action(file.pop()); }));
  }
  async function verifier() {
    if (enCours || pret || Date.now() - dernier < 60000) return;
    enCours = true; dernier = Date.now();
    try {
      const enLigne = dateDe(await fetch(PAGE, { method: 'HEAD', cache: 'no-store' }));
      const pageVieille = page < enLigne - ECART;
      if (!enLigne || lire(sessionStorage) === enLigne || (!pageVieille && lire(localStorage) === enLigne)) return;
      const vieux = [];
      await parGroupes(fichiers(), async u => { const d = dateDe(await fetch(u, { cache: 'force-cache' })); if (d && d < enLigne - ECART) vieux.push(u); });
      if (vieux.length || pageVieille) {
        await parGroupes([PAGE, ...vieux], async u => { const r = await fetch(u, { cache: 'reload' }); if (!r.ok) throw new Error(u); await r.arrayBuffer(); });
        ecrire(sessionStorage, enLigne);   // un seul rechargement par mise en ligne
        pret = true;
      }
      ecrire(localStorage, enLigne);
      if (pret && !touche) location.reload();
    } catch {} finally { enCours = false; }
  }
  ['pointerdown', 'keydown', 'input'].forEach(e => window.addEventListener(e, () => { touche = true; }, true));
  window.addEventListener('hashchange', () => { touche = false; if (pret) location.reload(); else verifier(); });
  if (document.readyState === 'complete') verifier(); else window.addEventListener('load', verifier);
})();
