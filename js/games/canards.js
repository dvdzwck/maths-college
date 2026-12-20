/* Mini-jeu « La pêche aux canards » (3e · statistiques, partie I : effectifs et fréquences).
   Des canards de couleur flottent dans le bassin : compte ceux de la couleur demandée et touche la bonne fréquence.
   Les réponses mélangent les écritures (fraction, écriture décimale, pourcentage) : une seule est égale. Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle, frac, reduce, dec } = MJ.U;
  /* Couleurs obtenues en faisant tourner la teinte du canard jaune */
  const COULEURS = [
    { sg: 'jaune', pl: 'jaunes', filtre: 'none' },
    { sg: 'orange', pl: 'orange', filtre: 'hue-rotate(-30deg) saturate(1.6)' },
    { sg: 'vert', pl: 'verts', filtre: 'hue-rotate(70deg) saturate(1.3)' },
    { sg: 'bleu', pl: 'bleus', filtre: 'hue-rotate(165deg) saturate(1.3)' },
    { sg: 'rose', pl: 'roses', filtre: 'hue-rotate(260deg) saturate(1.2)' }
  ];
  const ecrire = (k, n, forme) => {
    if (forme === 'pct') return `${dec(100 * k / n)} %`;
    if (forme === 'dec') return dec(k / n);
    const [a, b] = Math.random() < .5 ? reduce(k, n) : [k, n];
    return b === 1 ? String(a) : frac(a, b);
  };

  function mount(root, { art, scoreId, backHref }) {
    return MJ.Foire.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 questions sans chrono
      scoreId, backHref, classe: 'fo-peche', titre: 'La pêche aux canards', bouton: '🦆 À la pêche !',
      consigne: 'Compte les canards de la couleur demandée, puis touche leur fréquence.', seuils: [5, 9], unite: ['fréquence trouvée', 'fréquences trouvées'],
      regles: ['Des canards de plusieurs couleurs flottent dans le bassin.',
        'Fréquence = <strong>effectif</strong> ÷ <strong>effectif total</strong>. Elle peut s’écrire en fraction, en écriture décimale ou en pourcentage : 2/5 = 0,4 = 40 %.'],
      tour(api) {
        const N = pick([4, 5, 8, 10, 10, 20]), nbC = N <= 5 ? 2 : pick([2, 3, 4]);
        const cols = shuffle(COULEURS).slice(0, nbC);
        // effectifs : au moins 1 canard par couleur
        const eff = cols.map(() => 1);
        for (let i = nbC; i < N; i++) eff[rand(0, nbC - 1)]++;
        const c = rand(0, nbC - 1), k = eff[c];
        const formes = ['frac', 'dec', 'pct'];
        const bonne = pick(formes);
        const valeurs = [(N - k) / N, (k + 1) / N, k > 1 ? (k - 1) / N : null, N - k ? k / (N - k) : null, k / 100, k / 10]
          .filter(v => v != null && v > 0 && v <= 1 && Math.abs(v - k / N) > 1e-9);
        const faux = [...new Set(valeurs.map(v => Math.round(v * 1000) / 1000))].slice(0, 6).map(v => {
          // une fausse valeur écrite proprement : on retrouve une fraction sur N, 100 ou N - k
          const den = [N, 100, 10, N - k].find(d => d > 0 && Math.abs(v * d - Math.round(v * d)) < 1e-9) || 1000;
          return { html: ecrire(Math.round(v * den), den, pick(formes)), bon: false };
        });
        const rep = [{ html: ecrire(k, N, bonne), bon: true }, ...shuffle(faux).slice(0, 3)];

        const bassin = h('div', { class: 'fo-bassin' });
        shuffle(cols.flatMap((col, i) => Array(eff[i]).fill(col))).forEach((col, i) => {
          bassin.append(h('img', { class: 'fo-canard-j', src: art.img.canard, alt: `canard ${col.sg}`, style: `filter:${col.filtre};animation-delay:${(i % 5) * .3}s` }));
        });
        const question = h('div', { class: 'fo-panneau-q' }, h('small', {}, `${N} canards dans le bassin`), h('strong', {}, `Fréquence des canards ${cols[c].pl} ?`));
        const zone = MJ.Foire.choix(rep, bon => {
          if (api.fini()) return;
          const expl = `${k} canard${k > 1 ? 's' : ''} ${k > 1 ? cols[c].pl : cols[c].sg} sur ${N} : ${k}/${N} = ${dec(k / N)} = ${dec(100 * k / N)} %.`;
          if (bon) { api.bon(expl); api.plus(1300, () => this.tour(api)); }
          else { api.faux(expl); api.plus(2600, () => this.tour(api)); }
        });
        api.stage.innerHTML = '';
        api.stage.append(question, bassin, zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.canards = mount;
})(window.MJ);
