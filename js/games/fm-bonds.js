/* Mini-jeu « Les bonds de la sauterelle » (3e · puissances, partie III : puissances de 10 et préfixes).
   19 feuilles portent les puissances de 10, de 10^−9 à 10^9. Une étiquette s'affiche (0,001 ; méga ; 10^5 × 10^−7…) :
   touche la feuille où la sauterelle doit se poser. Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const { H, P, ent, deci, PREFIXES } = MJ.Puis;

  /* { q (HTML), n : exposant, pourquoi } */
  const MOTS = [['mille', 3], ['un million', 6], ['un milliard', 9], ['un dixième', -1], ['un centième', -2], ['un millième', -3], ['un millionième', -6], ['cent mille', 5]];
  const deux = () => { let m, n; do { m = rand(-6, 8); n = rand(-6, 6); } while (!m || !n || Math.abs(m + n) > 9); return [m, n]; };
  const GENS = [
    () => { const n = rand(2, 7); return { q: deci(1, n), n, pourquoi: `il y a ${n} zéros` }; },
    () => { const n = rand(1, 6); return { q: deci(1, -n), n: -n, pourquoi: n === 1 ? 'le 1 est au premier rang après la virgule' : `le 1 est au ${n}e rang après la virgule` }; },
    () => { const [nom, s, n] = pick(PREFIXES); return { q: `${nom} (${s})`, n, pourquoi: `c’est le préfixe ${nom}` }; },
    () => { const [t, n] = pick(MOTS); return { q: t, n, pourquoi: `${t} s’écrit ${deci(1, n)}` }; },
    () => { const [m, n] = deux(); return { q: H(`${P(10, m)} × ${P(10, n)}`), n: m + n, pourquoi: `on ajoute les exposants : ${ent(m)} + ${n < 0 ? `(${ent(n)})` : n}` }; },
    () => { const [m, n] = deux(); return { q: H(`${P(10, m)} ÷ ${P(10, -n)}`), n: m + n, pourquoi: `on soustrait les exposants : ${ent(m)} − ${-n < 0 ? `(${ent(-n)})` : -n}` }; },
    () => { const [m, n] = pick([[2, 3], [3, 2], [-2, 3], [-3, 2], [4, 2], [-1, 5], [3, 3]]); return { q: H(`(${P(10, m)})^${n}`), n: m * n, pourquoi: `on multiplie les exposants : ${m < 0 ? `(${ent(m)})` : m} × ${n}` }; },
    () => pick([{ q: '1', n: 0, pourquoi: 'un nombre non nul exposant 0 vaut 1' }, { q: '10', n: 1, pourquoi: '10 exposant 1 est égal à 10' }])
  ];

  function mount(root, { art, scoreId, backHref }) {
    let sac = [], place = 0;
    return MJ.Foire.jeu(root, {
      scoreId, backHref, classe: 'fm-stage', titre: 'Les bonds de la sauterelle', bouton: '🦗 Sauter !', titreTemps: 'La nuit tombe sur la prairie !',
      consigne: 'Touche la feuille qui porte la bonne puissance de 10.', unite: ['bond réussi', 'bonds réussis'], seuils: [6, 11],
      regles: [`Une étiquette s’affiche : ${deci(1, -3)}, « méga » ou ${H('10^5 × 10^−7')}. Sur quelle <strong>puissance de 10</strong> la sauterelle doit-elle se poser ?`, 'Touche la bonne feuille, le plus vite possible.'],
      tour(api) {
        let E;
        do { if (!sac.length) sac = shuffle(GENS); E = sac.pop()(); } while (E.n === place);
        let fait = false;
        const sauterelle = h('img', { class: 'fm-sauterelle', src: art.img.sauterelle, alt: '' });
        const feuilles = Array.from({ length: 19 }, (_, i) => i - 9).map(n => {
          const f = h('button', { class: `fm-feuille${n < 0 ? ' fm-moins' : n ? '' : ' fm-zero'}`, type: 'button', html: H(P(10, n)) });
          f._n = n;
          f.addEventListener('click', () => {
            if (fait || api.fini()) return;
            fait = true;
            const ok = n === E.n, bonne = feuilles.find(x => x._n === E.n);
            place = E.n; bonne.append(sauterelle); sauterelle.classList.add('fm-saute'); bonne.classList.add('fm-ok');
            if (!ok) f.classList.add('fm-ko');
            const msg = `${E.q} = ${H(P(10, E.n))} : ${E.pourquoi}.`;
            if (ok) api.bon(msg); else api.faux(msg);
            api.plus(ok ? 650 : 2500, () => this.tour(api));
          });
          if (n === place) f.append(sauterelle);
          return f;
        });
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'fo-panneau-q' }, h('small', {}, 'Où se pose la sauterelle ?'), h('strong', { html: E.q })), h('div', { class: 'fm-prairie' }, feuilles));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['fm-bonds'] = mount;
  MJ.GAMES['fm-bonds'].GENS = GENS;   // pour les vérifications
})(window.MJ);
