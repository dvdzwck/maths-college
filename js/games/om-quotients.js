/* Mini-jeu « Les quotients en lumière » (4e · Thalès, partie I : écrire l'égalité des trois quotients).
   L'égalité a trois trous : on touche sur la figure le segment qui va dans le trou allumé. Un côté entier est une double flèche.
   Série de 8 figures sans chrono. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const PAIRES = [['SM', 'SB'], ['SN', 'SC'], ['MN', 'BC']], TOUS = ['SM', 'MB', 'SB', 'SN', 'NC', 'SC', 'MN', 'BC'];

  function tirer(inverse) {
    const paires = shuffle(PAIRES), cases = paires.flatMap(([p, g], i) => (inverse ? [[i, 0, g], [i, 1, p]] : [[i, 0, p], [i, 1, g]]));
    /* un quotient complet montre le sens ; les deux autres ont un ou deux trous, trois en tout */
    const [a, b] = [1, 2].map(i => cases.filter(c => c[0] === i)), trous = Math.random() < .5 ? [...a, pick(b)] : [pick(a), ...b];
    return { n: MJ.Omb.noms(), inverse, cases, trous };
  }

  function mount(root, { scoreId, backHref }) {
    const O = MJ.Omb, { ecoute } = MJ.Ciel, { seg, nom } = O;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'om-stage', titre: 'Les quotients en lumière', bouton: '✨ Allumer la figure', titreFin: 'Toutes les égalités brillent !', unite: ['égalité sans faute', 'égalités sans faute'],
      regles: ['Les droites bleues sont <strong>parallèles</strong> : le théorème de Thalès donne trois quotients égaux.', 'Touche sur la figure le segment qui manque dans la case allumée. La <strong>double flèche</strong>, c’est le côté entier.'],
      tour(api) {
        if (!sac.length) sac = shuffle([false, false, false, false, false, false, true, true]);
        const E = tirer(sac.pop()), n = E.n, mis = [], zone = h('div', { class: 'om-zone om-touches' }), egal = h('div', { class: 'om-question om-egalite' });
        let i = 0, rates = 0, fait = false;
        const sens = pick(['haut', 'gauche', 'droite']), graine = { n, para: true, sens, droit: true, clic: TOUS, fs: 22 };
        const dessin = (teintes = {}) => { zone.innerHTML = O.fig(Object.assign({ teintes }, graine)); };
        const ecrire = () => {
          const c = (q, r) => { const x = E.cases.find(z => z[0] === q && z[1] === r), j = E.trous.indexOf(x); return j < 0 || mis.includes(j) ? nom(n, x[2]) : `<span class="om-trou${j === i ? ' om-actif' : ''}">?</span>`; };
          egal.innerHTML = [0, 1, 2].map(q => MJ.U.frac(c(q, 0), c(q, 1))).join(' = ');
        };
        const paire = c => E.cases.find(z => z[0] === c[0] && z[1] !== c[1])[2];
        ecoute(zone, s => {
          if (fait || api.fini()) return;
          const c = E.trous[i], bon = c[2];
          if (s !== bon) {
            const haut = c[1] === 0, petit = (haut && !E.inverse) || (!haut && E.inverse), msg = s === 'MB' || s === 'NC' ? 'Ce morceau n’est le côté d’aucun des deux triangles.' : (['SM', 'SN', 'MN'].includes(s)) !== petit ? `Regarde le premier quotient : il faut ici un côté du ${petit ? 'petit' : 'grand'} triangle.` : `Il faut le côté qui correspond à ${nom(n, paire(c))}.`;
            dessin({ [s]: '#e03131' });
            if (!rates++) return api.essai(msg);
            MJ.U.sound('bad'); api.info.innerHTML = `<strong>Pas tout à fait…</strong> ${msg}`; return;
          }
          mis.push(i); i++; MJ.U.sound('pop'); dessin({ [s]: O.VERT }); ecrire();
          if (i < E.trous.length) { api.info.innerHTML = '<strong>Oui !</strong> Case suivante.'; return; }
          fait = true;
          const why = E.inverse ? 'Grand triangle en haut, petit triangle en bas : l’égalité reste vraie si on garde le même sens partout.' : 'Petit triangle en haut, grand triangle en bas.';
          rates > 2 ? api.faux(`Trop d’erreurs, mais l’égalité est écrite. ${why}`) : api.bon(why);
          api.continuer();
        });
        api.info.innerHTML = 'Quel segment va dans la case allumée ?';
        dessin(); ecrire();
        api.stage.replaceChildren(egal, h('div', { class: 'om-sous', html: O.para(n) }), zone);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['om-quotients'] = mount;
  MJ.GAMES['om-quotients'].tirer = tirer;   // pour les vérifications
})(window.MJ);
