/* Mini-jeu « Le sac sur mesure » (3e · probabilités, partie II : problème inverse).
   Ajoute ou retire des fruits pour que le sac donne exactement la probabilité demandée.
   Quand le sac est bon, on pioche pour de vrai. Jeu de réflexion : 8 sacs, sans limite de temps, deux essais par sac. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound, frac } = MJ.U;
  const { sac, compte, contenu, FRUITS, egal, nb, total } = MJ.Proba;
  const MAX = 20;
  const ecrit = (k, n) => pick([frac(k, n), nb(k / n), `${nb(100 * k / n)} %`]);

  /* { S: sac de départ, libres: fruits modifiables, regle, ok(S), solution, why } */
  function epreuve(n) {
    const [f, g, t] = shuffle(Object.keys(FRUITS)), F = FRUITS[f], G = FRUITS[g], T = FRUITS[t];
    const type = n < 2 ? 'total' : n < 4 ? 'ajout' : pick(['trois', 'ajout', 'total', 'trois']);
    if (type === 'total') {
      const [k, d] = pick([[1, 2], [2, 5], [3, 5], [1, 5], [3, 10], [7, 10], [4, 5], [1, 4], [3, 4]]), N = d === 4 ? pick([4, 8, 12]) : pick([10, 10, 20]), x = k * N / d, sol = { [f]: x, [g]: N - x };
      return { S: { [f]: 1, [g]: 1 }, libres: [f, g], regle: `${N} fruits en tout<br>P(${F.un}) = ${ecrit(k, d)}`, ok: S => S[f] === x && S[g] === N - x, sol,
        aide: S => (total(S) !== N ? `Il faut ${N} fruits en tout : tu en as ${total(S)}.` : `Ton sac donne P(${F.un}) = ${egal(S[f], N)}.`), why: `${egal(k, d)} : ${x} sur ${N}. Il faut ${contenu(sol)}.` };
    }
    if (type === 'ajout') {
      const [k, d] = pick([[1, 2], [1, 3], [1, 4], [1, 5], [2, 5], [2, 3], [3, 4]]), m = rand(2, Math.floor(MAX / d)), x = k * m, N = d * m, y = N - x, y0 = rand(0, y - 1), sol = { [f]: x, [g]: y };
      return { S: { [f]: x, [g]: y0 }, libres: [g], regle: `Ajoute seulement des ${G.des}<br>pour que P(${F.un}) = ${frac(k, d)}`, ok: S => S[g] === y, sol,
        aide: S => `Ton sac donne P(${F.un}) = ${egal(S[f], total(S))}.`, why: `Avec ${compte(x, f)}, il faut ${N} fruits en tout car ${frac(x, N)} = ${frac(k, d)}, donc ${compte(y, g)}.` };
    }
    const [a, c, e] = pick([[5, 3, 2], [4, 1, 5], [6, 2, 2], [2, 5, 3], [3, 3, 4], [1, 7, 2]]), sol = { [f]: a, [g]: c, [t]: e };
    return { S: { [f]: 1, [g]: 1, [t]: 1 }, libres: [f, g, t], regle: `10 fruits en tout : ${F.des}, ${G.des}, ${T.des}<br>P(${F.un}) = ${ecrit(a, 10)} et P(${G.un}) = ${ecrit(c, 10)}`, ok: S => S[f] === a && S[g] === c && S[t] === e, sol,
      aide: S => (total(S) !== 10 ? `Il faut 10 fruits en tout : tu en as ${total(S)}.` : `Ton sac donne P(${F.un}) = ${egal(S[f], 10)} et P(${G.un}) = ${egal(S[g], 10)}.`), why: `La somme des probabilités vaut 1, donc P(${T.un}) = ${egal(e, 10)}. Il faut ${contenu(sol)}.` };
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'hz-recette', titre: 'Le sac sur mesure', bouton: '🎒 Remplir le sac', unite: ['sac réussi', 'sacs réussis'],
      consigne: 'Règle le nombre de fruits avec − et +, puis ferme le sac.',
      regles: ['L’explorateur prépare un sac pour un tirage au hasard. Règle le nombre de fruits pour obtenir <strong>exactement</strong> la probabilité demandée.', 'Tu as deux essais par sac.'],
      tour(api) {
        const E = epreuve(n++), S = { ...E.S };
        let essais = 0, fini = false;
        const dessin = h('div', { class: 'hz-dessin' }), retour = h('p', { class: 'hz-q', 'aria-live': 'polite' });
        const dessine = () => { dessin.innerHTML = sac(S); reglages.forEach(r => { r._n.textContent = S[r._f]; r._moins.disabled = fini || S[r._f] <= (E.libres.length === 1 ? E.S[r._f] : 0); r._plus.disabled = fini || total(S) >= MAX; }); };
        const reglages = E.libres.map(f => {
          const pas = d => { S[f] += d; sound('pop'); dessine(); };
          const moins = h('button', { class: 'hz-pas', type: 'button', 'aria-label': `Retirer ${FRUITS[f].art}`, onclick: () => pas(-1) }, '−'), plus = h('button', { class: 'hz-pas', type: 'button', 'aria-label': `Ajouter ${FRUITS[f].art}`, onclick: () => pas(1) }, '+'), val = h('b', {});
          const r = h('div', { class: 'hz-reglage' }, moins, h('img', { src: `img/explorateurs/${FRUITS[f].img}.png`, alt: FRUITS[f].des }), val, plus);
          Object.assign(r, { _f: f, _n: val, _moins: moins, _plus: plus }); return r;
        });
        const fixes = Object.keys(S).filter(f => !E.libres.includes(f)).map(f => h('div', { class: 'hz-reglage hz-fixe' }, h('img', { src: `img/explorateurs/${FRUITS[f].img}.png`, alt: FRUITS[f].des }), h('b', {}, String(S[f])), h('small', {}, 'on n’y touche pas')));
        const piocher = () => { const L = Object.keys(S).flatMap(f => Array(S[f]).fill(f)), f = pick(L); retour.innerHTML = `On pioche… <img class="hz-mini" src="img/explorateurs/${FRUITS[f].img}.png" alt=""> ${FRUITS[f].art} !`; };
        const valider = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fini || api.fini()) return;
          if (E.ok(S)) { fini = true; api.bon(E.why); piocher(); }
          else if (!essais++) { api.essai(E.aide(S)); return; }
          else { fini = true; api.faux(E.why); Object.assign(S, E.sol); }
          valider.remove(); dessine(); api.continuer();
        } }, 'Fermer le sac');
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'hz-ligne' }, h('img', { class: 'hz-perso', src: art.img.explorateur, alt: '' }), h('div', { class: 'hz-panneau' }, h('small', {}, 'Commande'), h('strong', { html: E.regle }))),
          h('div', { class: 'hz-atelier' }, dessin, h('div', { class: 'hz-reglages' }, fixes, reglages)), retour, valider);
        dessine();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['hz-recette'] = mount;
})(window.MJ);
