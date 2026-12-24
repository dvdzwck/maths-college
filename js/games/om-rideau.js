/* Mini-jeu « Le rideau partagé » (4e · Thalès, exercice « Partager sans mesurer »).
   Une demi-droite porte des repères réguliers. Pour placer l'anneau M aux 2/5 de la tringle [AB], on relie le repère 5 à B, puis on trace
   la parallèle qui passe par le repère 2. Dans les autres questions, la figure est faite : à quelle fraction de [AB] est M ?
   Série de 8 questions sans chrono. */
(function (MJ) {
  const { h, pick, shuffle, frac } = MJ.U;
  const F = [[1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [1, 6], [1, 5]];

  function tirer(sorte, [p, q]) { return { sorte, p, q, nb: Math.min(8, q + pick([1, 2])) }; }

  function mount(root, { art, scoreId, backHref }) {
    const O = MJ.Omb, { T, ecoute } = MJ.Ciel, AB = T('$AB$'), M = T('$M$'), B = T('$B$');
    let sac = [], fr = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'om-stage', titre: 'Le rideau partagé', bouton: '🧵 Au premier rideau', titreFin: 'Tous les rideaux sont accrochés !', unite: ['anneau bien placé', 'anneaux bien placés'],
      regles: ['On ne connaît pas la longueur de la tringle, et la règle n’est pas graduée ! Mais la corde porte des repères <strong>réguliers</strong>.', 'Choisis le repère à <strong>relier au bout B</strong>, puis celui d’où part la <strong>parallèle</strong> : Thalès place l’anneau au bon endroit.'],
      tour(api) {
        if (!sac.length) sac = shuffle(['fait', 'fait', 'fait', 'lire', 'fait', 'lire', 'fait', 'lire']);
        if (!fr.length) fr = shuffle(F);
        const E = tirer(sac.pop(), fr.pop()), { p, q, nb } = E, zone = h('div', { class: 'om-zone' }), question = h('div', { class: 'om-question om-avec' }, h('img', { src: art.img.polichinelle, alt: '' }), h('span', { html: E.sorte === 'fait' ? `Place l’anneau ${M} aux ${frac(p, q)} de la tringle [${AB}], en partant de A.`.replace('aux <span class="frac"><span>1<', 'à <span class="frac"><span>1<') : `Les droites bleues sont parallèles. À quelle fraction de la tringle [${AB}] se trouve l’anneau ${M} ?` }));
        const why = `Repère ${q} relié à ${B}, parallèle depuis le repère ${p} : ${frac(T('$AM$'), AB)} = ${frac(p, q)}.`;
        if (E.sorte === 'lire') {
          zone.innerHTML = O.partage({ nb, q, p, relie: true, pose: true });
          const faux = shuffle([[p, nb], [q - p, q], [p, q + 1], [p, q - 1], [p + 1, q]].filter(([a, b]) => a > 0 && b > a && a * q !== p * b)), vus = new Set(), reps = [];
          for (const [a, b] of faux) { const c = a / b; if (reps.length < 3 && !vus.has(c)) { vus.add(c); reps.push([a, b]); } }
          const R = MJ.Explo.essais(api, shuffle([{ html: frac(p, q), bon: true }, ...reps.map(([a, b]) => ({ html: frac(a, b) }))]), {
            classe: 'om-quatre', indice: `En bas : le repère relié à ${B}. En haut : le repère d’où part la parallèle.`, pourquoi: why, fin: () => { zone.innerHTML = O.partage({ nb, q, p, relie: true, pose: true, tout: true }); }
          });
          api.info.innerHTML = 'Lis les repères reliés à la tringle.';
          return api.stage.replaceChildren(question, zone, R.el);
        }
        let etape = 0, rates = 0, faux = [];
        const dessin = (o = {}) => { zone.innerHTML = O.partage(Object.assign({ nb, q, p, clic: etape < 2, faux, relie: etape > 0, pose: etape > 1 }, o)); };
        ecoute(zone, r => {
          if (etape > 1 || api.fini()) return;
          r = +r;
          const bon = etape ? p : q;
          if (r === bon) {
            etape++; faux = []; MJ.U.sound('pop'); dessin({ neuf: etape === 1 ? 'q' : 'p', tout: etape > 1 });
            if (etape === 1) { api.info.innerHTML = `<strong>Oui !</strong> Le repère ${q} est relié à ${B}. D’où part la parallèle qui place ${M} ?`; return; }
            rates > 1 ? api.faux(why) : api.bon(why);
            return api.continuer();
          }
          if (faux.includes(r) || (etape && r === q)) return;
          faux.push(r); dessin();
          const msg = etape ? `${M} doit être à ${p} part${p > 1 ? 's' : ''} de A.` : `Il faut partager [${AB}] en ${q} parts égales.`;
          if (!rates++) return api.essai(msg);
          MJ.U.sound('bad'); api.info.innerHTML = `<strong>Pas tout à fait…</strong> ${msg}`;
        });
        api.info.innerHTML = `Touche d’abord le repère à relier au bout ${B}.`;
        dessin();
        api.stage.replaceChildren(question, zone);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['om-rideau'] = mount;
  Object.assign(MJ.GAMES['om-rideau'], { tirer, F });   // pour les vérifications
})(window.MJ);
