/* Mini-jeu « Le casseur de code » (3e · arithmétique, partie III : décomposition en produit de facteurs premiers).
   Un nombre-code s'affiche : casse-le en le divisant par des nombres premiers (2, 3, 5, 7, 11, 13) jusqu'à obtenir 1.
   Le tableau des divisions successives se remplit comme dans le cours, puis la décomposition s'affiche avec des puissances.
   Diviser par un nombre qui ne tombe pas juste est une erreur. Jeu de réflexion : 8 codes, sans limite de temps. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  /* Codes de 100 au plus : chaque division se fait de tête. */
  const CODES = [12, 18, 20, 24, 26, 28, 30, 33, 36, 39, 40, 42, 44, 45, 48, 50, 54, 55, 56, 60, 63, 65, 66, 70, 72, 75, 77, 80, 84, 88, 90, 100];
  const PREMIERS = [2, 3, 5, 7, 11, 13];

  function mount(root, { art, scoreId, backHref }) {
    const { ecrDecomp, fmt } = MJ.Arith;
    let sac = [];

    return MJ.Agents.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 codes sans chrono
      scoreId, backHref, classe: 'ag-casseur', titre: 'Le casseur de code', bouton: '💻 Casser le code',
      consigne: 'Divise le code par des nombres premiers jusqu’à obtenir 1.', unite: ['code cassé sans erreur', 'codes cassés sans erreur'],
      regles: ['Un code secret s’affiche. Touche un nombre premier qui le <strong>divise</strong> : le code est divisé et on recommence avec le quotient, jusqu’à obtenir 1.',
        'Commence par le plus petit nombre premier possible (2, puis 3, puis 5…). Les critères de divisibilité t’aident ! Une division qui ne tombe pas juste compte comme une erreur.'],
      tour(api) {
        if (!sac.length) sac = shuffle(CODES);
        const N = sac.pop();
        let m = N, erreurs = 0, fini = false;
        const lignes = h('tbody');
        const ligne = x => h('tr', {}, h('td', {}, fmt(x)), h('td', { class: 'ag-div-p' }, ''));
        let courante = ligne(N);
        lignes.append(courante);
        const actuel = h('strong', { class: 'ag-actuel' }, fmt(N));
        const resultat = h('div', { class: 'ag-resultat', 'aria-live': 'polite' }, ' ');
        const touches = PREMIERS.map(p => {
          const bt = h('button', { class: 'ag-touche', type: 'button' }, String(p));
          bt.addEventListener('click', () => {
            if (fini || api.fini()) return;
            if (m % p) {
              erreurs++; MJ.U.sound('bad');
              bt.classList.remove('shake'); void bt.offsetWidth; bt.classList.add('shake');
              api.info.innerHTML = `<strong>${fmt(m)} n’est pas divisible par ${p}.</strong> ${m % p !== 0 && p === 2 ? 'Il est impair.' : `${fmt(m)} = ${p} × ${Math.floor(m / p)} + ${m % p}.`}`;
              return;
            }
            MJ.U.sound('pop');
            courante.querySelector('.ag-div-p').textContent = String(p);
            m /= p;
            courante = ligne(m);
            lignes.append(courante);
            actuel.textContent = fmt(m);
            if (m === 1) {
              fini = true;
              courante.querySelector('.ag-div-p').textContent = '';
              resultat.innerHTML = `${fmt(N)} = ${ecrDecomp(N, { developpe: true })} = <b>${ecrDecomp(N)}</b>`;
              const msg = `${fmt(N)} = ${ecrDecomp(N)}.`;
              if (erreurs === 0) { api.bon(msg); api.plus(2000, () => this.tour(api)); }
              else { api.faux(`${erreurs} division${erreurs > 1 ? 's' : ''} qui ne tombai${erreurs > 1 ? 'ent' : 't'} pas juste. ${msg}`); api.plus(3000, () => this.tour(api)); }
            } else api.info.textContent = `Bien ! Il reste ${fmt(m)} à casser.`;
          });
          return bt;
        });
        api.stage.innerHTML = '';
        api.stage.append(
          h('div', { class: 'ag-casse-zone' },
            h('div', { class: 'ag-casse-ecran' }, h('img', { src: art.img.ordi, alt: '', class: 'ag-ordi' }), h('div', {}, h('small', {}, 'Code à casser'), actuel)),
            h('table', { class: 'ag-tabdiv ag-tab-jeu' }, lignes)),
          h('div', { class: 'ag-touches' }, ...touches),
          resultat);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.casseur = mount;
})(window.MJ);
