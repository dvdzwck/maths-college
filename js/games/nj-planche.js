/* Mini-jeu « La planche à casser » (4e · calcul littéral, partie III : factoriser).
   Une somme est gravée sur une planche. On frappe avec le plus grand facteur commun : la planche se casse en deux produits,
   puis on choisit l'expression factorisée. Jeu de réflexion : 8 planches sans chrono, deux essais. */
(function (MJ) {
  const { h, rand, pick, shuffle, sound, gcd } = MJ.U;

  /* { E, coups: [{ t, bon, indice? }], dedans: [[parenthèse fausse, indice]…] } */
  function tirer(n) {
    const D = MJ.Dojo, { bin, corps } = MJ.Dist, sorte = ['nb', 'x', 'nb', 'un', 'kx', 'nb', 'x', 'kx'][n % 8];
    const s = pick([1, -1]);
    const E = sorte === 'x' ? D.expression(1, 'x', 1, s * rand(2, 9)) : sorte === 'un' ? D.expression(rand(3, 9), '', 1, 1)
      : sorte === 'kx' ? D.expression(...pick([[4, 'x', 2, 3], [3, 'x', 1, 2], [2, 'x', 3, 1], [5, 'x', 1, 3], [6, 'x', 1, 2], [3, 'x', 3, 2]]).map((v, i) => (i === 3 ? s * v : v)))
        : D.expression(...pick([[6, '', 2, -5], [4, '', 1, 3], [6, '', 1, 4], [5, '', 2, -3], [4, '', 3, 2], [6, '', 3, -2], [8, '', 1, -2], [4, '', 2, 5], [9, '', 1, 2]]));
    /* un coup t = c·x^d ; il « passe » s'il divise les deux termes */
    const passe = (c, d) => E.k * E.a % c === 0 && E.k * E.b % c === 0 && (d === 0 || E.p === 'x');
    const cand = [];
    const ajoute = (c, d) => { const t = MJ.Dist.fac(c, d ? 'x' : ''); if (t !== E.f && t !== '1' && !cand.some(q => q.t === t)) cand.push({ t, indice: passe(c, d) ? `${t} est bien un facteur commun, mais il y en a un plus grand.` : `${t} n’est pas un facteur des deux termes.` }); };
    if (E.p === 'x') { if (E.k > 1) { ajoute(E.k, 0); ajoute(1, 1); ajoute(E.k * E.a === E.k ? E.k + 1 : E.k * E.a, 1); } else { ajoute(Math.abs(E.b), 0); ajoute(Math.abs(E.b), 1); ajoute(2, 0); ajoute(3, 0); } }
    else { [2, 3].filter(c => E.k % c === 0 && c !== E.k).forEach(c => ajoute(c, 0)); ajoute(E.k, 1); [E.k + 1, E.k - 1, 10, 7].filter(c => c > 1 && !passe(c, 0)).forEach(c => ajoute(c, 0)); }
    const coups = shuffle([{ t: E.f, bon: true }, ...cand.slice(0, 3)]);
    const b0 = Math.abs(E.k * E.b), un = E.a === 1 && E.b === 1;
    const dedans = [
      [`${E.f}(${bin(E.a, Math.sign(E.b) * b0)})`, E.p ? `Divise aussi le deuxième terme par ${E.f}.` : `${b0} = ${E.k} × ${Math.abs(E.b)} : que reste-t-il dans la parenthèse ?`],
      un ? [`${E.f}x`, `${E.k} = ${E.k} × 1 : n’oublie pas le 1.`] : [`${E.f}(${bin(E.a, -E.b)})`, 'Regarde bien le signe.'],
      un ? [`${2 * E.k}x`, 'On ne regroupe pas des x et un nombre.'] : [`${E.f}(${bin(Math.abs(E.b), Math.sign(E.b) * E.a)})`, 'Chaque morceau garde sa place : x va avec le premier terme.'],
      [`${E.f}(${bin(E.a + 1, E.b)})`, 'Redéveloppe pour vérifier le premier terme.']
    ].filter(([t], i, L) => !MJ.Dist.egal(t, E.fact) && L.findIndex(m => MJ.Dist.egal(m[0], t)) === i).slice(0, 3);
    return { E, coups, dedans, moitie1: `${E.f} × ${corps(E.a, 'x')}`, moitie2: `${E.b < 0 ? '−' : '+'} ${E.f} × ${Math.abs(E.b)}` };
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'nj-stage', titre: 'La planche à casser', bouton: '🥋 Hajime !', titreFin: 'Quelle force !', unite: ['planche cassée', 'planches cassées'],
      consigne: 'Frappe avec le plus grand facteur commun aux deux termes.',
      regles: ['Pour casser la planche, frappe avec le <strong>plus grand facteur commun</strong> : un nombre, x, ou un nombre et x.', 'La planche se partage alors en deux produits. Choisis l’expression <strong>factorisée</strong>, et n’oublie pas le 1 !'],
      tour(api) {
        const Q = tirer(n++), E = Q.E; let rates = 0, fait = false;
        const bois = h('div', { class: 'nj-planche' }, h('span', { class: 'nj-bois' }, E.dev)), aide = h('p', { class: 'nj-aide' }, 'Avec quel facteur frappes-tu ?');
        const bts = Q.coups.map(c => {
          const b = h('button', { class: 'nj-coup', type: 'button' }, h('span', {}, c.t));
          b.addEventListener('click', () => {
            if (fait || api.fini()) return;
            if (!c.bon) {
              b.disabled = true; bois.classList.remove('nj-tremble'); void bois.offsetWidth; bois.classList.add('nj-tremble');
              if (!rates++) api.essai(c.indice); else { sound('bad'); api.info.innerHTML = c.indice; }
              return;
            }
            fait = true; sound('boom');
            bois.replaceChildren(h('span', { class: 'nj-bois nj-gauche' }, Q.moitie1), h('span', { class: 'nj-bois nj-droite' }, Q.moitie2));
            api.info.innerHTML = `<strong>Crac !</strong> ${E.f} est présent dans les deux morceaux.`;
            aide.textContent = 'Quelle est l’expression factorisée ?';
            const R = MJ.Explo.essais(api, shuffle([{ html: E.fact, bon: true }, ...Q.dedans.map(([t, indice]) => ({ html: t, indice }))]), { classe: 'nj-deux', pourquoi: `${E.dev} = ${Q.moitie1} ${Q.moitie2} = ${E.fact}.` });
            coups.replaceWith(R.el);
          });
          return b;
        });
        const coups = h('div', { class: 'nj-coups' }, bts);
        api.stage.replaceChildren(h('div', { class: 'nj-ligne' }, h('img', { class: 'nj-perso nj-grand', src: art.img.planche, alt: '' }), bois), aide, coups);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['nj-planche'] = mount;
  MJ.GAMES['nj-planche'].tirer = tirer;   // pour les vérifications
})(window.MJ);
