/* Mini-jeu « Le tisseur de tapis » (6e · pourcentages, partie III : le sens d'un pourcentage, exprimer une proportion).
   Une fois sur deux, l'élève colore le bon nombre de carreaux d'un tapis (30 % d'un tapis de 20 carreaux) ;
   sinon, il lit le pourcentage déjà coloré (8 carreaux sur 25). Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, pick, shuffle, sound } = MJ.U;

  const GENS = [
    () => ({ mode: 'colorer', T: 100, p: pick([25, 50, 75, 10, 30, 42, 65]) }),
    () => ({ mode: 'colorer', T: 50, p: pick([50, 10, 20, 30]) }),
    () => ({ mode: 'colorer', T: 20, p: pick([25, 75, 10, 50, 30]) }),
    () => ({ mode: 'colorer', T: 10, p: pick([20, 30, 40, 70, 90]) }),
    () => ({ mode: 'colorer', T: 25, p: pick([20, 40, 4, 100]) }),
    () => ({ mode: 'lire', T: 100, p: pick([35, 48, 5, 60, 85]) }),
    () => ({ mode: 'lire', T: 25, p: pick([32, 12, 24, 36, 8]) }),
    () => ({ mode: 'lire', T: 50, p: pick([26, 14, 18, 40]) }),
    () => ({ mode: 'lire', T: 20, p: pick([15, 25, 35, 45]) }),
    () => ({ mode: 'lire', T: 10, p: pick([20, 40, 60, 80, 90]) })
  ];

  function mount(root, { art, scoreId, backHref }) {
    const { tapis, pc, sur100 } = MJ.Epi, { saisie, fige, panneau } = MJ.EpiJeu;
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'ep-stage', titre: 'Le tisseur de tapis', bouton: '🧶 Se mettre au métier', unite: ['tapis réussi', 'tapis réussis'], titreFin: 'Quels beaux tapis !',
      regles: ['Un pourcentage, c’est une part <strong>sur 100</strong>. Colore le bon nombre de carreaux : touche le dernier carreau à colorer, ou utilise − et +.',
        'Parfois le tapis est déjà tissé : trouve quel pourcentage est coloré. Tous les tapis n’ont pas 100 carreaux ! Tu as deux essais.'],
      tour(api) {
        if (!sac.length) { const L = shuffle(GENS), c = L.filter(g => g().mode === 'colorer'), l = L.filter(g => g().mode === 'lire'); sac = shuffle([...c.slice(0, 4), ...l.slice(0, 4)]); }
        const E = sac.pop()(), bon = E.p * E.T / 100, colorer = E.mode === 'colorer';
        let k = colorer ? 0 : bon, essais = 0, fini = false;
        api.info.textContent = colorer ? 'Touche le dernier carreau à colorer, puis valide.' : 'Combien cela ferait-il sur 100 carreaux ?';
        const zone = h('div', { class: `ep-metier${colorer ? ' ep-viser' : ''}` }), bas = h('div', { class: 'ep-bas' }), compte = h('output', { class: 'ep-compte', 'aria-live': 'polite' });
        const dessine = () => { zone.innerHTML = tapis(k, E.T); compte.textContent = `${k} sur ${E.T}`; };
        const go = h('button', { class: 'btn', type: 'button', onclick: () => valider() }, '✔ Valider');
        let S, T;
        const mettre = n => { if (fini) return; k = Math.max(0, Math.min(E.T, n)); sound('pop'); dessine(); };
        if (colorer) {
          zone.addEventListener('pointerdown', e => {
            const n = e.target.dataset && Number(e.target.dataset.n);
            if (n) { e.preventDefault(); mettre(n === k ? n - 1 : n); }
          });
          const pas = (t, d, l) => h('button', { class: 'ep-pas', type: 'button', 'aria-label': l, onclick: () => mettre(k + d) }, t);
          bas.append(pas('−', -1, 'Un carreau de moins'), compte, pas('+', 1, 'Un carreau de plus'), go);
        } else {
          S = saisie({ avant: `${bon} sur ${E.T} :`, apres: '%', label: 'Pourcentage coloré', valider: () => valider() });
          T = pc(E.p, { [bon]: `${bon}, c’est sur ${E.T} carreaux. Et sur 100 ?`, [100 - E.p]: 'C’est la part qui n’est pas colorée.' });
          bas.append(S.el, go);
        }
        const why = colorer ? (E.T === 100 ? `${E.p} % veut dire ${E.p} carreaux sur 100.` : `100 ÷ ${E.T} = ${100 / E.T}, donc ${E.p} ÷ ${100 / E.T} = <strong>${bon} carreaux</strong> sur ${E.T}.`) : sur100(bon, E.T);
        function valider() {
          if (fini || api.fini()) return;
          let ok, msg;
          if (colorer) {
            ok = k === bon;
            msg = E.T === 100 ? 'Sur 100 carreaux, un carreau, c’est 1 %.' : k === E.p ? `Ce tapis n’a que ${E.T} carreaux, pas 100.` : `Ce tapis a ${E.T} carreaux : chaque carreau représente ${100 / E.T} %.`;
          } else {
            if (!S.input.value.trim()) { api.info.textContent = 'Tape d’abord un nombre.'; return; }
            const r = T.check(S.input.value); ok = r.ok;
            msg = r.msg || (E.T === 100 ? 'Compte les lignes pleines : chaque ligne contient 10 carreaux.' : `Par combien multiplier ${E.T} pour obtenir 100 ? Fais pareil avec ${bon}.`);
          }
          if (!ok && !essais++) { if (S) S.input.classList.add('ko'); return api.essai(msg); }
          fini = true; k = bon; dessine(); zone.classList.remove('ep-viser');
          if (S) { fige(S.input, T.rep, ok); go.remove(); } else bas.innerHTML = '';
          bas.append(h('p', { class: `ep-lu ${ok ? 'ep-juste' : 'ep-rate'}` }, `${bon} sur ${E.T} = ${E.p} %`));
          if (ok) api.bon(why); else api.faux(why);
          api.continuer();
        }
        api.stage.innerHTML = '';
        api.stage.append(panneau(art.img.chameau, `Un tapis de ${E.T} carreaux`, colorer ? `Colore ${E.p} % du tapis` : 'Quel pourcentage est coloré ?'), zone, bas);
        dessine();
        if (S) S.input.focus({ preventScroll: true });
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ep-tapis'] = mount;
  MJ.GAMES['ep-tapis'].GENS = GENS;   // pour les vérifications
})(window.MJ);
